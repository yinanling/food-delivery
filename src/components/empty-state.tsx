import Link from "next/link";
import { Button } from "@/components/ui/button";

export function EmptyState({
  emoji,
  title,
  description,
  actionHref,
  actionLabel,
}: {
  emoji: string;
  title: string;
  description: string;
  actionHref?: string;
  actionLabel?: string;
}) {
  return (
    <div className="rounded-3xl border border-dashed border-border bg-card/80 px-6 py-14 text-center">
      <div className="text-4xl" aria-hidden>
        {emoji}
      </div>
      <h2 className="mt-3 text-lg font-semibold">{title}</h2>
      <p className="mx-auto mt-2 max-w-md text-sm text-muted-foreground">{description}</p>
      {actionHref && actionLabel ? (
        <Button
          nativeButton={false}
          render={<Link href={actionHref} />}
          className="mt-5 h-10 px-4"
        >
          {actionLabel}
        </Button>
      ) : null}
    </div>
  );
}
