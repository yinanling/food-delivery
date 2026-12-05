"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import { CheckoutError, placeOrders } from "@/lib/db";
import { validateCheckout, type FieldErrors } from "@/lib/validators";

export type CheckoutState = {
  formError?: string;
  fieldErrors?: FieldErrors;
};

export async function placeOrderAction(
  _prev: CheckoutState,
  formData: FormData,
): Promise<CheckoutState> {
  const user = await getCurrentUser();
  if (!user) redirect("/login?next=/checkout");

  const parsed = validateCheckout({
    contactName: String(formData.get("contactName") ?? ""),
    phone: String(formData.get("phone") ?? ""),
    address: String(formData.get("address") ?? ""),
    note: String(formData.get("note") ?? ""),
  });
  if (!parsed.ok) return { fieldErrors: parsed.fieldErrors };

  let ids: number[];
  try {
    ids = placeOrders(user.id, parsed.data);
  } catch (error) {
    if (error instanceof CheckoutError) return { formError: error.message };
    throw error;
  }

  revalidatePath("/", "layout");
  redirect(`/orders/placed?ids=${ids.join(",")}`);
}
