import Link from "next/link";
import { redirect } from "next/navigation";
import { logoutAction } from "@/actions/auth";
import { EmptyState } from "@/components/empty-state";
import { Button } from "@/components/ui/button";
import { getCurrentUser } from "@/lib/auth";
import { listOrders } from "@/lib/db";
import { formatWhen, formatYuan, orderNo } from "@/lib/format";

export const metadata = { title: "我的订单" };

export default async function OrdersPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/login?next=/orders");

  const orders = listOrders(user.id);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">我的订单</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            {user.nickname}（{user.username}）
          </p>
        </div>
        <form action={logoutAction} className="sm:hidden">
          <Button type="submit" variant="outline" className="h-9 bg-white">
            退出登录
          </Button>
        </form>
      </div>

      {orders.length === 0 ? (
        <EmptyState
          emoji="📦"
          title="还没有订单"
          description="下过的单会出现在这里，包括菜品、地址和当时的价格。"
          actionHref="/restaurants"
          actionLabel="去点第一单"
        />
      ) : (
        <ul className="space-y-4">
          {orders.map((order) => (
            <li key={order.id} className="rounded-3xl bg-card p-4 ring-1 ring-foreground/10 sm:p-5">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <Link href={`/orders/${order.id}`} className="font-semibold hover:text-primary">
                    {order.restaurantName}
                  </Link>
                  <p className="text-xs text-muted-foreground">
                    {orderNo(order.id)} · {formatWhen(order.createdAt)}
                  </p>
                </div>
                <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-800">
                  {order.status}
                </span>
              </div>
              <p className="mt-3 text-sm text-muted-foreground">
                {order.items.map((item) => `${item.dishName} × ${item.quantity}`).join("、")}
              </p>
              <div className="mt-3 flex items-center justify-between">
                <span className="text-sm font-semibold tabular-nums">{formatYuan(order.totalFen)}</span>
                <Link href={`/orders/${order.id}`} className="text-sm text-primary hover:underline">
                  查看详情
                </Link>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
