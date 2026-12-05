import Link from "next/link";
import { CuisineChips } from "@/components/cuisine-chips";
import { FoodMark } from "@/components/food-mark";
import { RestaurantCard } from "@/components/restaurant-card";
import { SearchForm } from "@/components/search-form";
import { buttonVariants } from "@/components/ui/button";
import { listCuisines, listPopularDishes, listRestaurants } from "@/lib/db";
import { formatYuan } from "@/lib/format";
import { cn } from "@/lib/utils";

const steps = [
  { n: "01", title: "选一家店", text: "按菜系看临江大学周边的商家。" },
  { n: "02", title: "加进购物车", text: "登录后数量会记在你的账号里。" },
  { n: "03", title: "填写宿舍地址", text: "凑够起送价就能结算。" },
  { n: "04", title: "模拟支付", text: "没有真实扣款，订单会留在历史里。" },
];

export default function HomePage() {
  const shops = listRestaurants();
  const cuisines = listCuisines();
  const popular = listPopularDishes(6);

  return (
    <div className="space-y-12">
      <section className="grid items-center gap-8 lg:grid-cols-[1.15fr_0.85fr]">
        <div>
          <p className="text-sm font-medium text-primary">临江大学 · 送到宿舍楼下</p>
          <h1 className="mt-2 max-w-xl text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
            下课了，先点一口热的。
          </h1>
          <p className="mt-4 max-w-lg text-base leading-7 text-muted-foreground">
            味来收录了校园周边 {shops.length} 家店。搜一道菜，装进购物车，填上宿舍楼号，这笔订单就记在你的账号里。
          </p>
          <SearchForm className="mt-6 max-w-xl" />
          <div className="mt-5 flex flex-wrap gap-3 text-sm text-muted-foreground">
            <span>{shops.length} 家店</span>
            <span>约 30 分钟送达</span>
            <span>支付是模拟的</span>
          </div>
        </div>
        <div className="hidden gap-3 lg:grid">
          {popular.slice(0, 3).map((dish) => (
            <Link
              key={dish.id}
              href={`/dishes/${dish.id}`}
              className="flex items-center gap-3 rounded-3xl bg-card p-3 ring-1 ring-foreground/10"
            >
              <FoodMark emoji={dish.emoji} accent="#E23D28" className="size-14 text-2xl" />
              <div className="min-w-0">
                <p className="truncate font-medium">{dish.name}</p>
                <p className="truncate text-xs text-muted-foreground">
                  {dish.restaurantEmoji} {dish.restaurantName}
                </p>
                <p className="mt-1 text-sm font-semibold tabular-nums">{formatYuan(dish.priceFen)}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section>
        <div className="mb-4 flex items-end justify-between gap-3">
          <div>
            <h2 className="text-xl font-semibold">按菜系找店</h2>
            <p className="mt-1 text-sm text-muted-foreground">想吃辣的、喝奶茶，或只要一碗面。</p>
          </div>
          <Link href="/restaurants" className="text-sm text-primary hover:underline">
            全部商家
          </Link>
        </div>
        <CuisineChips cuisines={cuisines} />
      </section>

      <section>
        <div className="mb-4 flex items-end justify-between">
          <h2 className="text-xl font-semibold">正在出餐的店</h2>
          <Link href="/restaurants" className={cn(buttonVariants({ variant: "outline" }), "h-9 bg-white")}>
            去看看
          </Link>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {shops.slice(0, 6).map((shop) => (
            <RestaurantCard key={shop.id} shop={shop} />
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-xl font-semibold">同学常点</h2>
        <ul className="mt-4 grid gap-3 sm:grid-cols-2">
          {popular.map((dish) => (
            <li key={dish.id}>
              <Link
                href={`/dishes/${dish.id}`}
                className="flex items-center gap-3 rounded-2xl bg-card p-3 ring-1 ring-foreground/10 hover:bg-accent/40"
              >
                <FoodMark emoji={dish.emoji} accent="#C2410C" className="size-12 text-xl" />
                <div className="min-w-0 flex-1">
                  <p className="truncate font-medium">{dish.name}</p>
                  <p className="truncate text-xs text-muted-foreground">
                    {dish.restaurantName} · {dish.category}
                  </p>
                </div>
                <span className="text-sm font-semibold tabular-nums">{formatYuan(dish.priceFen)}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {steps.map((step) => (
          <div key={step.n} className="rounded-2xl bg-card p-4 ring-1 ring-foreground/10">
            <p className="text-xs font-medium text-primary">{step.n}</p>
            <h3 className="mt-2 font-semibold">{step.title}</h3>
            <p className="mt-1 text-sm text-muted-foreground">{step.text}</p>
          </div>
        ))}
      </section>
    </div>
  );
}
