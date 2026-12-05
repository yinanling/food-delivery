"use client";

import { useEffect } from "react";
import { Button } from "@/components/ui/button";

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="rounded-3xl border border-dashed border-border bg-card px-6 py-14 text-center">
      <div className="text-4xl" aria-hidden>
        ⚠️
      </div>
      <h1 className="mt-3 text-lg font-semibold">页面暂时打不开</h1>
      <p className="mx-auto mt-2 max-w-md text-sm text-muted-foreground">
        可以重试一次。如果是刚改过数据库结构，删掉 data/weilai.db 再启动。
      </p>
      <Button type="button" className="mt-5 h-10 px-4" onClick={() => reset()}>
        重试
      </Button>
    </div>
  );
}
