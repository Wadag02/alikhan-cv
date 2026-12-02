import { authenticated } from "@/lib/auth";
import { readAnalytics } from "@/lib/analytics";
export async function GET() {
  if (!(await authenticated()))
    return Response.json(
      { error: "Unauthorized" },
      { status: 401, headers: { "Cache-Control": "no-store" } },
    );
  const stats = await readAnalytics();
  return Response.json(stats || { error: "Analytics unavailable" }, {
    status: stats ? 200 : 503,
    headers: { "Cache-Control": "no-store" },
  });
}
