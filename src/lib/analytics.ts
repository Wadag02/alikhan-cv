import "server-only";
import { redis, prefix, environment } from "./redis";
export const sources = [
  "portfolio_hero",
  "portfolio_final",
  "portfolio_projects",
  "skywhisper_monolotus",
  "direct",
  "other",
] as const;
export type Source = (typeof sources)[number];
export function normalizeSource(value: unknown): Source {
  return sources.includes(value as Source) ? (value as Source) : "other";
}
export function localDay(date = new Date()) {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Almaty",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(date);
}
export function dates(count: number) {
  const today = localDay();
  return Array.from({ length: count }, (_, i) => {
    const d = new Date(`${today}T12:00:00Z`);
    d.setUTCDate(d.getUTCDate() - (count - 1 - i));
    return d.toISOString().slice(0, 10);
  });
}
// All related increments happen together. The minute key limits aggregate abuse without storing visitor identities.
export const incrementScript = `local n = tonumber(redis.call('GET', KEYS[4]) or '0')
if n >= 120 then return 0 end
redis.call('INCR', KEYS[4])
redis.call('EXPIRE', KEYS[4], 120)
redis.call('INCR', KEYS[1])
redis.call('INCR', KEYS[2])
redis.call('INCR', KEYS[3])
return 1`;
export async function recordDownload(source: Source) {
  const r = redis();
  if (!r) return false;
  const p = prefix();
  try {
    return (
      (await r.eval(
        incrementScript,
        [
          `${p}:total`,
          `${p}:daily:${localDay()}`,
          `${p}:source:${source}`,
          `${p}:rate:${Math.floor(Date.now() / 60000)}`,
        ],
        [],
      )) === 1
    );
  } catch {
    console.warn("Resume analytics temporarily unavailable");
    return false;
  }
}
export async function readAnalytics() {
  const r = redis();
  if (!r) return null;
  const days = dates(30),
    p = prefix();
  try {
    const keys = [
      `${p}:total`,
      ...days.map((d) => `${p}:daily:${d}`),
      ...sources.map((s) => `${p}:source:${s}`),
    ];
    const values = await r.mget<(number | null)[]>(...keys);
    const daily = days.map((day, i) => ({
      day,
      count: Number(values[i + 1] || 0),
    }));
    return {
      environment: environment(),
      total: Number(values[0] || 0),
      today: daily.at(-1)!.count,
      last7: daily.slice(-7).reduce((a, d) => a + d.count, 0),
      last30: daily.reduce((a, d) => a + d.count, 0),
      daily,
      sources: sources.map((source, i) => ({
        source,
        count: Number(values[31 + i] || 0),
      })),
    };
  } catch {
    console.warn("Analytics read temporarily unavailable");
    return null;
  }
}
