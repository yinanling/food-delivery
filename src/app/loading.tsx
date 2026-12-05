export default function Loading() {
  return (
    <div className="space-y-4" aria-live="polite">
      <div className="h-8 w-40 animate-pulse rounded-lg bg-muted" />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, index) => (
          <div key={index} className="h-52 animate-pulse rounded-3xl bg-muted" />
        ))}
      </div>
      <p className="text-sm text-muted-foreground">正在加载…</p>
    </div>
  );
}
