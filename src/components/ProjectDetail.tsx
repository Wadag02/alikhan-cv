"use client";
import Link from "next/link";
import Image from "next/image";
import type { Project } from "@/content/projects";
import { Subnav } from "./Subnav";
import { Discovery } from "./Discovery";
import { useLanguage } from "./useLanguage";
import { localizeProject } from "@/content/project-translations";
export function ProjectDetail({ project }: { project: Project }) {
  const { lang, t } = useLanguage();
  const p = localizeProject(project, lang);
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
              [t("Overview", "Обзор", "Шолу"), p.subtitle],
              [t("The problem", "Задача", "Мәселе"), p.problem],
              [t("The solution", "Решение", "Шешім"), p.solution],
              [
                t("My contribution", "Мой вклад", "Менің үлесім"),
                p.contribution,
              ],
              [t("Results", "Результаты", "Нәтижелер"), p.results],
              [
                t("Scope & limitations", "Границы проекта", "Жоба шектеулері"),
                p.limitations,
              ],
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
                <h2>
                  {t(
                    "Recorded comparison",
                    "Сравнение результатов",
                    "Нәтижелерді салыстыру",
                  )}
                </h2>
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
                  {t(
                    "Figure from the original academic report.",
                    "Изображение из учебного отчёта.",
                    "Оқу есебінен алынған сурет.",
                  )}
                </figcaption>
              </figure>
            )}
          </div>
          <aside>
            <h2>{t("Project notes", "О проекте", "Жоба туралы")}</h2>
            <p>{p.type}</p>
            <p className="meta">{p.evidence}</p>
            {p.repository && (
              <a
                className="button secondary"
                href={p.repository}
                target="_blank"
                rel="noreferrer"
              >
                {t(
                  "View repository",
                  "Открыть репозиторий",
                  "Репозиторийді ашу",
                )}
              </a>
            )}
            <Link className="footer-link" href="/#projects">
              {t("Explore more projects", "Все проекты", "Барлық жобалар")}
            </Link>
          </aside>
        </div>
      </div>
      <Discovery name={p.title} />
    </main>
  );
}
