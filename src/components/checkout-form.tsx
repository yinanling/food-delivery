"use client";

import { useActionState } from "react";
import { placeOrderAction, type CheckoutState } from "@/actions/order";
import { SubmitButton } from "@/components/submit-button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

const initial: CheckoutState = {};

function ErrorText({ message }: { message?: string }) {
  if (!message) return null;
  return <p className="text-xs text-destructive">{message}</p>;
}

export function CheckoutForm({
  contactName,
  phone,
  blocked,
}: {
  contactName: string;
  phone: string;
  blocked: boolean;
}) {
  const [state, action] = useActionState(placeOrderAction, initial);

  return (
    <form action={action} className="space-y-4">
      {state.formError ? (
        <p className="rounded-lg bg-destructive/10 px-3 py-2 text-sm text-destructive">{state.formError}</p>
      ) : null}
      <div className="space-y-1.5">
        <Label htmlFor="contactName">收货人</Label>
        <Input
          id="contactName"
          name="contactName"
          defaultValue={contactName}
          autoComplete="name"
          required
          maxLength={20}
          aria-invalid={Boolean(state.fieldErrors?.contactName)}
          className="h-11 bg-white"
        />
        <ErrorText message={state.fieldErrors?.contactName} />
      </div>
      <div className="space-y-1.5">
        <Label htmlFor="phone">手机号</Label>
        <Input
          id="phone"
          name="phone"
          defaultValue={phone}
          inputMode="numeric"
          autoComplete="tel"
          required
          maxLength={11}
          aria-invalid={Boolean(state.fieldErrors?.phone)}
          className="h-11 bg-white"
          placeholder="11 位手机号"
        />
        <ErrorText message={state.fieldErrors?.phone} />
      </div>
      <div className="space-y-1.5">
        <Label htmlFor="address">送到哪里</Label>
        <Input
          id="address"
          name="address"
          autoComplete="street-address"
          required
          maxLength={80}
          aria-invalid={Boolean(state.fieldErrors?.address)}
          className="h-11 bg-white"
          placeholder="例如：临江大学 3 号宿舍楼 512"
        />
        <ErrorText message={state.fieldErrors?.address} />
      </div>
      <div className="space-y-1.5">
        <Label htmlFor="note">备注（选填）</Label>
        <Textarea
          id="note"
          name="note"
          maxLength={100}
          aria-invalid={Boolean(state.fieldErrors?.note)}
          className="min-h-20 bg-white"
          placeholder="少辣、放门口、不要葱"
        />
        <ErrorText message={state.fieldErrors?.note} />
      </div>
      <SubmitButton pendingLabel="正在提交…" disabled={blocked}>
        确认下单（模拟支付）
      </SubmitButton>
      <p className="text-xs text-muted-foreground">
        不会跳转到真实支付。提交后订单状态直接变为「商家已接单」。
      </p>
    </form>
  );
}
