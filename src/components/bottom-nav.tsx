"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ClipboardList, House, Search, ShoppingBag, Store } from "lucide-react";
import { cn } from "@/lib/utils";

const items = [
  { href: "/", label: "首页", icon: House, exact: true },
  { href: "/restaurants", label: "商家", icon: Store },
  { href: "/search", label: "搜索", icon: Search },
  { href: "/cart", label: "购物车", icon: ShoppingBag },
  { href: "/orders", label: "订单", icon: ClipboardList },
];

export function BottomNav({ cartCount }: { cartCount: number }) {
  const pathname = usePathname();

  return (
    <nav
      aria-label="底部导航"
      className="fixed inset-x-0 bottom-0 z-30 border-t border-border bg-background/95 backdrop-blur md:hidden"
    >
      <ul className="mx-auto grid max-w-lg grid-cols-5 px-1 pb-[env(safe-area-inset-bottom)]">
        {items.map((item) => {
          const active = item.exact
            ? pathname === item.href
            : pathname === item.href || pathname.startsWith(`${item.href}/`);
          const Icon = item.icon;
          return (
            <li key={item.href}>
              <Link
                href={item.href}
                className={cn(
                  "relative flex flex-col items-center gap-0.5 py-2 text-[11px]",
                  active ? "text-primary" : "text-muted-foreground",
                )}
              >
                <Icon className="size-5" />
                {item.label}
                {item.href === "/cart" && cartCount > 0 ? (
                  <span className="absolute top-1 right-1/2 translate-x-3.5 rounded-full bg-primary px-1 text-[10px] leading-4 text-primary-foreground">
                    {cartCount > 99 ? "99+" : cartCount}
                  </span>
                ) : null}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
