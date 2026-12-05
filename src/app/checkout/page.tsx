import Link from "next/link";
import { redirect } from "next/navigation";
import { CheckoutForm } from "@/components/checkout-form";
import { EmptyState } from "@/components/empty-state";
import { getCurrentUser } from "@/lib/auth";
import { summarizeCart } from "@/lib/checkout";
import { getCartLines } from "@/lib/db";
import { formatYuan } from "@/lib/format";

export const metadata = { title: "结算" };

export default async function CheckoutPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/login?next=/checkout");

  const lines = getCartLines(user.id);
  if (lines.length === 0) {
    return (
      <EmptyState
        emoji="🧾"
        title="没有可以结算的菜"
        description="购物车是空的。先去加几道菜，再回来填地址。"
        actionHref="/restaurants"
        actionLabel="去点餐"
      />
    );
  }

  const summary = summarizeCart(lines);
  const blocked = summary.blocked.length > 0;

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
      <section className="rounded-3xl bg-card p-5 ring-1 ring-foreground/10 sm:p-6">
        <h1 className="text-2xl font-semibold tracking-tight">填写收货信息</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          {user.nickname}，这笔单会记在你的账号里。支付是模拟的。
        </p>
        <div className="mt-6">
          <CheckoutForm contactName={user.nickname} phone={user.phone} blocked={blocked} />
        </div>
      </section>

      <aside className="h-fit space-y-4 rounded-3xl bg-card p-5 ring-1 ring-foreground/10">
        <h2 className="font-semibold">订单预览</h2>
        {summary.groups.map((group) => (
          <div key={group.restaurantId} className="border-b border-border pb-3 text-sm last:border-b-0">
            <p className="font-medium">
              {group.restaurantEmoji} {group.restaurantName}
            </p>
            <ul className="mt-1 space-y-1 text-muted-foreground">
              {group.items.map((item) => (
                <li key={item.dishId} className="flex justify-between gap-3">
                  <span className="truncate">
                    {item.name} × {item.quantity}
                  </span>
                  <span className="shrink-0 tabular-nums">{formatYuan(item.priceFen * item.quantity)}</span>
                </li>
              ))}
            </ul>
            <p className="mt-1 text-xs text-muted-foreground">配送 {formatYuan(group.deliveryFeeFen)}</p>
          </div>
        ))}
        <div className="flex items-center justify-between font-semibold">
          <span>应付</span>
          <span className="tabular-nums">{formatYuan(summary.totalFen)}</span>
        </div>
        {blocked ? (
          <div className="rounded-xl bg-amber-50 px-3 py-2 text-sm text-amber-900">
            {summary.blocked.map((item) => (
              <p key={item.name}>
                「{item.name}」还差 {formatYuan(item.shortfallFen)}
              </p>
            ))}
            <Link href="/cart" className="mt-1 inline-block underline">
              回到购物车
            </Link>
          </div>
        ) : summary.groups.length > 1 ? (
          <p className="text-xs text-muted-foreground">将拆成 {summary.groups.length} 笔订单，一笔对应一家店。</p>
        ) : null}
      </aside>
    </div>
  );
}
