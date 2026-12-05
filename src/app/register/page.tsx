import Link from "next/link";
import { redirect } from "next/navigation";
import { RegisterForm } from "@/components/auth-forms";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { getCurrentUser } from "@/lib/auth";
import { safeNextPath } from "@/lib/format";

export const metadata = { title: "注册" };

export default async function RegisterPage({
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
          <CardTitle className="text-2xl">注册</CardTitle>
          <CardDescription>密码会做哈希后再存进本地数据库，不会明文保存。</CardDescription>
        </CardHeader>
        <CardContent>
          <RegisterForm nextPath={nextPath} />
          <p className="mt-4 text-sm text-muted-foreground">
            已有账号？
            <Link href={`/login?next=${encodeURIComponent(nextPath)}`} className="ml-1 text-primary hover:underline">
              去登录
            </Link>
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
