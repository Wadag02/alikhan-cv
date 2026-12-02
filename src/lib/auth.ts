import "server-only";
import { createHmac, timingSafeEqual, randomBytes } from "node:crypto";
import { cookies } from "next/headers";
import { redis, environment } from "./redis";
export const sessionCookie = "my_world_owner";
export const cookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "strict" as const,
  path: "/",
};
export function configured() {
  return (
    (process.env.ADMIN_PASSWORD?.length || 0) >= 16 &&
    (process.env.ADMIN_SESSION_SECRET?.length || 0) >= 32
  );
}
function signature(value: string) {
  return createHmac("sha256", process.env.ADMIN_SESSION_SECRET || "")
    .update(value)
    .digest("base64url");
}
export function equal(a: string, b: string) {
  const x = Buffer.from(a),
    y = Buffer.from(b);
  return x.length === y.length && timingSafeEqual(x, y);
}
export function makeSession() {
  const payload = Buffer.from(
    JSON.stringify({
      exp: Date.now() + 8 * 60 * 60 * 1000,
      nonce: randomBytes(16).toString("hex"),
    }),
  ).toString("base64url");
  return `${payload}.${signature(payload)}`;
}
export function validSession(value: string | undefined) {
  if (!configured() || !value || value.length > 1024) return false;
  const [payload, sig, ...extra] = value.split(".");
  if (!payload || !sig || extra.length || !equal(signature(payload), sig))
    return false;
  try {
    const obj = JSON.parse(Buffer.from(payload, "base64url").toString());
    return (
      typeof obj.exp === "number" &&
      obj.exp > Date.now() &&
      obj.exp <= Date.now() + 8 * 60 * 60 * 1000
    );
  } catch {
    return false;
  }
}
export async function authenticated() {
  return validSession((await cookies()).get(sessionCookie)?.value);
}
export function sameOrigin(request: Request) {
  const origin = request.headers.get("origin");
  if (!origin) return false;
  try {
    const supplied = new URL(origin),
      url = new URL(request.url);
    const host = request.headers.get("host");
    return (
      origin === url.origin ||
      (supplied.host === host &&
        ["http:", "https:"].includes(supplied.protocol)) ||
      (!!process.env.NEXT_PUBLIC_SITE_URL &&
        origin === new URL(process.env.NEXT_PUBLIC_SITE_URL).origin)
    );
  } catch {
    return false;
  }
}
const localAttempts = { count: 0, until: 0 };
export async function allowLogin() {
  const r = redis();
  if (r) {
    try {
      return (
        Number(
          await r.eval(
            `local n=redis.call('INCR',KEYS[1]); if n==1 then redis.call('EXPIRE',KEYS[1],900) end; return n`,
            [`portfolio:${environment()}:auth:attempts`],
            [],
          ),
        ) <= 10
      );
    } catch {
      return false;
    }
  }
  if (process.env.NODE_ENV === "production") return false;
  if (localAttempts.until < Date.now()) {
    localAttempts.count = 0;
    localAttempts.until = Date.now() + 900000;
  }
  return ++localAttempts.count <= 10;
}
