"use server";

import { compare } from "bcryptjs";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

import {
  expectedUsername,
  getPasswordHash,
  SESSION_COOKIE,
  sessionCookieOptions,
  signSession,
  verifySession,
} from "@/lib/auth";

export interface LoginResult {
  ok: boolean;
  message: string;
}

// Single-user login. Passwords never touch the codebase: only the bcrypt
// hash travels in APP_PASSWORD_HASH. Failures share one generic message so
// valid usernames can't be probed.
export async function loginAction(
  _prevState: LoginResult,
  formData: FormData,
): Promise<LoginResult> {
  const username = String(formData.get("username") ?? "").trim();
  const password = String(formData.get("password") ?? "");
  const genericFailure = { ok: false, message: "Usuario o contraseña incorrectos." };

  let passwordMatches = false;
  try {
    passwordMatches =
      username === expectedUsername() &&
      (await compare(password, getPasswordHash()));
  } catch {
    return genericFailure;
  }
  if (!passwordMatches) {
    return genericFailure;
  }

  const store = await cookies();
  store.set(SESSION_COOKIE, await signSession(username), sessionCookieOptions());
  redirect("/");
}

export async function logoutAction(): Promise<void> {
  const store = await cookies();
  store.delete(SESSION_COOKIE);
  redirect("/login");
}

export async function currentUsername(): Promise<string | null> {
  const store = await cookies();
  return verifySession(store.get(SESSION_COOKIE)?.value);
}
