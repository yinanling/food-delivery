import { CuisineChips } from "@/components/cuisine-chips";
import { EmptyState } from "@/components/empty-state";
import { RestaurantCard } from "@/components/restaurant-card";
import { listCuisines, listRestaurants } from "@/lib/db";

export const metadata = { title: "商家" };

export default async function RestaurantsPage({
  searchParams,
}: {
  searchParams: Promise<{ cuisine?: string }>;
}) {
  const { cuisine } = await searchParams;
  const current = cuisine?.trim() || undefined;
  const cuisines = listCuisines();
  const shops = listRestaurants(current);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">周边商家</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          {current ? `正在看「${current}」` : "临江大学南门、北门和宿舍区的店"}
        </p>
      </div>
      <CuisineChips cuisines={cuisines} current={current} />
      {shops.length === 0 ? (
        <EmptyState
          emoji="🍽️"
          title="这个菜系还没有店"
          description="换一个分类，或者回全部商家看看。"
          actionHref="/restaurants"
          actionLabel="查看全部商家"
        />
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {shops.map((shop) => (
            <RestaurantCard key={shop.id} shop={shop} />
          ))}
        </div>
      )}
    </div>
  );
}
