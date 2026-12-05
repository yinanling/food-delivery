import { Minus, Plus, Trash2 } from "lucide-react";
import { setCartQuantityAction } from "@/actions/cart";
import { Button } from "@/components/ui/button";

export function QuantityControl({ dishId, quantity }: { dishId: number; quantity: number }) {
  return (
    <div className="flex items-center gap-1">
      <form action={setCartQuantityAction}>
        <input type="hidden" name="dishId" value={dishId} />
        <input type="hidden" name="quantity" value={quantity - 1} />
        <Button
          type="submit"
          size="icon"
          variant="outline"
          className="size-10 bg-white"
          aria-label={quantity <= 1 ? "从购物车移除" : "减少数量"}
        >
          {quantity <= 1 ? <Trash2 /> : <Minus />}
        </Button>
      </form>
      <span className="w-8 text-center text-sm font-medium tabular-nums">{quantity}</span>
      <form action={setCartQuantityAction}>
        <input type="hidden" name="dishId" value={dishId} />
        <input type="hidden" name="quantity" value={Math.min(99, quantity + 1)} />
        <Button
          type="submit"
          size="icon"
          variant="outline"
          className="size-10 bg-white"
          aria-label="增加数量"
          disabled={quantity >= 99}
        >
          <Plus />
        </Button>
      </form>
    </div>
  );
}
