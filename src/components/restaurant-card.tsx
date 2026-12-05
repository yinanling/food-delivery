import Link from "next/link";
import { formatSales, formatYuan } from "@/lib/format";
import type { Restaurant } from "@/lib/types";

export function RestaurantCard({ shop }: { shop: Restaurant }) {
  return (
    <Link href={`/restaurants/${shop.slug}`} className="group block h-full">
      <article className="flex h-full flex-col overflow-hidden rounded-3xl bg-card shadow-[0_16px_40px_-28px_rgba(120,50,20,0.7)] ring-1 ring-foreground/10 transition duration-200 group-hover:-translate-y-0.5">
        <div
          className="flex h-28 items-end justify-between px-4 py-3 text-white"
          style={{ background: `linear-gradient(135deg, ${shop.accent}, ${shop.accent}bb)` }}
        >
          <span className="text-4xl drop-shadow-sm" aria-hidden>
            {shop.emoji}
          </span>
          <span className="rounded-full bg-white/90 px-2.5 py-1 text-xs font-medium text-stone-800">
            {shop.cuisine}
          </span>
        </div>
        <div className="flex flex-1 flex-col gap-2 p-4">
          <div className="flex items-start justify-between gap-3">
            <h3 className="text-base font-semibold tracking-tight">{shop.name}</h3>
            <span className="shrink-0 text-sm font-medium text-amber-700">
              ★ {shop.rating.toFixed(1)}
            </span>
          </div>
          <p className="text-sm text-muted-foreground">{shop.slogan}</p>
          <p className="mt-auto pt-2 text-xs leading-5 text-muted-foreground">
            月售 {formatSales(shop.monthlySales)} · 约 {shop.deliveryMinutes} 分钟
            <br />
            {shop.deliveryFeeFen === 0 ? "免配送费" : `配送 ${formatYuan(shop.deliveryFeeFen)}`} · 起送{" "}
            {formatYuan(shop.minOrderFen)}
          </p>
        </div>
      </article>
    </Link>
  );
}
