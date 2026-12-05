import Link from "next/link";
import { AddToCartButton } from "@/components/add-to-cart-button";
import { EmptyState } from "@/components/empty-state";
import { FoodMark } from "@/components/food-mark";
import { SearchForm } from "@/components/search-form";
import { getCurrentUser } from "@/lib/auth";
import { getCartQuantityMap, listCategories, searchDishes } from "@/lib/db";
import { formatYuan, spicyLabel } from "@/lib/format";
import { cn } from "@/lib/utils";

export const metadata = { title: "搜索" };

function one(value: string | string[] | undefined): string {
  if (Array.isArray(value)) return value[0] ?? "";
  return value ?? "";
}

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string | string[]; category?: string | string[] }>;
}) {
  const params = await searchParams;
  const q = one(params.q).trim().slice(0, 40);
  const category = one(params.category).trim().slice(0, 20);
  const categories = listCategories();
  const searching = Boolean(q || category);
  const results = searching ? searchDishes(q, category) : [];
  const user = await getCurrentUser();
  const quantities = user ? getCartQuantityMap(user.id) : new Map<number, number>();
  const returnTo = `/search?q=${encodeURIComponent(q)}&category=${encodeURIComponent(category)}`;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">搜一道菜</h1>
        <p className="mt-1 text-sm text-muted-foreground">可以按菜名、分类或商家名字找。</p>
      </div>
      <SearchForm defaultQuery={q} autoFocus className="max-w-xl" />
      <div className="flex gap-2 overflow-x-auto pb-1">
        <Link
          href={q ? `/search?q=${encodeURIComponent(q)}` : "/search"}
          className={cn(
            "shrink-0 rounded-full px-3 py-1.5 text-sm",
            category ? "bg-white ring-1 ring-border" : "bg-primary text-primary-foreground",
          )}
        >
          全部分类
        </Link>
        {categories.map((item) => {
          const href = `/search?category=${encodeURIComponent(item)}${q ? `&q=${encodeURIComponent(q)}` : ""}`;
          const active = category === item;
          return (
            <Link
              key={item}
              href={href}
              className={cn(
                "shrink-0 rounded-full px-3 py-1.5 text-sm",
                active ? "bg-primary text-primary-foreground" : "bg-white ring-1 ring-border",
              )}
            >
              {item}
            </Link>
          );
        })}
      </div>

      {!searching ? (
        <EmptyState
          emoji="🔎"
          title="还没有开始搜"
          description="试试「牛肉」「奶茶」或「饺子」，也可以先点上面的分类。"
        />
      ) : results.length === 0 ? (
        <EmptyState
          emoji="🍽️"
          title={`没有找到「${q || category}」`}
          description="换个词，或者去掉分类再搜一次。商家菜单里也许用了别的叫法。"
          actionHref="/restaurants"
          actionLabel="去逛商家"
        />
      ) : (
        <div className="space-y-3">
          <p className="text-sm text-muted-foreground">找到 {results.length} 道菜</p>
          <ul className="divide-y divide-border rounded-3xl bg-card px-4 ring-1 ring-foreground/10">
            {results.map((dish) => {
              const spicy = spicyLabel(dish.spicy);
              return (
                <li key={dish.id} className="flex flex-col gap-3 py-4 sm:flex-row sm:items-center">
                  <FoodMark emoji={dish.emoji} accent="#E23D28" className="size-14 text-2xl" />
                  <div className="min-w-0 flex-1">
                    <Link href={`/dishes/${dish.id}`} className="font-medium hover:text-primary">
                      {dish.name}
                    </Link>
                    <p className="mt-0.5 text-xs text-muted-foreground">
                      {dish.restaurantEmoji} {dish.restaurantName} · {dish.category}
                      {spicy ? ` · ${spicy}` : ""}
                    </p>
                    <p className="mt-1 line-clamp-1 text-sm text-muted-foreground">{dish.description}</p>
                  </div>
                  <div className="flex items-center justify-between gap-3 sm:flex-col sm:items-end">
                    <span className="font-semibold tabular-nums">{formatYuan(dish.priceFen)}</span>
                    <AddToCartButton
                      dishId={dish.id}
                      returnTo={returnTo}
                      quantity={quantities.get(dish.id) ?? 0}
                    />
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </div>
  );
}
