import Link from "next/link";
import { notFound } from "next/navigation";
import { AddToCartButton } from "@/components/add-to-cart-button";
import { FoodMark } from "@/components/food-mark";
import { Badge } from "@/components/ui/badge";
import { getCurrentUser } from "@/lib/auth";
import { getCartQuantityMap, getDish, getRestaurantBySlug, listRelatedDishes } from "@/lib/db";
import { formatYuan, spicyLabel } from "@/lib/format";

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const dish = getDish(Number(id));
  return { title: dish?.name ?? "菜品" };
}

export default async function DishPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const dishId = Number(id);
  if (!Number.isInteger(dishId)) notFound();
  const dish = getDish(dishId);
  if (!dish) notFound();

  const shop = getRestaurantBySlug(dish.restaurantSlug);
  const related = listRelatedDishes(dish);
  const user = await getCurrentUser();
  const quantities = user ? getCartQuantityMap(user.id) : new Map<number, number>();
  const returnTo = `/dishes/${dish.id}`;
  const spicy = spicyLabel(dish.spicy);

  return (
    <div className="mx-auto max-w-3xl space-y-8">
      <Link
        href={`/restaurants/${dish.restaurantSlug}`}
        className="text-sm text-muted-foreground hover:text-foreground"
      >
        ← {dish.restaurantEmoji} {dish.restaurantName}
      </Link>
      <article className="grid gap-6 rounded-3xl bg-card p-5 ring-1 ring-foreground/10 sm:grid-cols-[180px_1fr] sm:p-7">
        <FoodMark emoji={dish.emoji} accent={shop?.accent ?? "#E23D28"} className="h-40 text-6xl sm:h-full" />
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="secondary">{dish.category}</Badge>
            {spicy ? <Badge variant="outline">{spicy}</Badge> : null}
          </div>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight">{dish.name}</h1>
          <p className="mt-3 text-sm leading-6 text-muted-foreground">{dish.description}</p>
          <p className="mt-4 text-2xl font-semibold tabular-nums">{formatYuan(dish.priceFen)}</p>
          <p className="mt-1 text-xs text-muted-foreground">月售 {dish.soldCount}</p>
          <div className="mt-5">
            <AddToCartButton dishId={dish.id} returnTo={returnTo} quantity={quantities.get(dish.id) ?? 0} />
          </div>
        </div>
      </article>

      {shop ? (
        <p className="text-sm text-muted-foreground">
          {shop.address} · 配送 {formatYuan(shop.deliveryFeeFen)} · 起送 {formatYuan(shop.minOrderFen)} · 约{" "}
          {shop.deliveryMinutes} 分钟
        </p>
      ) : null}

      {related.length > 0 ? (
        <section>
          <h2 className="text-lg font-semibold">同店的其他{dish.category}</h2>
          <ul className="mt-3 divide-y divide-border rounded-2xl bg-card px-4 ring-1 ring-foreground/10">
            {related.map((item) => (
              <li key={item.id} className="flex items-center justify-between gap-3 py-3">
                <Link href={`/dishes/${item.id}`} className="min-w-0 hover:text-primary">
                  <span className="mr-2" aria-hidden>
                    {item.emoji}
                  </span>
                  {item.name}
                </Link>
                <span className="shrink-0 text-sm font-medium tabular-nums">{formatYuan(item.priceFen)}</span>
              </li>
            ))}
          </ul>
        </section>
      ) : null}
    </div>
  );
}
