import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import { getOrder } from "@/lib/db";
import { formatWhen, formatYuan, orderNo } from "@/lib/format";

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return { title: `订单 ${orderNo(Number(id) || 0)}` };
}

export default async function OrderDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const user = await getCurrentUser();
  if (!user) redirect("/login?next=/orders");
  const { id } = await params;
  const orderId = Number(id);
  if (!Number.isInteger(orderId)) notFound();
  const order = getOrder(user.id, orderId);
  if (!order) notFound();

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <Link href="/orders" className="text-sm text-muted-foreground hover:text-foreground">
        ← 我的订单
      </Link>
      <header className="rounded-3xl bg-card p-5 ring-1 ring-foreground/10">
        <p className="text-sm text-emerald-700">{order.status}</p>
        <h1 className="mt-1 text-2xl font-semibold">{order.restaurantName}</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          {orderNo(order.id)} · {formatWhen(order.createdAt)}
        </p>
      </header>
      <section className="rounded-3xl bg-card p-5 ring-1 ring-foreground/10">
        <h2 className="font-semibold">菜品</h2>
        <ul className="mt-3 divide-y divide-border">
          {order.items.map((item) => (
            <li key={item.id} className="flex items-center justify-between gap-3 py-3 text-sm">
              <span>
                {item.dishName}
                <span className="text-muted-foreground"> × {item.quantity}</span>
              </span>
              <span className="tabular-nums">{formatYuan(item.unitPriceFen * item.quantity)}</span>
            </li>
          ))}
        </ul>
        <dl className="mt-2 space-y-1 text-sm">
          <div className="flex justify-between text-muted-foreground">
            <dt>商品</dt>
            <dd className="tabular-nums">{formatYuan(order.subtotalFen)}</dd>
          </div>
          <div className="flex justify-between text-muted-foreground">
            <dt>配送费</dt>
            <dd className="tabular-nums">{formatYuan(order.deliveryFeeFen)}</dd>
          </div>
          <div className="flex justify-between pt-1 text-base font-semibold">
            <dt>实付</dt>
            <dd className="tabular-nums">{formatYuan(order.totalFen)}</dd>
          </div>
        </dl>
      </section>
      <section className="rounded-3xl bg-card p-5 text-sm ring-1 ring-foreground/10">
        <h2 className="font-semibold">送到</h2>
        <p className="mt-2">
          {order.contactName} · {order.phone}
        </p>
        <p className="mt-1 text-muted-foreground">{order.address}</p>
        {order.note ? <p className="mt-2 text-muted-foreground">备注：{order.note}</p> : null}
      </section>
    </div>
  );
}
