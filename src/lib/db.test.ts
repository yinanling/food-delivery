import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";
import { summarizeCart } from "./checkout";
import {
  CheckoutError,
  addToCart,
  createSession,
  createUser,
  getCartLines,
  getOrder,
  getUserBySession,
  listDishesByRestaurant,
  listRestaurants,
  openAppDatabase,
  placeOrders,
  searchDishes,
} from "./db";

test("注册、搜索、购物车和拆单结算", () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "weilai-"));
  const db = openAppDatabase(path.join(dir, "app.db"));

  const user = createUser({ username: "小明同学", password: "secret1", nickname: "小明", phone: "" }, db);
  const other = createUser({ username: "旁观者", password: "secret2", nickname: "旁观", phone: "" }, db);
  const token = createSession(user.id, db);
  assert.equal(getUserBySession(token, db)?.nickname, "小明");

  const beef = searchDishes("牛肉", "", db);
  assert.ok(beef.some((dish) => dish.name.includes("牛肉")));
  assert.equal(searchDishes("没有这道菜xyz", "", db).length, 0);

  const shops = listRestaurants(undefined, db);
  const dumpling = shops.find((shop) => shop.slug === "dumpling");
  const tea = shops.find((shop) => shop.slug === "wanfeng");
  assert.ok(dumpling && tea);

  const jiao = listDishesByRestaurant(dumpling.id, db).find((dish) => dish.name === "猪肉白菜饺");
  const milk = listDishesByRestaurant(tea.id, db).find((dish) => dish.name === "珍珠奶茶");
  const vinegar = listDishesByRestaurant(dumpling.id, db).find((dish) => dish.name === "饺子醋");
  assert.ok(jiao && milk && vinegar);

  addToCart(user.id, vinegar.id, db);
  assert.throws(() => placeOrders(user.id, {
    contactName: "小明",
    phone: "13900001111",
    address: "3号宿舍楼512",
    note: "",
  }, db), CheckoutError);
  assert.equal(getCartLines(user.id, db).length, 1);

  db.prepare("DELETE FROM cart_items WHERE user_id = ?").run(user.id);
  addToCart(user.id, jiao.id, db);
  addToCart(user.id, milk.id, db);
  const summary = summarizeCart(getCartLines(user.id, db));
  assert.equal(summary.blocked.length, 0);

  const ids = placeOrders(user.id, {
    contactName: "小明",
    phone: "13900001111",
    address: "临江大学 3 号宿舍楼 512",
    note: "放门口",
  }, db);
  assert.equal(ids.length, 2);
  assert.equal(getCartLines(user.id, db).length, 0);

  const first = getOrder(user.id, ids[0] ?? 0, db);
  const second = getOrder(user.id, ids[1] ?? 0, db);
  assert.ok(first && second);
  assert.equal(first.status, "商家已接单");
  const names = [first, second].map((order) => order.restaurantName).sort();
  assert.deepEqual(names, ["北门饺子", "晚风奶茶"]);
  assert.equal(getOrder(other.id, ids[0] ?? 0, db), null);

  db.close();
  fs.rmSync(dir, { recursive: true, force: true });
});
