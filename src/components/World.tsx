"use client";

import { useEffect, useState, useRef } from "react";

import Image from "next/image";

import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
  useMotionValueEvent,
} from "motion/react";

import type { Project } from "@/content/projects";

import type { Achievement } from "@/content/achievements";

import { profile, skills, education } from "@/content/profile";

import { PixelIcon } from "./PixelIcon";

import { ResumeDownload, ResumeItem } from "./ResumeDownload";

import { ProjectGrid } from "./ProjectGrid";

import { Portal } from "./Portal";

const nav = [
  ["home", "Home"],
  ["about", "About"],
  ["skills", "Skills"],
  ["projects", "Projects"],
  ["achievements", "Achievements"],
  ["goals", "Goals"],
  ["contact", "Contact"],
];

const milestones: Record<string, number> = {
  about: 1,
  education: 2,
  skills: 2,
  workflow: 1,
  projects: 2,
  achievements: 2,
  goals: 2,
};

const biomes: Record<string, string> = {
  home: "Overworld",
  about: "Overworld",
  education: "Forest",
  skills: "Stone workshop",
  workflow: "Stone workshop",
  projects: "Deepslate caves",
  achievements: "Emerald caverns",
  goals: "Into the unknown",
  contact: "Stronghold",
};

function Heading({
  chapter,
  title,
  subtitle,
}: {
  chapter: string;
  title: string;
  subtitle: string;
}) {
  return (
    <div className="section-heading">
      <span className="eyebrow">{chapter}</span>
      <h2>{title}</h2>
      <p>{subtitle}</p>
    </div>
  );
}

