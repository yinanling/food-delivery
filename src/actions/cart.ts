"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import {
  addToCart as addToCartRow,
  getDish,
  removeRestaurantFromCart,
  setCartQuantity,
} from "@/lib/db";
import { safeNextPath } from "@/lib/format";
import { parseId } from "@/lib/validators";

export type AddResult = { ok: true; name: string } | { ok: false; message: string };

function refreshCart() {
  revalidatePath("/", "layout");
}

export async function addToCart(dishId: number, returnTo: string): Promise<AddResult> {
  const user = await getCurrentUser();
  const nextPath = safeNextPath(returnTo);
  if (!user) {
    redirect(`/login?next=${encodeURIComponent(nextPath)}`);
  }
  if (!Number.isInteger(dishId) || dishId <= 0) {
    return { ok: false, message: "菜品编号不正确" };
  }
  const dish = getDish(dishId);
  if (!dish) return { ok: false, message: "这道菜不存在或已下架" };
  const result = addToCartRow(user.id, dishId);
  if (!result.ok) return result;
  refreshCart();
  return { ok: true, name: dish.name };
}

export async function setCartQuantityAction(formData: FormData) {
  const user = await getCurrentUser();
  if (!user) redirect("/login?next=/cart");
  const dishId = parseId(formData.get("dishId"));
  const quantity = Number(formData.get("quantity"));
  if (!dishId || !Number.isInteger(quantity) || quantity < 0 || quantity > 99) return;
  setCartQuantity(user.id, dishId, quantity);
  refreshCart();
}

export async function removeRestaurantAction(formData: FormData) {
  const user = await getCurrentUser();
  if (!user) redirect("/login?next=/cart");
  const restaurantId = parseId(formData.get("restaurantId"));
  if (!restaurantId) return;
  removeRestaurantFromCart(user.id, restaurantId);
  refreshCart();
}
