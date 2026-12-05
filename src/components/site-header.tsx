import Link from "next/link";
import { LogOut, Search, ShoppingBag } from "lucide-react";
import { logoutAction } from "@/actions/auth";
import { SearchForm } from "@/components/search-form";
import { Button, buttonVariants } from "@/components/ui/button";
import type { UserPublic } from "@/lib/types";
import { cn } from "@/lib/utils";

export function SiteHeader({
  user,
  cartCount,
}: {
  user: UserPublic | null;
  cartCount: number;
}) {
  return (
    <header className="sticky top-0 z-30 border-b border-border/80 bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center gap-3 px-4">
        <Link href="/" className="flex shrink-0 items-center gap-2">
          <span className="grid size-9 place-items-center rounded-xl bg-primary text-sm font-semibold text-primary-foreground">
            味
          </span>
          <span className="leading-tight">
            <span className="block text-base font-semibold tracking-tight">味来</span>
            <span className="hidden text-[11px] text-muted-foreground sm:block">临江大学周边</span>
          </span>
        </Link>

        <SearchForm className="mx-4 hidden min-w-0 max-w-md flex-1 md:flex" />

        <nav className="ml-auto flex items-center gap-1 sm:gap-2">
          <Link
            href="/search"
            aria-label="搜索"
            className={cn(buttonVariants({ variant: "ghost", size: "icon" }), "md:hidden")}
          >
            <Search />
          </Link>
          <Link
            href="/restaurants"
            className="hidden rounded-lg px-3 py-2 text-sm hover:bg-muted md:inline"
          >
            商家
          </Link>
          <Link
            href="/cart"
            className={cn(buttonVariants({ variant: "outline", size: "default" }), "h-9 bg-white px-2.5")}
          >
            <ShoppingBag />
            <span className="hidden sm:inline">购物车</span>
            {cartCount > 0 ? (
              <span className="grid min-w-5 place-items-center rounded-full bg-primary px-1.5 text-[11px] leading-5 text-primary-foreground">
                {cartCount > 99 ? "99+" : cartCount}
              </span>
            ) : null}
          </Link>
          {user ? (
            <>
              <Link
                href="/orders"
                className="max-w-28 truncate rounded-lg px-2 py-2 text-sm hover:bg-muted"
              >
                {user.nickname}
              </Link>
              <form action={logoutAction}>
                <Button type="submit" variant="ghost" className="h-9 px-2" aria-label="退出登录">
                  <LogOut className="sm:hidden" />
                  <span className="hidden sm:inline">退出</span>
                </Button>
              </form>
            </>
          ) : (
            <>
              <Link href="/login" className={cn(buttonVariants({ variant: "ghost" }), "h-9 px-2.5")}>
                登录
              </Link>
              <Link href="/register" className={cn(buttonVariants(), "h-9 px-3")}>
                注册
              </Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
