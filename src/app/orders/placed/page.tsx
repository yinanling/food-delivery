import Link from "next/link";
import { redirect } from "next/navigation";
import { buttonVariants } from "@/components/ui/button";
import { getCurrentUser } from "@/lib/auth";
import { getOrder } from "@/lib/db";
import { formatYuan, orderNo } from "@/lib/format";
import { cn } from "@/lib/utils";
import type { OrderWithItems } from "@/lib/types";

export const metadata = { title: "下单成功" };

export default async function PlacedPage({
  searchParams,
}: {
  searchParams: Promise<{ ids?: string }>;
}) {
  const user = await getCurrentUser();
  if (!user) redirect("/login?next=/orders");
  const { ids } = await searchParams;
  const orderIds = (ids ?? "")
    .split(",")
    .map((part) => Number(part))
    .filter((id) => Number.isInteger(id) && id > 0);

  const orders = orderIds
    .map((id) => getOrder(user.id, id))
    .filter((order): order is OrderWithItems => order !== null);

  return (
    <div className="mx-auto max-w-xl space-y-6 text-center">
      <div className="rounded-3xl bg-card px-6 py-10 ring-1 ring-foreground/10">
        <div className="mx-auto grid size-14 place-items-center rounded-full bg-emerald-100 text-2xl" aria-hidden>
          ✓
        </div>
        <h1 className="mt-4 text-2xl font-semibold">模拟支付成功</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          {orders.length > 0
            ? `已生成 ${orders.length} 笔订单，商家状态是「已接单」。没有发生真实扣款。`
            : "没有找到刚才的订单。可以到订单列表里再看一眼。"}
        </p>
      </div>
      {orders.length > 0 ? (
        <ul className="space-y-3 text-left">
          {orders.map((order) => (
            <li key={order.id} className="rounded-2xl bg-card p-4 ring-1 ring-foreground/10">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="font-medium">{order.restaurantName}</p>
                  <p className="text-xs text-muted-foreground">{orderNo(order.id)}</p>
                </div>
                <span className="font-semibold tabular-nums">{formatYuan(order.totalFen)}</span>
              </div>
              <Link href={`/orders/${order.id}`} className="mt-2 inline-block text-sm text-primary hover:underline">
                查看这单
              </Link>
            </li>
          ))}
        </ul>
      ) : null}
      <div className="flex flex-wrap justify-center gap-3">
        <Link href="/orders" className={cn(buttonVariants(), "h-10 px-4")}>
          我的订单
        </Link>
        <Link href="/restaurants" className={cn(buttonVariants({ variant: "outline" }), "h-10 bg-white px-4")}>
          再去看看
        </Link>
      </div>
    </div>
  );
}
