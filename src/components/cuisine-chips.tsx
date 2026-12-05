import Link from "next/link";
import { cn } from "@/lib/utils";

export function CuisineChips({
  cuisines,
  current,
}: {
  cuisines: string[];
  current?: string;
}) {
  const items = ["全部", ...cuisines];
  return (
    <div className="flex gap-2 overflow-x-auto pb-1">
      {items.map((item) => {
        const active = item === "全部" ? !current : current === item;
        const href = item === "全部" ? "/restaurants" : `/restaurants?cuisine=${encodeURIComponent(item)}`;
        return (
          <Link
            key={item}
            href={href}
            className={cn(
              "shrink-0 rounded-full px-3 py-1.5 text-sm transition",
              active
                ? "bg-primary text-primary-foreground"
                : "bg-white text-foreground ring-1 ring-border hover:bg-accent",
            )}
          >
            {item}
          </Link>
        );
      })}
    </div>
  );
}
