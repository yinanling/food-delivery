import Link from "next/link";
import { AddToCartButton } from "@/components/add-to-cart-button";
import { FoodMark } from "@/components/food-mark";
import { Badge } from "@/components/ui/badge";
import { formatYuan, spicyLabel } from "@/lib/format";
import type { Dish } from "@/lib/types";

export function DishList({
  dishes,
  accent,
  returnTo,
  quantities,
}: {
  dishes: Dish[];
  accent: string;
  returnTo: string;
  quantities: Map<number, number>;
}) {
  const categories: string[] = [];
  for (const dish of dishes) {
    if (!categories.includes(dish.category)) categories.push(dish.category);
  }

  return (
    <div className="space-y-8">
      {categories.length > 1 ? (
        <div className="flex gap-2 overflow-x-auto pb-1">
          {categories.map((category, index) => (
            <a
              key={category}
              href={`#menu-${index}`}
              className="shrink-0 rounded-full bg-white px-3 py-1.5 text-sm ring-1 ring-border hover:bg-accent"
            >
              {category}
            </a>
          ))}
        </div>
      ) : null}

      {categories.map((category, index) => (
        <section key={category} id={`menu-${index}`} className="scroll-mt-24">
          <h2 className="mb-1 text-sm font-semibold tracking-wide text-muted-foreground">{category}</h2>
          <ul className="divide-y divide-border/80">
            {dishes
              .filter((dish) => dish.category === category)
              .map((dish) => {
                const spicy = spicyLabel(dish.spicy);
                return (
                  <li key={dish.id} className="flex gap-3 py-4">
                    <FoodMark emoji={dish.emoji} accent={accent} className="size-16 shrink-0 text-2xl sm:size-20 sm:text-3xl" />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0">
                          <Link href={`/dishes/${dish.id}`} className="font-medium hover:text-primary">
                            {dish.name}
                          </Link>
                          <div className="mt-1 flex flex-wrap items-center gap-1.5">
                            {spicy ? (
                              <Badge variant="secondary" className="bg-orange-100 text-orange-800">
                                {spicy}
                              </Badge>
                            ) : null}
                            <span className="text-xs text-muted-foreground">月售 {dish.soldCount}</span>
                          </div>
                        </div>
                        <span className="shrink-0 text-base font-semibold tabular-nums">{formatYuan(dish.priceFen)}</span>
                      </div>
                      <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">{dish.description}</p>
                      <div className="mt-3 flex justify-end">
                        <AddToCartButton
                          dishId={dish.id}
                          returnTo={returnTo}
                          quantity={quantities.get(dish.id) ?? 0}
                        />
                      </div>
                    </div>
                  </li>
                );
              })}
          </ul>
        </section>
      ))}
    </div>
  );
}
