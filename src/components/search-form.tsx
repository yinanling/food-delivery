import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

export function SearchForm({
  defaultQuery = "",
  className,
  autoFocus = false,
}: {
  defaultQuery?: string;
  className?: string;
  autoFocus?: boolean;
}) {
  return (
    <form action="/search" className={cn("flex gap-2", className)}>
      <label className="relative min-w-0 flex-1">
        <span className="sr-only">搜索菜品、分类或商家</span>
        <Input
          name="q"
          defaultValue={defaultQuery}
          placeholder="搜索菜品、分类或商家"
          autoFocus={autoFocus}
          className="h-11 bg-white pr-3"
        />
      </label>
      <Button type="submit" className="h-11 px-4">
        搜索
      </Button>
    </form>
  );
}
