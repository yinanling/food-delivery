import fs from "node:fs";
import path from "node:path";
import { randomBytes } from "node:crypto";
import { DatabaseSync, type SqlValue } from "node:sqlite";
import { CATALOG } from "../data/catalog";
import { summarizeCart } from "./checkout";
import { SESSION_MS } from "./constants";
import { formatYuan } from "./format";
import { hashPassword } from "./password";
import type {
  CartLine,
  Dish,
  DishWithRestaurant,
  OrderItem,
  OrderRecord,
  OrderWithItems,
  Restaurant,
  UserPublic,
  UserRecord,
} from "./types";
import type { CheckoutData } from "./validators";

type Row = Record<string, SqlValue>;

let singleton: DatabaseSync | null = null;

export class CheckoutError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "CheckoutError";
  }
}

export function getDb(): DatabaseSync {
  if (!singleton) {
    const dir = path.join(process.cwd(), "data");
    fs.mkdirSync(dir, { recursive: true });
    singleton = openAppDatabase(path.join(dir, "weilai.db"));
  }
  return singleton;
}

/** 测试可以传入临时文件；正常运行走 getDb()。 */
export function openAppDatabase(filename: string): DatabaseSync {
  const db = new DatabaseSync(filename);
  db.exec("PRAGMA journal_mode = WAL");
  db.exec("PRAGMA foreign_keys = ON");
  db.exec("PRAGMA busy_timeout = 5000");
  migrate(db);
  seed(db);
  return db;
}

function migrate(db: DatabaseSync) {
  db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY,
      username TEXT NOT NULL UNIQUE COLLATE NOCASE,
      password_hash TEXT NOT NULL,
      nickname TEXT NOT NULL,
      phone TEXT NOT NULL DEFAULT '',
      created_at INTEGER NOT NULL
    );

    CREATE TABLE IF NOT EXISTS sessions (
      token TEXT PRIMARY KEY,
      user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      expires_at INTEGER NOT NULL
    );

    CREATE TABLE IF NOT EXISTS restaurants (
      id INTEGER PRIMARY KEY,
      slug TEXT NOT NULL UNIQUE,
      name TEXT NOT NULL,
      cuisine TEXT NOT NULL,
      slogan TEXT NOT NULL,
      rating REAL NOT NULL,
      monthly_sales INTEGER NOT NULL,
      delivery_fee_fen INTEGER NOT NULL,
      delivery_minutes INTEGER NOT NULL,
      min_order_fen INTEGER NOT NULL,
      address TEXT NOT NULL,
      emoji TEXT NOT NULL,
      accent TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS dishes (
      id INTEGER PRIMARY KEY,
      restaurant_id INTEGER NOT NULL REFERENCES restaurants(id) ON DELETE CASCADE,
      name TEXT NOT NULL,
      category TEXT NOT NULL,
      price_fen INTEGER NOT NULL,
      description TEXT NOT NULL,
      emoji TEXT NOT NULL,
      spicy INTEGER NOT NULL DEFAULT 0,
      sold_count INTEGER NOT NULL DEFAULT 0
    );

    CREATE TABLE IF NOT EXISTS cart_items (
      user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      dish_id INTEGER NOT NULL REFERENCES dishes(id) ON DELETE CASCADE,
      quantity INTEGER NOT NULL CHECK (quantity BETWEEN 1 AND 99),
      PRIMARY KEY (user_id, dish_id)
    );

    CREATE TABLE IF NOT EXISTS orders (
      id INTEGER PRIMARY KEY,
      user_id INTEGER NOT NULL REFERENCES users(id),
      restaurant_id INTEGER NOT NULL,
      restaurant_name TEXT NOT NULL,
      contact_name TEXT NOT NULL,
      phone TEXT NOT NULL,
      address TEXT NOT NULL,
      note TEXT NOT NULL DEFAULT '',
      subtotal_fen INTEGER NOT NULL,
      delivery_fee_fen INTEGER NOT NULL,
      total_fen INTEGER NOT NULL,
      status TEXT NOT NULL,
      created_at INTEGER NOT NULL
    );

    CREATE TABLE IF NOT EXISTS order_items (
      id INTEGER PRIMARY KEY,
      order_id INTEGER NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
      dish_id INTEGER NOT NULL,
      dish_name TEXT NOT NULL,
      unit_price_fen INTEGER NOT NULL,
      quantity INTEGER NOT NULL
    );

    CREATE INDEX IF NOT EXISTS idx_dishes_restaurant ON dishes(restaurant_id);
    CREATE INDEX IF NOT EXISTS idx_orders_user ON orders(user_id, created_at);
    CREATE INDEX IF NOT EXISTS idx_sessions_user ON sessions(user_id);
  `);
}

function seed(db: DatabaseSync) {
  const insertRestaurant = db.prepare(`
    INSERT INTO restaurants (
      slug, name, cuisine, slogan, rating, monthly_sales,
      delivery_fee_fen, delivery_minutes, min_order_fen, address, emoji, accent
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);
  const insertDish = db.prepare(`
    INSERT INTO dishes (
      restaurant_id, name, category, price_fen, description, emoji, spicy, sold_count
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `);
  const findSlug = db.prepare("SELECT id FROM restaurants WHERE slug = ?");

  db.exec("BEGIN");
  try {
    for (const shop of CATALOG) {
      if (findSlug.get(shop.slug)) continue;
      const inserted = insertRestaurant.run(
        shop.slug,
        shop.name,
        shop.cuisine,
        shop.slogan,
        shop.rating,
        shop.monthlySales,
        shop.deliveryFeeFen,
        shop.deliveryMinutes,
        shop.minOrderFen,
        shop.address,
        shop.emoji,
        shop.accent,
      );
      const restaurantId = Number(inserted.lastInsertRowid);
      for (const dish of shop.dishes) {
        insertDish.run(
          restaurantId,
          dish.name,
          dish.category,
          dish.priceFen,
          dish.description,
          dish.emoji,
          dish.spicy,
          dish.sold,
        );
      }
    }

    db.exec("COMMIT");
  } catch (error) {
    db.exec("ROLLBACK");
    throw error;
  }
}

