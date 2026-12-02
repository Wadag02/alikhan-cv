import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { getProject, getProjects } from "@/content/projects";
import { Subnav } from "@/components/Subnav";
import { Discovery } from "@/components/Discovery";
export function generateStaticParams() {
  return getProjects().map((p) => ({ slug: p.slug }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const p = getProject((await params).slug);
  return {
    title: p?.title || "Project not found",
    description: p?.description,
    alternates: { canonical: `/projects/${p?.slug || ""}` },
  };
}
export default async function Project({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const p = getProject((await params).slug);
  if (!p) notFound();
  return (
    <main className="subpage" id="main-content">
      <div className="wrap">
        <Subnav />
        <span className="eyebrow">{p.type}</span>
        <h1>{p.title}</h1>
        <p className="subpage-intro">{p.description}</p>
        <div className="tags">
          {p.tags.map((t) => (
            <span key={t}>{t}</span>
          ))}
        </div>
        <div className="detail-grid">
          <div>
            {[
              ["Overview", p.subtitle],
              ["The problem", p.problem],
              ["The solution", p.solution],
              ["My contribution", p.contribution],
              ["Results", p.results],
              ["Scope & limitations", p.limitations],
            ].map(
              ([title, text]) =>
                text && (
                  <section key={title}>
                    <h2>{title}</h2>
                    <p>{text}</p>
                  </section>
                ),
            )}
            {p.metrics && (
              <section>
                <h2>Recorded comparison</h2>
                {p.metrics.map((m) => (
                  <div className="metric-row" key={m.label}>
                    <span>{m.label}</span>
                    <strong>{m.value}%</strong>
                    <div className="metric-bar">
                      <span style={{ width: `${m.value}%` }} />
                    </div>
                  </div>
                ))}
              </section>
            )}
            {p.image && (
              <figure>
                <Image
                  className="detail-image"
                  src={p.image}
                  alt={p.imageAlt || p.title}
                  width={1000}
                  height={500}
                />
                <figcaption className="meta">
                  Figure from the original academic report.
                </figcaption>
              </figure>
            )}
          </div>
          <aside>
            <h2>Project notes</h2>
            <p>{p.type}</p>
            <p className="meta">{p.evidence}</p>
            {p.repository && (
              <a
                className="button secondary"
                href={p.repository}
                target="_blank"
                rel="noreferrer"
              >
                View repository
              </a>
            )}
            <Link className="footer-link" href="/#projects">
              Explore more projects
            </Link>
          </aside>
        </div>
      </div>
      <Discovery name={p.title} />
    </main>
  );
}
