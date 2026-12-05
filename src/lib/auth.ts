import { cookies } from "next/headers";
import { COOKIE_NAME, SESSION_MAX_AGE_SECONDS } from "@/lib/constants";
import { deleteSession, getUserBySession } from "@/lib/db";
import type { UserPublic } from "@/lib/types";

export async function getCurrentUser(): Promise<UserPublic | null> {
  const jar = await cookies();
  const token = jar.get(COOKIE_NAME)?.value;
  if (!token) return null;
  return getUserBySession(token);
}

export async function setSessionCookie(token: string) {
  const jar = await cookies();
  jar.set(COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: false,
    path: "/",
    maxAge: SESSION_MAX_AGE_SECONDS,
  });
}

export async function clearSessionCookie() {
  const jar = await cookies();
  const token = jar.get(COOKIE_NAME)?.value;
  if (token) deleteSession(token);
  jar.delete(COOKIE_NAME);
}
