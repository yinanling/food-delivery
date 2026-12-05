import Link from "next/link";
import { redirect } from "next/navigation";
import { LoginForm } from "@/components/auth-forms";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { getCurrentUser } from "@/lib/auth";
import { safeNextPath } from "@/lib/format";

export const metadata = { title: "登录" };

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string }>;
}) {
  const { next } = await searchParams;
  const nextPath = safeNextPath(next);
  const user = await getCurrentUser();
  if (user) redirect(nextPath);

  return (
    <div className="mx-auto max-w-md">
      <Card className="bg-card/95">
        <CardHeader>
          <CardTitle className="text-2xl">登录味来</CardTitle>
          <CardDescription>
            请先注册自己的账号。登录后购物车和订单会留在这个账号里，刷新也不会掉。
          </CardDescription>
        </CardHeader>
        <CardContent>
          <LoginForm nextPath={nextPath} />
          <p className="mt-4 text-sm text-muted-foreground">
            还没有账号？
            <Link href={`/register?next=${encodeURIComponent(nextPath)}`} className="ml-1 text-primary hover:underline">
              去注册
            </Link>
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
