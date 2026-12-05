import Link from "next/link";
import { notFound } from "next/navigation";
import { DishList } from "@/components/dish-list";
import { getCurrentUser } from "@/lib/auth";
import { getCartQuantityMap, getRestaurantBySlug, listDishesByRestaurant } from "@/lib/db";
import { formatSales, formatYuan } from "@/lib/format";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const shop = getRestaurantBySlug(slug);
  return { title: shop?.name ?? "商家" };
}

export default async function RestaurantPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const shop = getRestaurantBySlug(slug);
  if (!shop) notFound();

  const dishes = listDishesByRestaurant(shop.id);
  const user = await getCurrentUser();
  const quantities = user ? getCartQuantityMap(user.id) : new Map<number, number>();
  const returnTo = `/restaurants/${shop.slug}`;

  return (
    <div className="space-y-6">
      <Link href="/restaurants" className="text-sm text-muted-foreground hover:text-foreground">
        ← 全部商家
      </Link>
      <header
        className="overflow-hidden rounded-3xl text-white"
        style={{ background: `linear-gradient(135deg, ${shop.accent}, ${shop.accent}cc)` }}
      >
        <div className="flex flex-col gap-4 p-5 sm:flex-row sm:items-end sm:justify-between sm:p-7">
          <div>
            <p className="text-sm text-white/80">{shop.cuisine}</p>
            <h1 className="mt-1 flex items-center gap-2 text-3xl font-semibold">
              <span aria-hidden>{shop.emoji}</span>
              {shop.name}
            </h1>
            <p className="mt-2 max-w-xl text-sm text-white/90">{shop.slogan}</p>
          </div>
          <dl className="grid grid-cols-2 gap-x-6 gap-y-1 text-sm sm:text-right">
            <div>
              <dt className="text-white/70">评分</dt>
              <dd>★ {shop.rating.toFixed(1)}</dd>
            </div>
            <div>
              <dt className="text-white/70">月售</dt>
              <dd>{formatSales(shop.monthlySales)}</dd>
            </div>
            <div>
              <dt className="text-white/70">配送</dt>
              <dd>
                {formatYuan(shop.deliveryFeeFen)} · 约 {shop.deliveryMinutes} 分钟
              </dd>
            </div>
            <div>
              <dt className="text-white/70">起送</dt>
              <dd>{formatYuan(shop.minOrderFen)}</dd>
            </div>
          </dl>
        </div>
      </header>
      <p className="text-sm text-muted-foreground">{shop.address}</p>
      {!user ? (
        <p className="rounded-2xl bg-amber-50 px-4 py-3 text-sm text-amber-900 ring-1 ring-amber-200">
          浏览菜单不需要登录。加入购物车时会先去
          <Link href={`/login?next=${encodeURIComponent(returnTo)}`} className="mx-1 font-medium underline">
            登录
          </Link>
          ，这样购物车才能留在你的账号里。
        </p>
      ) : null}
      <DishList dishes={dishes} accent={shop.accent} returnTo={returnTo} quantities={quantities} />
    </div>
  );
}
