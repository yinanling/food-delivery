import type { Metadata } from "next";
import { BottomNav } from "@/components/bottom-nav";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { Toaster } from "@/components/ui/sonner";
import { getCurrentUser } from "@/lib/auth";
import { getCartCount } from "@/lib/db";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "味来 · 校园外卖",
    template: "%s · 味来",
  },
  description: "临江大学周边外卖演示：浏览商家、搜索菜品、加入购物车并模拟下单。",
};

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const user = await getCurrentUser();
  const cartCount = user ? getCartCount(user.id) : 0;

  return (
    <html lang="zh-CN" className="h-full antialiased">
      <body className="flex min-h-full flex-col">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:rounded-lg focus:bg-card focus:px-3 focus:py-2"
        >
          跳到主要内容
        </a>
        <SiteHeader user={user} cartCount={cartCount} />
        <main id="main" className="mx-auto w-full max-w-6xl flex-1 px-4 pt-6 pb-28 md:pb-10">
          {children}
        </main>
        <SiteFooter />
        <BottomNav cartCount={cartCount} />
        <Toaster position="top-center" theme="light" />
      </body>
    </html>
  );
}
