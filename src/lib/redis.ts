import "server-only";
import { Redis } from "@upstash/redis";
export function redis() {
  const url = process.env.UPSTASH_REDIS_REST_URL,
    token = process.env.UPSTASH_REDIS_REST_TOKEN;
  return url && token
    ? new Redis({
        url,
        token,
        retry: { retries: 0 },
        signal: () => AbortSignal.timeout(1500),
      })
    : null;
}
export function environment() {
  return ["production", "preview"].includes(process.env.VERCEL_ENV || "")
    ? process.env.VERCEL_ENV!
    : "development";
}
export function prefix() {
  return `portfolio:${environment()}:cv:downloads`;
}
