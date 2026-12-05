import { EmptyState } from "@/components/empty-state";

export default function NotFound() {
  return (
    <EmptyState
      emoji="🗺️"
      title="这个页面不存在"
      description="链接可能写错了，或者这家店、这道菜、这张订单已经不在了。"
      actionHref="/"
      actionLabel="回首页"
    />
  );
}
