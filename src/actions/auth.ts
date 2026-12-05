"use server";

import { redirect } from "next/navigation";
import { clearSessionCookie, getCurrentUser, setSessionCookie } from "@/lib/auth";
import { createSession, createUser, findUserByUsername } from "@/lib/db";
import { safeNextPath } from "@/lib/format";
import { verifyPassword } from "@/lib/password";
import { validateLogin, validateRegister, type FieldErrors } from "@/lib/validators";

export type AuthState = {
  formError?: string;
  fieldErrors?: FieldErrors;
};

export async function registerAction(_prev: AuthState, formData: FormData): Promise<AuthState> {
  const nextPath = safeNextPath(String(formData.get("next") ?? ""));
  const parsed = validateRegister({
    username: String(formData.get("username") ?? ""),
    nickname: String(formData.get("nickname") ?? ""),
    phone: String(formData.get("phone") ?? ""),
    password: String(formData.get("password") ?? ""),
    confirmPassword: String(formData.get("confirmPassword") ?? ""),
  });
  if (!parsed.ok) return { fieldErrors: parsed.fieldErrors };

  if (findUserByUsername(parsed.data.username)) {
    return { fieldErrors: { username: "这个用户名已经被注册了" } };
  }

  const user = createUser(parsed.data);
  const token = createSession(user.id);
  await setSessionCookie(token);
  redirect(nextPath);
}

export async function loginAction(_prev: AuthState, formData: FormData): Promise<AuthState> {
  const nextPath = safeNextPath(String(formData.get("next") ?? ""));
  const parsed = validateLogin({
    username: String(formData.get("username") ?? ""),
    password: String(formData.get("password") ?? ""),
  });
  if (!parsed.ok) return { fieldErrors: parsed.fieldErrors };

  const user = findUserByUsername(parsed.data.username);
  if (!user || !verifyPassword(parsed.data.password, user.passwordHash)) {
    return { formError: "用户名或密码不正确" };
  }

  const token = createSession(user.id);
  await setSessionCookie(token);
  redirect(nextPath);
}

export async function logoutAction() {
  await getCurrentUser();
  await clearSessionCookie();
  redirect("/");
}
