import type { CartLine } from "./types";

export type RestaurantBucket = {
  restaurantId: number;
  restaurantName: string;
  restaurantSlug: string;
  restaurantEmoji: string;
  deliveryFeeFen: number;
  minOrderFen: number;
  deliveryMinutes: number;
  items: CartLine[];
  subtotalFen: number;
};

export function groupCart(lines: CartLine[]): RestaurantBucket[] {
  const map = new Map<number, RestaurantBucket>();
  for (const line of lines) {
    let bucket = map.get(line.restaurantId);
    if (!bucket) {
      bucket = {
        restaurantId: line.restaurantId,
        restaurantName: line.restaurantName,
        restaurantSlug: line.restaurantSlug,
        restaurantEmoji: line.restaurantEmoji,
        deliveryFeeFen: line.deliveryFeeFen,
        minOrderFen: line.minOrderFen,
        deliveryMinutes: line.deliveryMinutes,
        items: [],
        subtotalFen: 0,
      };
      map.set(line.restaurantId, bucket);
    }
    bucket.items.push(line);
    bucket.subtotalFen += line.priceFen * line.quantity;
  }
  return [...map.values()].sort((a, b) =>
    a.restaurantName.localeCompare(b.restaurantName, "zh"),
  );
}

export function shortfallFen(bucket: RestaurantBucket): number {
  return Math.max(0, bucket.minOrderFen - bucket.subtotalFen);
}

export type CartSummary = {
  groups: RestaurantBucket[];
  subtotalFen: number;
  deliveryFeeFen: number;
  totalFen: number;
  itemCount: number;
  blocked: { name: string; shortfallFen: number }[];
};

export function summarizeCart(lines: CartLine[]): CartSummary {
  const groups = groupCart(lines);
  const blocked = groups
    .map((group) => ({ name: group.restaurantName, shortfallFen: shortfallFen(group) }))
    .filter((item) => item.shortfallFen > 0);
  const subtotalFen = groups.reduce((sum, group) => sum + group.subtotalFen, 0);
  const deliveryFeeFen = groups.reduce((sum, group) => sum + group.deliveryFeeFen, 0);
  const itemCount = lines.reduce((sum, line) => sum + line.quantity, 0);
  return {
    groups,
    subtotalFen,
    deliveryFeeFen,
    totalFen: subtotalFen + deliveryFeeFen,
    itemCount,
    blocked,
  };
}
