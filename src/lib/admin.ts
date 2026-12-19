// Minimal admin login for review moderation.
//
// Set ADMIN_PASSWORD in the environment (Vercel → Settings → Environment Variables, or .env.local)
// to switch it on. Without it, /admin/reviews is disabled and reviews publish straight away.
// The login cookie holds an HMAC of the password, so changing the password logs everyone out.

import { createHash, createHmac, timingSafeEqual } from "crypto";
import { cookies } from "next/headers";

const COOKIE = "kh_admin";
const password = () => process.env.ADMIN_PASSWORD ?? "";

export const adminEnabled = () => password().length > 0;

const token = () => createHmac("sha256", password()).update("kandy-hikers-admin-v1").digest("hex");

/** Constant-time string comparison (hash first so lengths always match). */
function same(a: string, b: string) {
  const ha = createHash("sha256").update(a).digest();
  const hb = createHash("sha256").update(b).digest();
  return timingSafeEqual(ha, hb);
}

export async function isAdmin() {
  if (!adminEnabled()) return false;
  const value = (await cookies()).get(COOKIE)?.value;
  return !!value && same(value, token());
}

/** Checks the password and sets the login cookie. Call only from a Server Action. */
export async function logIn(attempt: string) {
  if (!adminEnabled() || !same(attempt, password())) return false;
  (await cookies()).set(COOKIE, token(), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/admin",
    maxAge: 60 * 60 * 24 * 7, // a week
  });
  return true;
}

export async function logOut() {
  (await cookies()).delete({ name: COOKIE, path: "/admin" });
}
