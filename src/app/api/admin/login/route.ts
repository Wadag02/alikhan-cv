import { NextResponse } from "next/server";
import {
  allowLogin,
  configured,
  cookieOptions,
  equal,
  makeSession,
  sameOrigin,
  sessionCookie,
} from "@/lib/auth";
export async function POST(request: Request) {
  if (!sameOrigin(request)) return new Response("Forbidden", { status: 403 });
  if (!configured())
    return new Response("Owner access is not configured.", { status: 503 });
  if (Number(request.headers.get("content-length") || 0) > 4096)
    return new Response("Request too large", { status: 413 });
  if (!(await allowLogin()))
    return new Response("Login temporarily unavailable. Try again later.", {
      status: 429,
      headers: { "Retry-After": "900" },
    });
  let password: FormDataEntryValue | null;
  try {
    password = (await request.formData()).get("password");
  } catch {
    return new Response("Invalid form", { status: 400 });
  }
  if (
    typeof password !== "string" ||
    !equal(password, process.env.ADMIN_PASSWORD!)
  )
    return NextResponse.redirect(
      new URL("/admin/login?error=1", request.url),
      303,
    );
  const response = NextResponse.redirect(
    new URL("/admin/analytics", request.url),
    303,
  );
  response.cookies.set(sessionCookie, makeSession(), {
    ...cookieOptions,
    maxAge: 8 * 60 * 60,
  });
  return response;
}
