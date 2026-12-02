import Link from "next/link";
import { redirect } from "next/navigation";
import { authenticated } from "@/lib/auth";
import { readAnalytics } from "@/lib/analytics";
export default async function Analytics({
  searchParams,
}: {
  searchParams: Promise<{ days?: string }>;
}) {
  if (!(await authenticated())) redirect("/admin/login");
  const data = await readAnalytics(),
    range = (await searchParams).days === "7" ? 7 : 30;
  const daily = data?.daily.slice(-range) || [];
  const max = Math.max(1, ...daily.map((d) => d.count));
  return (
    <main className="admin-page" id="main-content">
      <div className="wrap">
        <div className="admin-top">
          <div>
            <h1>Resume download requests</h1>
            <p>
              Anonymous aggregates · Asia/Almaty daily boundaries
              {data && ` · ${data.environment}`}
            </p>
          </div>
          <form action="/api/admin/logout" method="post">
            <button className="button secondary">Log out</button>
          </form>
        </div>
        {!data ? (
          <div className="empty-state">
            <h2>Analytics unavailable</h2>
            <p>
              Redis is not configured or could not be reached. The resume
              remains downloadable. No placeholder counts are shown.
            </p>
          </div>
        ) : (
          <>
            <div className="admin-stats">
              {[
                ["Total", data.total],
                ["Today", data.today],
                ["Last 7 days", data.last7],
                ["Last 30 days", data.last30],
              ].map(([label, value]) => (
                <article key={label}>
                  <span>{label}</span>
                  <strong>{value}</strong>
                </article>
              ))}
            </div>
            <form className="range-form">
              <label htmlFor="days">Daily chart range</label>
              <select id="days" name="days" defaultValue={range}>
                <option value="7">Last 7 days</option>
                <option value="30">Last 30 days</option>
              </select>
              <button className="button secondary">Apply</button>
            </form>
            <div className="chart" aria-hidden="true">
              {daily.map((d) => (
                <div
                  key={d.day}
                  style={{ height: `${(d.count / max) * 100}%` }}
                  title={`${d.day}: ${d.count}`}
                />
              ))}
            </div>
            <details>
              <summary>Accessible daily data table</summary>
              <table>
                <caption>Tracked download requests by date</caption>
                <thead>
                  <tr>
                    <th scope="col">Date</th>
                    <th scope="col">Requests</th>
                  </tr>
                </thead>
                <tbody>
                  {daily.map((d) => (
                    <tr key={d.day}>
                      <td>{d.day}</td>
                      <td>{d.count}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </details>
            <h2 style={{ marginTop: 45 }}>Download sources</h2>
            <table>
              <thead>
                <tr>
                  <th scope="col">Source</th>
                  <th scope="col">Requests</th>
                </tr>
              </thead>
              <tbody>
                {data.sources.map((s) => (
                  <tr key={s.source}>
                    <td>{s.source}</td>
                    <td>{s.count}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="notice">
              These are tracked PDF request responses, not unique people or
              proof that a browser saved the file. A short cooldown and
              aggregate rate cap reduce accidental repeats and abuse. Analytics
              failures may result in untracked downloads.
            </p>
          </>
        )}
        <Link className="footer-link" href="/">
          Back to portfolio
        </Link>
      </div>
    </main>
  );
}