export function World({
  projects,
  achievements,
}: {
  projects: Project[];
  achievements: Achievement[];
}) {
  const { scrollYProgress } = useScroll();
  const reduce = useReducedMotion();
  const y = useTransform(scrollYProgress, [0, 0.16], [0, reduce ? 0 : 110]);

  const [progress, setProgress] = useState(0),
    [active, setActive] = useState("home"),
    [menu, setMenu] = useState(false),
    [eyes, setEyes] = useState(0),
    [portal, setPortal] = useState(false),
    [toast, setToast] = useState("");

  const collected = useRef(new Set<string>());
  const lastPercent = useRef(-1);

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    const p = Math.max(0, Math.min(100, Math.round(v * 100)));
    if (lastPercent.current !== p) {
      lastPercent.current = p;
      setProgress(p);
    }
  });

  useEffect(() => {
    try {
      const saved: unknown = JSON.parse(
        sessionStorage.getItem("my-world-eyes") || "[]",
      );
      if (Array.isArray(saved))
        for (const id of saved)
          if (typeof id === "string" && id in milestones)
            collected.current.add(id);
    } catch {}

    const update = () =>
      setEyes(
        [...collected.current].reduce((sum, id) => sum + milestones[id], 0),
      );

    const boot = setTimeout(() => {
      update();
      try {
        const discovered = sessionStorage.getItem("my-world-discovered");
        if (discovered) {
          setToast(`Project discovered: ${discovered}`);
          sessionStorage.removeItem("my-world-discovered");
        }
      } catch {}
    }, 0);

    const timers = new Map<string, ReturnType<typeof setTimeout>>();

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const id = entry.target.id;
          if (entry.isIntersecting) {
            setActive(id);
            if (id === "contact") setPortal(true);
            if (
              id in milestones &&
              !collected.current.has(id) &&
              !timers.has(id)
            )
              timers.set(
                id,
                setTimeout(() => {
                  collected.current.add(id);
                  update();
                  setToast("Eye of Ender acquired. Keep exploring.");
                  try {
                    sessionStorage.setItem(
                      "my-world-eyes",
                      JSON.stringify([...collected.current]),
                    );
                  } catch {}
                  timers.delete(id);
                }, 750),
              );
          } else {
            const t = timers.get(id);
            if (t) clearTimeout(t);
            timers.delete(id);
          }
        }
      },
      { rootMargin: "-18% 0px -48% 0px", threshold: 0 },
    );

    document
      .querySelectorAll("[data-chapter]")
      .forEach((el) => observer.observe(el));

    return () => {
      clearTimeout(boot);
      observer.disconnect();
      timers.forEach(clearTimeout);
    };
  }, []);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(""), 3600);
    return () => clearTimeout(t);
  }, [toast]);

  return (
    <>
      <header className="header">
        <a className="brand" href="#home">
          <span className="brand-block" />
          <span>
            MY WORLD<span className="brand-caption">ALIKHAN NAUANOV</span>
          </span>
        </a>
        <button
          className="menu-toggle"
          aria-label="Toggle navigation"
          aria-expanded={menu}
          onClick={() => setMenu(!menu)}
        >
          Menu {menu ? "−" : "+"}
        </button>
        <nav className={menu ? "open" : ""} aria-label="Main navigation">
          {nav.map(([id, label]) => (
            <a
              key={id}
              href={`#${id}`}
              aria-current={active === id ? "location" : undefined}
              onClick={() => setMenu(false)}
            >
              {label}
            </a>
          ))}
        </nav>
        <a className="header-cv" href="#contact">
          Get my CV <PixelIcon name="sword" />
        </a>
      </header>

      <div className="world-hud">
        <div className="hud-label">
          <span>
            WORLD EXPLORED <b>{progress}%</b>
          </span>
          <span className="biome-label">{biomes[active] || "Overworld"}</span>
        </div>
        <div
          className="xp"
          role="progressbar"
          aria-label="World explored"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={progress}
        >
          <motion.div style={{ scaleX: scrollYProgress }} />
        </div>
        <span
          className="eye-count"
          title="Eyes are collected as you explore each chapter. All actions remain available at any time."
        >
          <PixelIcon name="eye" />
          <span>
            {eyes} / 12 <span className="eye-word">EYES</span>
          </span>
        </span>
      </div>

      <main id="main-content">
        <section id="home" data-chapter className="hero">
          <motion.div
            className="hero-landscape"
            style={{ y }}
            aria-hidden="true"
          />
          <div className="hero-content wrap">
            <div className="hero-intro">
              <div className="availability">
                <span />
                OPEN TO INTERNSHIPS & JUNIOR ROLES
              </div>
              <span className="eyebrow hero-eyebrow">
                CHAPTER I · A NEW WORLD
              </span>
              <h1>
                Alikhan
                <br />
                <span>Nauanov</span>
                <span className="name-pixel" aria-hidden="true" />
              </h1>
              <p className="hero-role">
                Software Engineering Student <span>|</span> Backend & AI
              </p>
              <p className="hero-description">{profile.intro}</p>
              <div className="actions">
                <a className="button primary" href="#projects">
                  <PixelIcon name="compass" />
                  Explore my projects
                </a>
                <ResumeDownload source="portfolio_hero" />
              </div>
              <div className="hero-location">
                <span className="location-symbol" aria-hidden="true">
                  ⌖
                </span>{" "}
                Astana, Kazakhstan <span>·</span> Astana IT University
              </div>
            </div>
            <div className="portrait-area">
              <div className="portrait-label">PLAYER PROFILE</div>
              <div className="portrait-frame">
                <Image
                  src="/images/profile.webp"
                  alt="Alikhan Nauanov"
                  width={360}
                  height={440}
                  priority
                />
                <span className="portrait-corner" />
              </div>
              <div className="portrait-base">
                <PixelIcon name="gem" />
                <span>
                  Curious by nature.
                  <br />
                  <strong>Builder by choice.</strong>
                </span>
              </div>
              <span className="floating-block block-a" />
              <span className="floating-block block-b" />
            </div>
          </div>
          <div className="hero-bottom wrap">
            <span>Every new world begins with curiosity.</span>
            <a href="#about">
              SCROLL TO EXPLORE <span aria-hidden="true">↓</span>
            </a>
          </div>
        </section>

        <div className="earth-edge" aria-hidden="true" />

        <section id="about" data-chapter className="chapter about">
          <div className="wrap">
            <div className="stats">
              {profile.highlights.map((h) => (
                <div key={h.value}>
                  <strong>{h.value}</strong>
                  <span>{h.label}</span>
                </div>
              ))}
              <div>
                <strong>AITU</strong>
                <span>Software Engineering</span>
              </div>
            </div>
            <div className="about-grid">
              <div>
                <span className="eyebrow">THE PERSON BEHIND THE PROJECTS</span>
                <h2>
                  Curiosity is
                  <br />
                  my starting point.
                </h2>
              </div>
              <div>
                <p className="lead">
                  I enjoy the moment an unfamiliar problem starts to make sense.
                </p>
                <p>{profile.about}</p>
                <div className="tags">
                  <span>Practical learning</span>
                  <span>Adaptability</span>
                  <span>Collaboration</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="education" data-chapter className="chapter education">
          <div className="wrap">
            <Heading
              chapter="CHAPTER II · GATHERING RESOURCES"
              title="A foundation to build on."
              subtitle="Education & practical learning"
            />
            <div className="education-layout">
              <div className="university">
                <PixelIcon name="book" />
                <h3>
                  Astana IT
                  <br />
                  University
                </h3>
                <p>Bachelor’s degree in Software Engineering</p>
                <span className="tag">Third-year undergraduate</span>
                <p>{education.description}</p>
                <span className="meta">Astana, Kazakhstan</span>
              </div>
              <div className="practice-grid">
                {education.practice.map((p) => (
                  <article key={p.title}>
                    <span className="tiny-block" />
                    <h3>{p.title}</h3>
                    <p>{p.text}</p>
                  </article>
                ))}
              </div>
            </div>
            <div className="academic-strip">
              <span className="eyebrow">ACADEMIC AREAS</span>
              <p>{education.areas.join(" · ")}</p>
              <span className="meta">
                Coursework and areas studied; not a claim that every course is
                complete.
              </span>
            </div>
          </div>
        </section>

        <section id="skills" data-chapter className="chapter skills">
          <div className="wrap">
            <Heading
              chapter="CHAPTER III · GETTING AN UPGRADE"
              title="Tools for the journey."
              subtitle="Technical skills · Practiced through projects and coursework"
            />
            <div className="skills-grid">
              {skills.map((s) => (
                <article className="skill-card" key={s.title}>
                  <div className="skill-title">
                    <PixelIcon name={s.icon} />
                    <h3>{s.title}</h3>
                  </div>
                  <div className="tags">
                    {s.tags.map((t) => (
                      <span key={t}>{t}</span>
                    ))}
                  </div>
                  <p>{s.note}</p>
                </article>
              ))}
            </div>
            <div className="exploring">
              <span className="eyebrow">CURRENTLY EXPLORING</span>
              <p>{profile.learning.join(" · ")}</p>
            </div>
          </div>
        </section>

        <section id="workflow" data-chapter className="chapter workflow">
          <div className="wrap">
            <div className="workflow-intro">
              <div>
                <span className="eyebrow">MY CRAFTING RECIPE</span>
                <h2>
                  AI helps me build.
                  <br />
                  Understanding helps me grow.
                </h2>
              </div>
              <div>
                <p>
                  I have used AI tools for more than a year across learning,
                  projects and hackathons. Codex is now my primary coding
                  assistant, following hands-on experience with Claude Code.
                </p>
                <p>
                  I use AI to explore unfamiliar technologies and prototype
                  ideas, while improving how I read, test and refine the result.
                </p>
              </div>
            </div>
            <div className="tool-strip">
              {profile.tools.map((t, i) => (
                <span key={t} className={i === 0 ? "selected" : ""}>
                  {t}
                  {i === 0 && <small>CURRENT PRIMARY TOOL</small>}
                </span>
              ))}
            </div>
            <ol className="recipe">
              {profile.workflow.map((s, i) => (
                <li key={s}>
                  <span>{String(i + 1).padStart(2, "0")}</span>
                  {s}
                </li>
              ))}
            </ol>
            <p className="workflow-quote">
              “AI can make development faster. Understanding, testing, and
              improving the result is what makes the work engineering.”
            </p>
            <p className="meta">
              The workflow I aim to follow and keep improving.
            </p>
          </div>
        </section>

        <section id="projects" data-chapter className="chapter projects">
          <div className="wrap">
            <Heading
              chapter="CHAPTER IV · INTO THE DEPTHS"
              title="Things I've built & explored."
              subtitle="Selected work · From backend APIs to applied machine learning"
            />
            <ProjectGrid
              projects={projects}
              onDiscover={(name) => setToast(`Project discovered: ${name}`)}
            />
          </div>
        </section>

        <section
          id="achievements"
          data-chapter
          className="chapter achievements"
        >
          <div className="wrap">
            <Heading
              chapter="CHAPTER V · ADVANCEMENT MADE!"
              title="Learning under pressure."
              subtitle="Hackathons, teamwork & a few discoveries along the way"
            />
            <div className="achievement-feature">
              <div className="trophy-art">
                <PixelIcon name="trophy" />
              </div>
              <div>
                <span className="eyebrow">DIAMONDS!</span>
                <h3>
                  1st place.
                  <br />
                  IEEE Hackathon 2026.
                </h3>
                <p>Nazarbayev University · 17–18 October 2026</p>
                <a
                  className="text-link"
                  href="/images/achievements/ieee-certificate.webp"
                  target="_blank"
                  rel="noreferrer"
                >
                  View certificate
                </a>
              </div>
              <span className="award-ribbon">1ST</span>
            </div>
            <div className="achievement-story">
              <p>
                More than ten hackathons in autumn 2026 gave me room to
                experiment, learn unfamiliar tools and collaborate under time
                constraints.
              </p>
              <span className="meta">
                Personal participation summary. The selected records below
                distinguish the available evidence.
              </span>
            </div>
            <div className="timeline">
              {achievements.map((a) => (
                <article key={a.name}>
                  <div>
                    <span className="timeline-dot" />
                    <span className="meta">{a.date}</span>
                  </div>
                  <div>
                    <h3>{a.name}</h3>
                    <p>{a.detail}</p>
                    <span className="tag">{a.result}</span>
                    {a.reference && (
                      <a
                        className="text-link"
                        href={a.reference}
                        target="_blank"
                        rel="noreferrer"
                      >
                        Project repository
                      </a>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="goals" data-chapter className="chapter goals">
          <div className="wrap">
            <Heading
              chapter="CHAPTER VI · INTO THE UNKNOWN"
              title="The next things to learn."
              subtitle="Goals, interests & the worlds beyond the syllabus"
            />
            <div className="goals-grid">
              <p className="lead">
                I want to help build software that real people use — and grow
                alongside engineers who care about their craft.
              </p>
              <div>
                <p>
                  I’m looking for an internship compatible with my university
                  studies, especially in backend development and AI-powered
                  products. Remote, flexible work gives me room to contribute
                  while continuing to learn.
                </p>
                <div className="tags">
                  {profile.goals.map((g) => (
                    <span key={g}>{g}</span>
                  ))}
                </div>
              </div>
            </div>
            <div className="interest-grid">
              {profile.interests.map((x, i) => (
                <article key={x.title}>
                  <PixelIcon name={["compass", "gem", "book"][i]} />
                  <h3>{x.title}</h3>
                  <p>{x.text}</p>
                </article>
              ))}
            </div>
            <div className="languages">
              <span className="eyebrow">LANGUAGES</span>
              <div>
                {profile.languages.map((l) => (
                  <span key={l}>{l}</span>
                ))}
              </div>
              <span className="meta">Self-reported proficiency levels.</span>
            </div>
          </div>
        </section>

        <section id="contact" data-chapter className="chapter stronghold">
          <div className="stone-arch" aria-hidden="true" />
          <div className="wrap final-content">
            <span className="eyebrow">CHAPTER VII · THE BEGINNING?</span>
            <h2>
              Ready for the
              <br />
              <span>next adventure?</span>
            </h2>
            <p className="final-intro">
              I’ve gathered the resources, crafted my tools, and learned from
              every challenge along the way.
              <br />
              Now, I’m ready for what’s next.
            </p>
            <Portal eyes={eyes} active={portal} />
            <h3 className="join">Will you join me?</h3>
            <ResumeItem />
            <div className="contact-links">
              <a href={`mailto:${profile.email}`}>Email</a>
              <a href={profile.telegram} target="_blank" rel="noreferrer">
                Telegram
              </a>
              <a href={profile.github} target="_blank" rel="noreferrer">
                GitHub
              </a>
              <a href="#home">Back to Spawn</a>
            </div>
            <p className="privacy-note">
              Anonymous aggregate CV download request counts help me understand
              interest in my work. No visitor profiles or IP histories are
              stored.
            </p>
            <footer>
              <span>MY WORLD · ALIKHAN NAUANOV</span>
              <p>The journey is just beginning.</p>
              <span>Built with curiosity, code & a little imagination.</span>
            </footer>
          </div>
        </section>
      </main>
      <div
        className={`achievement-toast ${toast ? "visible" : ""}`}
        role="status"
        aria-live="polite"
      >
        <PixelIcon name="gem" />
        <div>
          <span>ADVANCEMENT MADE!</span>
          <p>{toast}</p>
        </div>
      </div>
    </>
  );
}
