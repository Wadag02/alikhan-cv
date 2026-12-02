import Link from "next/link";
import { redirect } from "next/navigation";
import { authenticated, configured } from "@/lib/auth";
export default async function Login({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  if (await authenticated()) redirect("/admin/analytics");
  const ready = configured(),
    error = (await searchParams).error;
  return (
    <main className="admin-page" id="main-content">
      <div className="wrap">
        <Link href="/">Back to portfolio</Link>
        <div className="login-card">
          <h1>Owner access</h1>
          <p>Sign in to view aggregate resume download requests.</p>
          {!ready ? (
            <p className="notice">
              Owner access is not configured. Set a strong ADMIN_PASSWORD and
              ADMIN_SESSION_SECRET on the server. Production login also requires
              Redis for rate limiting.
            </p>
          ) : (
            <form action="/api/admin/login" method="post">
              <label htmlFor="password">Password</label>
              <input
                id="password"
                name="password"
                type="password"
                autoComplete="current-password"
                required
                maxLength={256}
              />
              {error && (
                <p role="alert" className="notice">
                  The password was not accepted.
                </p>
              )}
              <button className="button primary">Sign in</button>
            </form>
          )}
        </div>
      </div>
    </main>
  );
}
