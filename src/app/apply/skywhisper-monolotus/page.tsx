import Link from "next/link";
import { Subnav } from "@/components/Subnav";
import { ResumeDownload } from "@/components/ResumeDownload";
import { profile } from "@/content/profile";
import { application as a } from "@/content/applications";
export const metadata = {
  title: "AI Developer Internship Application",
  robots: { index: false, follow: false },
};
export default function Application() {
  return (
    <main className="subpage" id="main-content">
      <div className="wrap">
        <Subnav source="skywhisper_monolotus" />
        <article className="application">
          <span className="eyebrow">{a.employer}</span>
          <h1>AI Developer Internship Application</h1>
          <p className="lead">Alikhan Nauanov · Astana IT University</p>
          <p>{a.intro}</p>
          <div className="actions">
            <ResumeDownload source="skywhisper_monolotus" />
            <Link className="button secondary" href="/">
              View full portfolio
            </Link>
          </div>
          <section>
            <h2>Why this opportunity</h2>
            <p>{a.motivation}</p>
          </section>
          <section>
            <h2>What I can bring</h2>
            <ul className="application-list">
              {a.bring.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
            <p>
              My academic and practical experience spans backend development,
              machine learning, computer vision, cloud coursework and software
              engineering. Autumn 2026 included more than ten hackathons,
              according to my personal participation record.
            </p>
          </section>
          <section>
            <h2>Selected evidence</h2>
            <div className="evidence">
              <Link href="/projects/eva">EVA · AI hackathon team</Link>
              <Link href="/projects/clothes-store">
                Clothes Store · Go backend
              </Link>
              <Link href="/projects/household-classification">
                Computer Vision experiment
              </Link>
              <Link href="/#achievements">IEEE Hackathon · 1st place</Link>
              <a href={profile.github}>GitHub profile</a>
            </div>
          </section>
          <section>
            <h2>What I want to learn</h2>
            <ul className="application-list">
              {a.learn.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
            <p className="meta">
              Learning goals, not claims of existing professional expertise.
            </p>
          </section>
          <section>
            <h2>About this portfolio</h2>
            <p>
              This website is my response to the internship’s practical
              application task. It combines a personal portfolio with a
              Minecraft-inspired narrative, built with Next.js, TypeScript,
              Tailwind CSS, Motion and Codex-assisted development.
            </p>
            <p>
              Open to remote, flexible internship opportunities alongside
              university studies.
            </p>
          </section>
          <div className="actions">
            <ResumeDownload source="skywhisper_monolotus" />
            <a className="button secondary" href={`mailto:${profile.email}`}>
              Email me
            </a>
            <a className="text-link" href={profile.telegram}>
              Telegram
            </a>
          </div>
        </article>
      </div>
    </main>
  );
}
