import Link from "next/link";
import { removeRestaurantAction } from "@/actions/cart";
import { EmptyState } from "@/components/empty-state";
import { FoodMark } from "@/components/food-mark";
import { QuantityControl } from "@/components/quantity-control";
import { Button } from "@/components/ui/button";
import { getCurrentUser } from "@/lib/auth";
import { summarizeCart } from "@/lib/checkout";
import { getCartLines } from "@/lib/db";
import { formatYuan } from "@/lib/format";

export const metadata = { title: "购物车" };

export default async function CartPage() {
  const user = await getCurrentUser();
  if (!user) {
    return (
      <EmptyState
        emoji="🛒"
        title="登录后才能看到购物车"
        description="购物车保存在你的账号里。换一台电脑登录，还是这些菜。"
        actionHref="/login?next=/cart"
        actionLabel="去登录"
      />
    );
  }

  const lines = getCartLines(user.id);
  if (lines.length === 0) {
    return (
      <EmptyState
        emoji="🥡"
        title="购物车还是空的"
        description="去商家菜单里加一道菜。数量可以在这里改，也可以直接删掉。"
        actionHref="/restaurants"
        actionLabel="去看看商家"
      />
    );
  }

  const summary = summarizeCart(lines);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">购物车</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          共 {summary.itemCount} 份。不同商家会拆成多笔订单，各自计算配送费。
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr_300px]">
        <div className="space-y-4">
          {summary.groups.map((group) => {
            const short = Math.max(0, group.minOrderFen - group.subtotalFen);
            return (
              <section key={group.restaurantId} className="rounded-3xl bg-card p-4 ring-1 ring-foreground/10 sm:p-5">
                <div className="flex items-start justify-between gap-3">
                  <Link href={`/restaurants/${group.restaurantSlug}`} className="font-semibold hover:text-primary">
                    {group.restaurantEmoji} {group.restaurantName}
                  </Link>
                  <form action={removeRestaurantAction}>
                    <input type="hidden" name="restaurantId" value={group.restaurantId} />
                    <Button type="submit" variant="ghost" className="h-8 px-2 text-muted-foreground">
                      移出
                    </Button>
                  </form>
                </div>
                <p className="mt-1 text-xs text-muted-foreground">
                  起送 {formatYuan(group.minOrderFen)} · 配送 {formatYuan(group.deliveryFeeFen)} · 约{" "}
                  {group.deliveryMinutes} 分钟
                </p>
                <ul className="mt-3 divide-y divide-border">
                  {group.items.map((item) => (
                    <li key={item.dishId} className="flex flex-wrap items-center gap-3 py-3">
                      <FoodMark emoji={item.emoji} accent="#E23D28" className="size-12 text-xl" />
                      <div className="min-w-0 flex-1">
                        <Link href={`/dishes/${item.dishId}`} className="font-medium hover:text-primary">
                          {item.name}
                        </Link>
                        <p className="text-xs text-muted-foreground">{formatYuan(item.priceFen)}</p>
                      </div>
                      <QuantityControl dishId={item.dishId} quantity={item.quantity} />
                      <span className="ml-auto w-16 text-right text-sm font-semibold tabular-nums">
                        {formatYuan(item.priceFen * item.quantity)}
                      </span>
                    </li>
                  ))}
                </ul>
                <div className="mt-2 flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">小计</span>
                  <span className="font-medium tabular-nums">{formatYuan(group.subtotalFen)}</span>
                </div>
                {short > 0 ? (
                  <p className="mt-2 rounded-xl bg-amber-50 px-3 py-2 text-sm text-amber-900">
                    还差 {formatYuan(short)} 才到这家的起送价。
                    <Link href={`/restaurants/${group.restaurantSlug}`} className="ml-1 underline">
                      再去加点
                    </Link>
                  </p>
                ) : null}
              </section>
            );
          })}
        </div>

        <aside className="h-fit rounded-3xl bg-card p-5 ring-1 ring-foreground/10 lg:sticky lg:top-24">
          <h2 className="font-semibold">合计</h2>
          <dl className="mt-3 space-y-2 text-sm">
            <div className="flex justify-between">
              <dt className="text-muted-foreground">商品</dt>
              <dd className="tabular-nums">{formatYuan(summary.subtotalFen)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-muted-foreground">配送费</dt>
              <dd className="tabular-nums">{formatYuan(summary.deliveryFeeFen)}</dd>
            </div>
            <div className="flex justify-between border-t border-border pt-2 text-base font-semibold">
              <dt>应付</dt>
              <dd className="tabular-nums">{formatYuan(summary.totalFen)}</dd>
            </div>
          </dl>
          {summary.blocked.length > 0 ? (
            <p className="mt-4 text-sm text-amber-800">还有商家没到起送价，先补一点再结算。</p>
          ) : (
            <Button nativeButton={false} render={<Link href="/checkout" />} className="mt-4 h-11 w-full">
              去结算
            </Button>
          )}
        </aside>
      </div>
    </div>
  );
}