function num(row: Row, key: string): number {
  const value = row[key];
  if (typeof value === "number") return value;
  if (typeof value === "bigint") return Number(value);
  throw new Error(`字段 ${key} 不是数字`);
}

function str(row: Row, key: string): string {
  const value = row[key];
  if (typeof value === "string") return value;
  throw new Error(`字段 ${key} 不是字符串`);
}

function mapUser(row: Row): UserRecord {
  return {
    id: num(row, "id"),
    username: str(row, "username"),
    nickname: str(row, "nickname"),
    phone: str(row, "phone"),
    createdAt: num(row, "created_at"),
    passwordHash: str(row, "password_hash"),
  };
}

function toPublic(user: UserRecord): UserPublic {
  return {
    id: user.id,
    username: user.username,
    nickname: user.nickname,
    phone: user.phone,
    createdAt: user.createdAt,
  };
}

function mapRestaurant(row: Row): Restaurant {
  return {
    id: num(row, "id"),
    slug: str(row, "slug"),
    name: str(row, "name"),
    cuisine: str(row, "cuisine"),
    slogan: str(row, "slogan"),
    rating: num(row, "rating"),
    monthlySales: num(row, "monthly_sales"),
    deliveryFeeFen: num(row, "delivery_fee_fen"),
    deliveryMinutes: num(row, "delivery_minutes"),
    minOrderFen: num(row, "min_order_fen"),
    address: str(row, "address"),
    emoji: str(row, "emoji"),
    accent: str(row, "accent"),
  };
}

function mapDish(row: Row): Dish {
  return {
    id: num(row, "id"),
    restaurantId: num(row, "restaurant_id"),
    name: str(row, "name"),
    category: str(row, "category"),
    priceFen: num(row, "price_fen"),
    description: str(row, "description"),
    emoji: str(row, "emoji"),
    spicy: num(row, "spicy"),
    soldCount: num(row, "sold_count"),
  };
}

const DISH_WITH_SHOP = `
  d.id, d.restaurant_id, d.name, d.category, d.price_fen, d.description,
  d.emoji, d.spicy, d.sold_count,
  r.name AS restaurant_name, r.slug AS restaurant_slug,
  r.emoji AS restaurant_emoji, r.cuisine
`;

function mapDishWithRestaurant(row: Row): DishWithRestaurant {
  return {
    ...mapDish(row),
    restaurantName: str(row, "restaurant_name"),
    restaurantSlug: str(row, "restaurant_slug"),
    restaurantEmoji: str(row, "restaurant_emoji"),
    cuisine: str(row, "cuisine"),
  };
}

