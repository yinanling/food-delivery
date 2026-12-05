import { cn } from "@/lib/utils";

export function FoodMark({
  emoji,
  accent,
  className,
}: {
  emoji: string;
  accent: string;
  className?: string;
}) {
  return (
    <div
      aria-hidden
      className={cn("grid place-items-center rounded-2xl", className)}
      style={{
        background: `linear-gradient(145deg, ${accent}33, ${accent}88)`,
      }}
    >
      <span className="leading-none">{emoji}</span>
    </div>
  );
}
