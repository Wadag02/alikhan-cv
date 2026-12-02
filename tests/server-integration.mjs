// Exercises the real production Next.js handlers against a deterministic local
// Upstash REST test double. This is not a live Redis integration test.
import { createServer } from "node:http";
import { spawn } from "node:child_process";
import { randomBytes } from "node:crypto";
import { rename } from "node:fs/promises";
import assert from "node:assert/strict";
const values = new Map(),
  commands = [];
let unavailable = false;
const token = randomBytes(24).toString("hex"),
  password = randomBytes(24).toString("hex");
function execute(command) {
  commands.push(command);
  const [raw, ...args] = command,
    cmd = raw.toUpperCase();
  if (cmd === "EVAL") {
    const [script, count, ...rest] = args,
      keys = rest.slice(0, Number(count));
    assert.ok(script.includes("redis.call('INCR'"));
    if (keys.length === 4) {
      assert.equal(script.includes("if n >= 120 then return 0 end"), true);
      if ((values.get(keys[3]) || 0) >= 120) return 0;
      keys.forEach((k) => values.set(k, (values.get(k) || 0) + 1));
      return 1;
    }
    values.set(keys[0], (values.get(keys[0]) || 0) + 1);
    return values.get(keys[0]);
  }
  if (cmd === "MGET") return args.map((k) => values.get(k) ?? null);
  throw new Error(`Unexpected command ${cmd}`);
}
const mock = createServer(async (req, res) => {
  if (unavailable) {
    res.writeHead(503);
    res.end("Unavailable");
    return;
  }
  assert.equal(req.headers.authorization, `Bearer ${token}`);
  const parts = [];
  for await (const part of req) parts.push(part);
  const data = JSON.parse(Buffer.concat(parts).toString());
  let result;
  if (Array.isArray(data[0]))
    result = data.map((c) => ({ result: execute(c) }));
  else result = { result: execute(data) };
  res.setHeader("content-type", "application/json");
  res.end(JSON.stringify(result));
});
await new Promise((resolve) => mock.listen(3102, "127.0.0.1", resolve));
const server = spawn(
  process.execPath,
  [
    "node_modules/next/dist/bin/next",
    "start",
    "-p",
    "3101",
    "--hostname",
    "127.0.0.1",
  ],
  {
    stdio: ["ignore", "pipe", "pipe"],
    windowsHide: true,
    env: {
      ...process.env,
      VERCEL_ENV: "preview",
      NEXT_PUBLIC_SITE_URL: "http://127.0.0.1:3101",
      UPSTASH_REDIS_REST_URL: "http://127.0.0.1:3102",
      UPSTASH_REDIS_REST_TOKEN: token,
      ADMIN_PASSWORD: password,
      ADMIN_SESSION_SECRET: randomBytes(40).toString("hex"),
    },
  },
);
const base = "http://127.0.0.1:3101";
let moved = false;
const file = "content/documents/alikhan-nauanov-cv.pdf";
let passed = 0;
function pass(label) {
  passed++;
  console.log(`PASS ${label}`);
}
async function download(source = "portfolio_hero", cookie) {
  return fetch(`${base}/api/resume`, {
    method: "POST",
    headers: {
      origin: base,
      "content-type": "application/x-www-form-urlencoded",
      ...(cookie ? { cookie } : {}),
    },
    body: new URLSearchParams({ source }),
  });
}
try {
  for (let i = 0; i < 80; i++) {
    try {
      if ((await fetch(base)).ok) break;
    } catch {}
    await new Promise((r) => setTimeout(r, 200));
    if (i === 79) throw new Error("Test server not ready");
  }
  assert.equal(commands.length, 0);
  pass("passive homepage creates no analytics commands");
  const first = await download();
  assert.equal(first.status, 200);
  assert.equal(
    Buffer.from(await first.arrayBuffer())
      .subarray(0, 5)
      .toString(),
    "%PDF-",
  );
  assert.equal(
    first.headers.get("content-disposition"),
    'attachment; filename="Alikhan_Nauanov_CV.pdf"',
  );
  assert.equal(values.get("portfolio:preview:cv:downloads:total"), 1);
  assert.equal(
    values.get("portfolio:preview:cv:downloads:source:portfolio_hero"),
    1,
  );
  assert.equal(commands.filter((c) => c[0].toUpperCase() === "EVAL").length, 1);
  pass(
    "one request produces one atomic-script call and consistent test counters",
  );
  assert.equal((await download("portfolio_hero", "cv_cooldown=1")).status, 200);
  assert.equal(values.get("portfolio:preview:cv:downloads:total"), 1);
  pass("short cooldown prevents accidental double-count");
  await fetch(`${base}/api/resume`);
  await fetch(`${base}/api/resume`, { method: "HEAD" });
  assert.equal(values.get("portfolio:preview:cv:downloads:total"), 1);
  pass("GET and HEAD never increment");
  await download("not-an-allowed-source");
  assert.equal(values.get("portfolio:preview:cv:downloads:source:other"), 1);
  assert.equal(
    [...values.keys()].some(
      (k) => k.includes("production") || k.includes("not-an-allowed-source"),
    ),
    false,
  );
  pass("sources normalize and preview never touches production keys");
  const count = commands.length;
  await rename(file, `${file}.test-backup`);
  moved = true;
  assert.equal((await download()).status, 404);
  assert.equal(commands.length, count);
  await rename(`${file}.test-backup`, file);
  moved = false;
  pass("missing PDF does not increment");
  unavailable = true;
  assert.equal((await download()).status, 200);
  unavailable = false;
  pass("Redis failure still returns the PDF");
  assert.equal((await fetch(`${base}/api/admin/analytics`)).status, 401);
  assert.equal(
    (
      await fetch(`${base}/api/admin/login`, {
        method: "POST",
        headers: {
          origin: "https://evil.example",
          "content-type": "application/x-www-form-urlencoded",
        },
        body: new URLSearchParams({ password }),
      })
    ).status,
    403,
  );
  pass("unauthorized analytics and cross-origin login rejected");
  const login = await fetch(`${base}/api/admin/login`, {
    method: "POST",
    redirect: "manual",
    headers: {
      origin: base,
      "content-type": "application/x-www-form-urlencoded",
    },
    body: new URLSearchParams({ password }),
  });
  assert.equal(login.status, 303);
  const session = login.headers.get("set-cookie");
  assert.ok(
    session.includes("HttpOnly") &&
      session.includes("Secure") &&
      session.includes("SameSite=strict"),
  );
  const cookie = session.split(";")[0];
  const stats = await fetch(`${base}/api/admin/analytics`, {
    headers: { cookie },
  });
  assert.equal(stats.status, 200);
  assert.equal((await stats.json()).total, 2);
  pass(
    "owner login signs a secure session and protected dashboard returns real test aggregates",
  );
  assert.equal(
    (
      await fetch(`${base}/api/admin/analytics`, {
        headers: { cookie: cookie + "tampered" },
      })
    ).status,
    401,
  );
  pass("tampered session is rejected");
  const logout = await fetch(`${base}/api/admin/logout`, {
    method: "POST",
    redirect: "manual",
    headers: { origin: base, cookie },
  });
  assert.equal(logout.status, 303);
  assert.ok(logout.headers.get("set-cookie").includes("Max-Age=0"));
  pass("logout clears the session");
  values.set("portfolio:preview:auth:attempts", 10);
  const blocked = await fetch(`${base}/api/admin/login`, {
    method: "POST",
    headers: {
      origin: base,
      "content-type": "application/x-www-form-urlencoded",
    },
    body: new URLSearchParams({ password: "wrong" }),
  });
  assert.equal(blocked.status, 429);
  pass("persistent login attempt limiter rejects excess attempts");
  console.log(
    `${passed} integration scenarios passed (local REST double, not live Upstash).`,
  );
} finally {
  if (moved) await rename(`${file}.test-backup`, file);
  server.kill();
  await new Promise((resolve) => mock.close(resolve));
}