export function createUser(
  input: { username: string; password: string; nickname: string; phone: string },
  db = getDb(),
): UserPublic {
  const result = db
    .prepare(
      `INSERT INTO users (username, password_hash, nickname, phone, created_at)
       VALUES (?, ?, ?, ?, ?)`,
    )
    .run(input.username, hashPassword(input.password), input.nickname, input.phone, Date.now());
  const user = findUserById(Number(result.lastInsertRowid), db);
  if (!user) throw new Error("注册后没有读到用户");
  return user;
}

export function findUserByUsername(username: string, db = getDb()): UserRecord | null {
  const row = db.prepare("SELECT * FROM users WHERE username = ?").get(username);
  return row ? mapUser(row) : null;
}

export function findUserById(id: number, db = getDb()): UserPublic | null {
  const row = db
    .prepare("SELECT id, username, nickname, phone, created_at, password_hash FROM users WHERE id = ?")
    .get(id);
  return row ? toPublic(mapUser(row)) : null;
}

export function createSession(userId: number, db = getDb()): string {
  const token = randomBytes(32).toString("hex");
  const expiresAt = Date.now() + SESSION_MS;
  db.prepare("INSERT INTO sessions (token, user_id, expires_at) VALUES (?, ?, ?)").run(
    token,
    userId,
    expiresAt,
  );
  return token;
}

export function deleteSession(token: string, db = getDb()) {
  db.prepare("DELETE FROM sessions WHERE token = ?").run(token);
}

export function getUserBySession(token: string, db = getDb()): UserPublic | null {
  const row = db
    .prepare(
      `SELECT u.id, u.username, u.nickname, u.phone, u.created_at, u.password_hash, s.expires_at
       FROM sessions s JOIN users u ON u.id = s.user_id
       WHERE s.token = ?`,
    )
    .get(token);
  if (!row) return null;
  if (num(row, "expires_at") < Date.now()) {
    deleteSession(token, db);
    return null;
  }
  return toPublic(mapUser(row));
}

export function listRestaurants(cuisine?: string, db = getDb()): Restaurant[] {
  if (cuisine) {
    return db
      .prepare("SELECT * FROM restaurants WHERE cuisine = ? ORDER BY rating DESC, id ASC")
      .all(cuisine)
      .map(mapRestaurant);
  }
  return db
    .prepare("SELECT * FROM restaurants ORDER BY rating DESC, id ASC")
    .all()
    .map(mapRestaurant);
}

export function listCuisines(db = getDb()): string[] {
  return db
    .prepare("SELECT DISTINCT cuisine FROM restaurants ORDER BY cuisine")
    .all()
    .map((row) => str(row, "cuisine"));
}

export function getRestaurantBySlug(slug: string, db = getDb()): Restaurant | null {
  const row = db.prepare("SELECT * FROM restaurants WHERE slug = ?").get(slug);
  return row ? mapRestaurant(row) : null;
}

export function listDishesByRestaurant(restaurantId: number, db = getDb()): Dish[] {
  return db
    .prepare(
      "SELECT * FROM dishes WHERE restaurant_id = ? ORDER BY id ASC",
    )
    .all(restaurantId)
    .map(mapDish);
}

export function getDish(id: number, db = getDb()): DishWithRestaurant | null {
  const row = db
    .prepare(
      `SELECT ${DISH_WITH_SHOP}
       FROM dishes d JOIN restaurants r ON r.id = d.restaurant_id
       WHERE d.id = ?`,
    )
    .get(id);
  return row ? mapDishWithRestaurant(row) : null;
}

export function listRelatedDishes(dish: Dish, db = getDb()): Dish[] {
  return db
    .prepare(
      `SELECT * FROM dishes
       WHERE restaurant_id = ? AND category = ? AND id != ?
       ORDER BY sold_count DESC LIMIT 4`,
    )
    .all(dish.restaurantId, dish.category, dish.id)
    .map(mapDish);
}

export function listPopularDishes(limit: number, db = getDb()): DishWithRestaurant[] {
  return db
    .prepare(
      `SELECT ${DISH_WITH_SHOP}
       FROM dishes d JOIN restaurants r ON r.id = d.restaurant_id
       ORDER BY d.sold_count DESC, d.id ASC
       LIMIT ?`,
    )
    .all(limit)
    .map(mapDishWithRestaurant);
}

export function listCategories(db = getDb()): string[] {
  return db
    .prepare("SELECT DISTINCT category FROM dishes ORDER BY category")
    .all()
    .map((row) => str(row, "category"));
}

export function toLikePattern(keyword: string): string {
  const escaped = keyword.replace(/[\\%_]/g, (char) => `\\${char}`);
  return `%${escaped}%`;
}

