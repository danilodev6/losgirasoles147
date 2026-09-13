import * as jose from "jose";

// Edge-safe session helpers (no Node APIs): safe to import from middleware.
// Password checking lives in auth-actions.ts (Node runtime, bcryptjs).

export const SESSION_COOKIE = "app-session";
const SESSION_MAX_AGE_SECONDS = 60 * 60 * 24 * 30;

function getSessionSecret(): Uint8Array {
  const secret = process.env.SESSION_SECRET;
  if (secret === undefined || secret === "") {
    throw new Error(
      "Missing SESSION_SECRET. Generate one with `openssl rand -base64 32`.",
    );
  }
  return new TextEncoder().encode(secret);
}

function getAppUser(): string {
  const user = process.env.APP_USER;
  if (user === undefined || user === "") {
    throw new Error("Missing APP_USER.");
  }
  return user;
}

export function getPasswordHash(): string {
  const hash = process.env.APP_PASSWORD_HASH;
  if (hash === undefined || hash === "") {
    throw new Error("Missing APP_PASSWORD_HASH.");
  }
  return hash;
}

export function expectedUsername(): string {
  return getAppUser();
}

export async function signSession(username: string): Promise<string> {
  return new jose.SignJWT({ sub: username })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime(`${SESSION_MAX_AGE_SECONDS}s`)
    .sign(getSessionSecret());
}

export async function verifySession(
  token: string | undefined,
): Promise<string | null> {
  if (token === undefined || token === "") {
    return null;
  }
  try {
    const { payload } = await jose.jwtVerify(token, getSessionSecret());
    if (typeof payload.sub !== "string" || payload.sub !== getAppUser()) {
      return null;
    }
    return payload.sub;
  } catch {
    return null;
  }
}

export function sessionCookieOptions(): {
  httpOnly: boolean;
  sameSite: "lax";
  secure: boolean;
  path: string;
  maxAge: number;
} {
  return {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: SESSION_MAX_AGE_SECONDS,
  };
}
