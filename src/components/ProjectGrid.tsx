"use client";
import Link from "next/link";
import { useState } from "react";
import type { Project } from "@/content/projects";
import { PixelIcon } from "./PixelIcon";
export function ProjectGrid({
  projects,
  lang = "EN",
  onDiscover,
}: {
  projects: Project[];
  lang?: "EN" | "RU" | "KZ";
  onDiscover?: (name: string) => void;
}) {
  const [filter, setFilter] = useState("All");
  return (
    <>
      <div className="filters" role="group" aria-label="Filter projects">
        {[
          "All",
          "Backend",
          "AI / ML",
          "Hackathons",
          "University",
          "Product",
        ].map((f) => (
          <button
            key={
              lang === "EN"
                ? f
                : (
                    {
                      All: lang === "RU" ? "Все" : "Барлығы",
                      Hackathons: lang === "RU" ? "Хакатоны" : "Хакатондар",
                      University: lang === "RU" ? "Учебные" : "Оқу",
                      Product: lang === "RU" ? "Продукт" : "Өнім",
                    } as Record<string, string>
                  )[f] || f
            }
            aria-pressed={filter === f}
            onClick={() => setFilter(f)}
          >
            {lang === "EN"
              ? f
              : (
                  {
                    All: lang === "RU" ? "Все" : "Барлығы",
                    Hackathons: lang === "RU" ? "Хакатоны" : "Хакатондар",
                    University: lang === "RU" ? "Учебные" : "Оқу",
                    Product: lang === "RU" ? "Продукт" : "Өнім",
                  } as Record<string, string>
                )[f] || f}
          </button>
        ))}
      </div>
      <div className="project-grid">
        {projects
          .filter((p) => filter === "All" || p.category.includes(filter))
          .map((p, i) => (
            <Link
              href={`/projects/${p.slug}`}
              className={`project-card ${p.color} ${i === 0 && filter === "All" ? "featured" : ""}`}
              key={p.slug}
              onClick={() => {
                try {
                  sessionStorage.setItem("my-world-discovered", p.title);
                } catch {}
                onDiscover?.(p.title);
              }}
            >
              <div className="project-art" aria-hidden="true">
                <span className="art-grid" />
                <PixelIcon name={p.icon} />
                <span className="project-art-label">
                  {p.slug === "eva"
                    ? "E V A"
                    : p.slug === "clothes-store"
                      ? "func build()"
                      : p.slug === "household-classification"
                        ? "bottle · cup · pen"
                        : p.subtitle}
                </span>
              </div>
              <div className="project-copy">
                <span className="eyebrow">{p.type}</span>
                <h3>{p.title}</h3>
                <p>{p.description}</p>
                <div className="tags">
                  {p.tags.map((t) => (
                    <span key={t}>{t}</span>
                  ))}
                </div>
                <span className="text-link">
                  {lang === "RU"
                    ? "Подробнее"
                    : lang === "KZ"
                      ? "Толығырақ"
                      : "View project"}{" "}
                  <span aria-hidden="true">+</span>
                </span>
              </div>
            </Link>
          ))}
      </div>
    </>
  );
}
