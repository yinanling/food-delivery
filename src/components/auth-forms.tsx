"use client";

import { useActionState } from "react";
import { loginAction, registerAction, type AuthState } from "@/actions/auth";
import { SubmitButton } from "@/components/submit-button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const initial: AuthState = {};

function ErrorText({ message }: { message?: string }) {
  if (!message) return null;
  return <p className="text-xs text-destructive">{message}</p>;
}

export function LoginForm({ nextPath }: { nextPath: string }) {
  const [state, action] = useActionState(loginAction, initial);
  return (
    <form action={action} className="space-y-4">
      <input type="hidden" name="next" value={nextPath} />
      {state.formError ? (
        <p className="rounded-lg bg-destructive/10 px-3 py-2 text-sm text-destructive">{state.formError}</p>
      ) : null}
      <div className="space-y-1.5">
        <Label htmlFor="username">用户名</Label>
        <Input
          id="username"
          name="username"
          autoComplete="username"
          required
          aria-invalid={Boolean(state.fieldErrors?.username)}
          className="h-11 bg-white"
        />
        <ErrorText message={state.fieldErrors?.username} />
      </div>
      <div className="space-y-1.5">
        <Label htmlFor="password">密码</Label>
        <Input
          id="password"
          name="password"
          type="password"
          autoComplete="current-password"
          required
          aria-invalid={Boolean(state.fieldErrors?.password)}
          className="h-11 bg-white"
        />
        <ErrorText message={state.fieldErrors?.password} />
      </div>
      <SubmitButton pendingLabel="正在登录…">登录</SubmitButton>
    </form>
  );
}

export function RegisterForm({ nextPath }: { nextPath: string }) {
  const [state, action] = useActionState(registerAction, initial);
  return (
    <form action={action} className="space-y-4">
      <input type="hidden" name="next" value={nextPath} />
      {state.formError ? (
        <p className="rounded-lg bg-destructive/10 px-3 py-2 text-sm text-destructive">{state.formError}</p>
      ) : null}
      <div className="space-y-1.5">
        <Label htmlFor="username">用户名</Label>
        <Input
          id="username"
          name="username"
          autoComplete="username"
          required
          minLength={3}
          maxLength={20}
          aria-invalid={Boolean(state.fieldErrors?.username)}
          className="h-11 bg-white"
          placeholder="字母、数字或中文"
        />
        <ErrorText message={state.fieldErrors?.username} />
      </div>
      <div className="space-y-1.5">
        <Label htmlFor="nickname">昵称</Label>
        <Input
          id="nickname"
          name="nickname"
          required
          maxLength={20}
          aria-invalid={Boolean(state.fieldErrors?.nickname)}
          className="h-11 bg-white"
          placeholder="同学怎么称呼你"
        />
        <ErrorText message={state.fieldErrors?.nickname} />
      </div>
      <div className="space-y-1.5">
        <Label htmlFor="phone">手机号（选填）</Label>
        <Input
          id="phone"
          name="phone"
          inputMode="numeric"
          autoComplete="tel"
          maxLength={11}
          aria-invalid={Boolean(state.fieldErrors?.phone)}
          className="h-11 bg-white"
          placeholder="下单时还要再填一次"
        />
        <ErrorText message={state.fieldErrors?.phone} />
      </div>
      <div className="space-y-1.5">
        <Label htmlFor="password">密码</Label>
        <Input
          id="password"
          name="password"
          type="password"
          autoComplete="new-password"
          required
          minLength={6}
          maxLength={64}
          aria-invalid={Boolean(state.fieldErrors?.password)}
          className="h-11 bg-white"
        />
        <ErrorText message={state.fieldErrors?.password} />
      </div>
      <div className="space-y-1.5">
        <Label htmlFor="confirmPassword">确认密码</Label>
        <Input
          id="confirmPassword"
          name="confirmPassword"
          type="password"
          autoComplete="new-password"
          required
          aria-invalid={Boolean(state.fieldErrors?.confirmPassword)}
          className="h-11 bg-white"
        />
        <ErrorText message={state.fieldErrors?.confirmPassword} />
      </div>
      <SubmitButton pendingLabel="正在注册…">注册并登录</SubmitButton>
    </form>
  );
}
