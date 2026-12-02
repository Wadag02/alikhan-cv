import { readFile } from "node:fs/promises";
import path from "node:path";
import { NextResponse } from "next/server";
import { normalizeSource, recordDownload } from "@/lib/analytics";
import { sameOrigin } from "@/lib/auth";
export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export async function POST(request: Request) {
  if (request.headers.get("origin") && !sameOrigin(request))
    return new Response("Forbidden", { status: 403 });
  if (Number(request.headers.get("content-length") || 0) > 2048)
    return new Response("Request too large", { status: 413 });
  let source;
  try {
    const form = await request.formData();
    source = normalizeSource(form.get("source"));
  } catch {
    return new Response("Invalid request", { status: 400 });
  }
  let pdf: Buffer;
  try {
    pdf = await readFile(
      path.join(process.cwd(), "content/documents/alikhan-nauanov-cv.pdf"),
    );
    if (pdf.subarray(0, 5).toString() !== "%PDF-") throw new Error("invalid");
  } catch {
    return new Response(
      "The resume is temporarily unavailable. Please contact bagwadag@gmail.com.",
      { status: 404, headers: { "Cache-Control": "no-store" } },
    );
  }
  const recent = request.headers
    .get("cookie")
    ?.split(";")
    .some((x) => x.trim() === "cv_cooldown=1");
  if (!recent) await recordDownload(source);
  const response = new NextResponse(new Uint8Array(pdf), {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": 'attachment; filename="Alikhan_Nauanov_CV.pdf"',
      "Cache-Control": "private, no-store",
      "Content-Length": String(pdf.length),
      "X-Content-Type-Options": "nosniff",
    },
  });
  response.cookies.set("cv_cooldown", "1", {
    maxAge: 10,
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/api/resume",
  });
  return response;
}
export function GET() {
  return new Response("Use the Download CV button to request this file.", {
    status: 405,
    headers: { Allow: "POST", "Cache-Control": "no-store" },
  });
}
export function HEAD() {
  return new Response(null, {
    status: 405,
    headers: { Allow: "POST", "Cache-Control": "no-store" },
  });
}