export function searchDishes(
  keyword: string,
  category: string,
  db = getDb(),
): DishWithRestaurant[] {
  const pattern = toLikePattern(keyword.trim());
  const hasKeyword = keyword.trim() ? 1 : 0;
  const hasCategory = category.trim() ? 1 : 0;
  return db
    .prepare(
      `SELECT ${DISH_WITH_SHOP}
       FROM dishes d JOIN restaurants r ON r.id = d.restaurant_id
       WHERE (
           ? = 0
           OR d.name LIKE ? ESCAPE '\\'
           OR d.category LIKE ? ESCAPE '\\'
           OR r.name LIKE ? ESCAPE '\\'
           OR r.cuisine LIKE ? ESCAPE '\\'
         )
         AND (? = 0 OR d.category = ?)
       ORDER BY d.sold_count DESC, d.id ASC
       LIMIT 60`,
    )
    .all(
      hasKeyword,
      pattern,
      pattern,
      pattern,
      pattern,
      hasCategory,
      category.trim(),
    )
    .map(mapDishWithRestaurant);
}

function mapCartLine(row: Row): CartLine {
  return {
    dishId: num(row, "dish_id"),
    name: str(row, "name"),
    emoji: str(row, "emoji"),
    category: str(row, "category"),
    priceFen: num(row, "price_fen"),
    quantity: num(row, "quantity"),
    restaurantId: num(row, "restaurant_id"),
    restaurantName: str(row, "restaurant_name"),
    restaurantSlug: str(row, "restaurant_slug"),
    restaurantEmoji: str(row, "restaurant_emoji"),
    deliveryFeeFen: num(row, "delivery_fee_fen"),
    minOrderFen: num(row, "min_order_fen"),
    deliveryMinutes: num(row, "delivery_minutes"),
  };
}

const CART_SQL = `
  SELECT
    c.dish_id, c.quantity,
    d.name, d.emoji, d.category, d.price_fen, d.restaurant_id,
    r.name AS restaurant_name, r.slug AS restaurant_slug, r.emoji AS restaurant_emoji,
    r.delivery_fee_fen, r.min_order_fen, r.delivery_minutes
  FROM cart_items c
  JOIN dishes d ON d.id = c.dish_id
  JOIN restaurants r ON r.id = d.restaurant_id
  WHERE c.user_id = ?
  ORDER BY r.name ASC, d.name ASC
`;

export function getCartLines(userId: number, db = getDb()): CartLine[] {
  return db.prepare(CART_SQL).all(userId).map(mapCartLine);
}

export function getCartCount(userId: number, db = getDb()): number {
  const row = db
    .prepare("SELECT COALESCE(SUM(quantity), 0) AS count FROM cart_items WHERE user_id = ?")
    .get(userId);
  return row ? num(row, "count") : 0;
}

export function getCartQuantityMap(userId: number, db = getDb()): Map<number, number> {
  const rows = db
    .prepare("SELECT dish_id, quantity FROM cart_items WHERE user_id = ?")
    .all(userId);
  return new Map(rows.map((row) => [num(row, "dish_id"), num(row, "quantity")]));
}

export function addToCart(
  userId: number,
  dishId: number,
  db = getDb(),
): { ok: true } | { ok: false; message: string } {
  const dish = db.prepare("SELECT id FROM dishes WHERE id = ?").get(dishId);
  if (!dish) return { ok: false, message: "这道菜不存在或已下架" };
  const existing = db
    .prepare("SELECT quantity FROM cart_items WHERE user_id = ? AND dish_id = ?")
    .get(userId, dishId);
  if (existing && num(existing, "quantity") >= 99) {
    return { ok: false, message: "同一道菜最多加 99 份" };
  }
  db.prepare(
    `INSERT INTO cart_items (user_id, dish_id, quantity) VALUES (?, ?, 1)
     ON CONFLICT(user_id, dish_id) DO UPDATE SET quantity = MIN(99, quantity + 1)`,
  ).run(userId, dishId);
  return { ok: true };
}

export function setCartQuantity(userId: number, dishId: number, quantity: number, db = getDb()) {
  if (quantity <= 0) {
    db.prepare("DELETE FROM cart_items WHERE user_id = ? AND dish_id = ?").run(userId, dishId);
    return;
  }
  const safeQty = Math.min(99, quantity);
  db.prepare("UPDATE cart_items SET quantity = ? WHERE user_id = ? AND dish_id = ?").run(
    safeQty,
    userId,
    dishId,
  );
}

