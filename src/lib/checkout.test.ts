import assert from "node:assert/strict";
import test from "node:test";
import { summarizeCart } from "./checkout";
import type { CartLine } from "./types";

function line(partial: Partial<CartLine> & Pick<CartLine, "dishId" | "priceFen" | "quantity" | "restaurantId">): CartLine {
  return {
    name: "菜",
    emoji: "🍜",
    category: "主食",
    restaurantName: partial.restaurantId === 1 ? "北门饺子" : "晚风奶茶",
    restaurantSlug: "shop",
    restaurantEmoji: "🥟",
    deliveryFeeFen: 200,
    minOrderFen: 1500,
    deliveryMinutes: 20,
    ...partial,
  };
}

test("未满起送价时不能结算，满了才计入配送费", () => {
  const tooSmall = summarizeCart([
    line({ dishId: 1, restaurantId: 1, priceFen: 100, quantity: 1, minOrderFen: 1500 }),
  ]);
  assert.equal(tooSmall.blocked.length, 1);
  assert.equal(tooSmall.blocked[0]?.shortfallFen, 1400);

  const enough = summarizeCart([
    line({ dishId: 1, restaurantId: 1, priceFen: 1800, quantity: 1, deliveryFeeFen: 200 }),
    line({
      dishId: 2,
      restaurantId: 2,
      priceFen: 1200,
      quantity: 1,
      deliveryFeeFen: 150,
      minOrderFen: 1200,
      restaurantName: "晚风奶茶",
    }),
  ]);
  assert.equal(enough.blocked.length, 0);
  assert.equal(enough.groups.length, 2);
  assert.equal(enough.subtotalFen, 3000);
  assert.equal(enough.deliveryFeeFen, 350);
  assert.equal(enough.totalFen, 3350);
});
