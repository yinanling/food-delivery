"use client";

import { useRouter } from "next/navigation";
import { useTransition } from "react";
import { toast } from "sonner";
import { addToCart } from "@/actions/cart";
import { Button } from "@/components/ui/button";

export function AddToCartButton({
  dishId,
  returnTo,
  quantity,
}: {
  dishId: number;
  returnTo: string;
  quantity: number;
}) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();

  return (
    <div className="flex items-center gap-2">
      {quantity > 0 ? (
        <span className="text-xs text-muted-foreground">已点 {quantity}</span>
      ) : null}
      <Button
        type="button"
        className="h-10 px-3"
        disabled={pending || quantity >= 99}
        onClick={() => {
          startTransition(async () => {
            const result = await addToCart(dishId, returnTo);
            if (!result.ok) {
              toast.error(result.message);
              return;
            }
            toast.success(`已加入购物车：${result.name}`, {
              action: {
                label: "去看看",
                onClick: () => router.push("/cart"),
              },
            });
            router.refresh();
          });
        }}
      >
        {pending ? "加入中…" : quantity > 0 ? "再加一份" : "加入购物车"}
      </Button>
    </div>
  );
}