export function removeRestaurantFromCart(userId: number, restaurantId: number, db = getDb()) {
  db.prepare(
    `DELETE FROM cart_items
     WHERE user_id = ? AND dish_id IN (SELECT id FROM dishes WHERE restaurant_id = ?)`,
  ).run(userId, restaurantId);
}

function mapOrder(row: Row): OrderRecord {
  return {
    id: num(row, "id"),
    userId: num(row, "user_id"),
    restaurantId: num(row, "restaurant_id"),
    restaurantName: str(row, "restaurant_name"),
    contactName: str(row, "contact_name"),
    phone: str(row, "phone"),
    address: str(row, "address"),
    note: str(row, "note"),
    subtotalFen: num(row, "subtotal_fen"),
    deliveryFeeFen: num(row, "delivery_fee_fen"),
    totalFen: num(row, "total_fen"),
    status: str(row, "status"),
    createdAt: num(row, "created_at"),
  };
}

function mapOrderItem(row: Row): OrderItem {
  return {
    id: num(row, "id"),
    orderId: num(row, "order_id"),
    dishId: num(row, "dish_id"),
    dishName: str(row, "dish_name"),
    unitPriceFen: num(row, "unit_price_fen"),
    quantity: num(row, "quantity"),
  };
}

export function placeOrders(userId: number, form: CheckoutData, db = getDb()): number[] {
  const lines = getCartLines(userId, db);
  if (lines.length === 0) throw new CheckoutError("购物车是空的");
  const summary = summarizeCart(lines);
  if (summary.blocked.length > 0) {
    const first = summary.blocked[0];
    throw new CheckoutError(`「${first.name}」还差 ${formatYuan(first.shortfallFen)} 才到起送价`);
  }

  const insertOrder = db.prepare(
    `INSERT INTO orders (
      user_id, restaurant_id, restaurant_name, contact_name, phone, address, note,
      subtotal_fen, delivery_fee_fen, total_fen, status, created_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
  );
  const insertItem = db.prepare(
    `INSERT INTO order_items (order_id, dish_id, dish_name, unit_price_fen, quantity)
     VALUES (?, ?, ?, ?, ?)`,
  );

  const ids: number[] = [];
  const now = Date.now();
  db.exec("BEGIN IMMEDIATE");
  try {
    for (const group of summary.groups) {
      const total = group.subtotalFen + group.deliveryFeeFen;
      const inserted = insertOrder.run(
        userId,
        group.restaurantId,
        group.restaurantName,
        form.contactName,
        form.phone,
        form.address,
        form.note,
        group.subtotalFen,
        group.deliveryFeeFen,
        total,
        "商家已接单",
        now,
      );
      const orderId = Number(inserted.lastInsertRowid);
      for (const item of group.items) {
        insertItem.run(orderId, item.dishId, item.name, item.priceFen, item.quantity);
      }
      ids.push(orderId);
    }
    db.prepare("DELETE FROM cart_items WHERE user_id = ?").run(userId);
    db.exec("COMMIT");
  } catch (error) {
    db.exec("ROLLBACK");
    throw error;
  }
  return ids;
}

export function listOrders(userId: number, db = getDb()): OrderWithItems[] {
  const orders = db
    .prepare("SELECT * FROM orders WHERE user_id = ? ORDER BY created_at DESC, id DESC")
    .all(userId)
    .map(mapOrder);
  if (orders.length === 0) return [];
  const items = db
    .prepare(
      `SELECT oi.* FROM order_items oi
       JOIN orders o ON o.id = oi.order_id
       WHERE o.user_id = ?
       ORDER BY oi.id ASC`,
    )
    .all(userId)
    .map(mapOrderItem);
  const byOrder = new Map<number, OrderItem[]>();
  for (const item of items) {
    const list = byOrder.get(item.orderId) ?? [];
    list.push(item);
    byOrder.set(item.orderId, list);
  }
  return orders.map((order) => ({ ...order, items: byOrder.get(order.id) ?? [] }));
}

export function getOrder(userId: number, orderId: number, db = getDb()): OrderWithItems | null {
  const row = db.prepare("SELECT * FROM orders WHERE id = ? AND user_id = ?").get(orderId, userId);
  if (!row) return null;
  const items = db
    .prepare("SELECT * FROM order_items WHERE order_id = ? ORDER BY id ASC")
    .all(orderId)
    .map(mapOrderItem);
  return { ...mapOrder(row), items };
}
