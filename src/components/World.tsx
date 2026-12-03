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

import { profile, skills } from "@/content/profile";

import { PixelIcon } from "./PixelIcon";

import { ResumeItem } from "./ResumeDownload";

import { ProjectGrid } from "./ProjectGrid";

import { localizeProject } from "@/content/project-translations";
import { useLanguage } from "./useLanguage";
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

export function World({
  projects,
  achievements,
}: {
  projects: Project[];
  achievements: Achievement[];
}) {
  const { lang, setLang, t } = useLanguage();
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
          {t("Menu", "Меню", "Мәзір")}
        </button>
        <nav className={menu ? "open" : ""} aria-label="Main navigation">
          {nav.map(([id, label], i) => (
            <a
              key={id}
              href={`#${id}`}
              aria-current={active === id ? "location" : undefined}
              onClick={() => setMenu(false)}
            >
              {t(
                label,
                [
                  "Главная",
                  "Обо мне",
                  "Навыки",
                  "Проекты",
                  "Достижения",
                  "Цели",
                  "Контакты",
                ][i],
                [
                  "Басты бет",
                  "Мен туралы",
                  "Дағдылар",
                  "Жобалар",
                  "Жетістіктер",
                  "Мақсаттар",
                  "Байланыс",
                ][i],
              )}
            </a>
          ))}
        </nav>
        <div className="language-switch" aria-label="Site language">
          {(["KZ", "EN", "RU"] as const).map((l) => (
            <button
              key={l}
              lang={l === "KZ" ? "kk" : l.toLowerCase()}
              aria-pressed={lang === l}
              onClick={() => setLang(l)}
            >
              {l}
            </button>
          ))}
        </div>
      </header>
      <div className="world-hud">
        <div className="hud-label">
          <span>
            {t("WORLD EXPLORED", "МИР ИССЛЕДОВАН", "ӘЛЕМ ЗЕРТТЕЛДІ")}{" "}
            <b>{progress}%</b>
          </span>
          <span className="biome-label">{biomes[active]}</span>
        </div>
        <div
          className="xp"
          role="progressbar"
          aria-label="World explored"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={progress}
        >
          <div style={{ clipPath: `inset(0 ${100 - progress}% 0 0)` }} />
        </div>
        <span className="eye-count">
          <PixelIcon name="eye" />
          {eyes} / 12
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
                {t(
                  "OPEN TO INTERNSHIPS & JUNIOR ROLES",
                  "ОТКРЫТ К СТАЖИРОВКАМ И JUNIOR-ПОЗИЦИЯМ",
                  "ТАҒЫЛЫМДАМА ЖӘНЕ JUNIOR ЖҰМЫС ІЗДЕЙМІН",
                )}
              </div>
              <span className="eyebrow">
                {t(
                  "SOFTWARE ENGINEERING · AITU",
                  "ПРОГРАММНАЯ ИНЖЕНЕРИЯ · AITU",
                  "БАҒДАРЛАМАЛЫҚ ИНЖЕНЕРИЯ · AITU",
                )}
              </span>
              <h1>
                {t("Alikhan", "Алихан", "Әлихан")}
                <br />
                <span>{t("Nauanov", "Науанов", "Науанов")}</span>
              </h1>
              <p className="hero-role">Backend · Go · AI / ML</p>
              <p className="hero-description">
                {t(
                  "Final-year Software Engineering student at Astana IT University. Backend APIs, machine learning experiments and team hackathon projects.",
                  "Студент последнего курса Astana IT University, программа «Программная инженерия». Разрабатываю backend API, экспериментирую с ML и работаю над командными проектами на хакатонах.",
                  "Astana IT University университетінің «Бағдарламалық инженерия» бағдарламасының соңғы курс студентімін. Backend API, машиналық оқыту және командалық хакатон жобаларымен айналысамын.",
                )}
              </p>
              <div className="hero-location">
                <svg
                  width="20"
                  height="24"
                  viewBox="0 0 20 24"
                  aria-hidden="true"
                >
                  <path
                    fill="currentColor"
                    d="M4 1h12v3h3v12h-3v3h-3v3H7v-3H4v-3H1V4h3zm3 6v6h6V7z"
                  />
                </svg>
                {t(
                  "Astana, Kazakhstan",
                  "Астана, Казахстан",
                  "Астана, Қазақстан",
                )}
              </div>
            </div>
            <div className="portrait-area">
              <div className="portrait-label">
                {t("PROFILE", "ПРОФИЛЬ", "ПРОФИЛЬ")}
              </div>
              <div className="portrait-frame">
                <Image
                  src="/images/profile.webp"
                  alt="Alikhan Nauanov"
                  width={360}
                  height={440}
                  priority
                />
              </div>
              <div className="portrait-base">
                <PixelIcon name="gem" />
                <span>Loyalty Before Royalty</span>
              </div>
            </div>
          </div>
          <div className="hero-bottom wrap">
            <span />
            <a href="#about">
              {t("SCROLL TO EXPLORE", "ЛИСТАЙТЕ ВНИЗ", "ТӨМЕН ЖЫЛЖЫТЫҢЫЗ")} ↓
            </a>
          </div>
        </section>
        <div className="earth-edge" aria-hidden="true" />
        <section id="about" data-chapter className="chapter about">
          <div className="wrap">
            <div className="stats">
              <div>
                <strong>15+</strong>
                <span>
                  {t(
                    "Hackathons participated in",
                    "Участие в хакатонах",
                    "Хакатонға қатыстым",
                  )}
                </span>
              </div>
              <div>
                <strong>{t("1st place", "1-е место", "1-орын")}</strong>
                <span>
                  {t(
                    "Won IEEE Hackathon 2026",
                    "Занял на IEEE Hackathon 2026",
                    "IEEE Hackathon 2026 жеңімпазы",
                  )}
                </span>
              </div>
              <div>
                <strong>{t("1+ year", "1+ год", "1+ жыл")}</strong>
                <span>
                  {t(
                    "AI-assisted development",
                    "Разработка с AI",
                    "AI көмегімен әзірлеу",
                  )}
                </span>
              </div>
              <div>
                <strong>
                  {t("Final year", "Последний курс", "Соңғы курс")}
                </strong>
                <span>AITU · Software Engineering</span>
              </div>
            </div>
            <div className="about-grid">
              <div>
                <span className="eyebrow">
                  {t("ABOUT ME", "ОБО МНЕ", "МЕН ТУРАЛЫ")}
                </span>
                <h2>
                  {t(
                    "Backend, AI and teamwork.",
                    "Backend, AI и командная работа.",
                    "Backend, AI және командалық жұмыс.",
                  )}
                </h2>
              </div>
              <div>
                <p className="lead">
                  {t(
                    "Go backend development is my main focus.",
                    "Основное направление — backend-разработка на Go.",
                    "Негізгі бағытым — Go тілінде backend әзірлеу.",
                  )}
                </p>
                <p>
                  {t(
                    "I work with REST APIs, authentication and databases. My academic projects also cover computer vision, neural networks, cloud infrastructure and software planning. I am looking for a flexible internship alongside my final year at university.",
                    "Работаю с REST API, аутентификацией и базами данных. В учебных проектах занимался компьютерным зрением, нейросетями, облачной инфраструктурой и планированием ПО. Ищу стажировку с гибким графиком, совместимую с последним курсом.",
                    "REST API, аутентификация және дерекқорлармен жұмыс істеймін. Оқу жобаларым компьютерлік көруді, нейрондық желілерді, бұлтты инфрақұрылымды және БҚ жоспарлауды қамтиды. Оқумен үйлесетін икемді тағылымдама іздеймін.",
                  )}
                </p>
              </div>
            </div>
            <article className="experience-row">
              <PixelIcon name="book" />
              <div>
                <span className="eyebrow">
                  {t(
                    "INDUSTRIAL PRACTICE · 8–30 JUNE 2026",
                    "ПРОИЗВОДСТВЕННАЯ ПРАКТИКА · 8–30 ИЮНЯ 2026",
                    "ӨНДІРІСТІК ПРАКТИКА · 8–30 МАУСЫМ 2026",
                  )}
                </span>
                <h3>
                  {t(
                    "Apparatus of the Senate of the Parliament of Kazakhstan",
                    "Аппарат Сената Парламента Республики Казахстан",
                    "Қазақстан Республикасы Парламенті Сенатының Аппараты",
                  )}
                </h3>
                <p>
                  {t(
                    "Digital processes, electronic document management, ICT documentation and information security requirements. Practical assignments under the supervision of the department.",
                    "Цифровые процессы, электронный документооборот, техническая документация и требования информационной безопасности. Выполнение практических заданий под руководством сотрудников подразделения.",
                    "Цифрлық үдерістер, электрондық құжат айналымы, АКТ құжаттамасы және ақпараттық қауіпсіздік талаптары. Бөлім қызметкерлерінің жетекшілігімен практикалық тапсырмалар орындадым.",
                  )}
                </p>
              </div>
            </article>
          </div>
        </section>
        <section id="education" data-chapter className="chapter education">
          <div className="wrap">
            <span className="eyebrow">
              {t("EDUCATION", "ОБРАЗОВАНИЕ", "БІЛІМ")}
            </span>
            <h2>Astana IT University</h2>
            <p className="lead">
              {t(
                "Software Engineering · Final-year undergraduate",
                "Программная инженерия · Последний курс бакалавриата",
                "Бағдарламалық инженерия · Бакалавриаттың соңғы курсы",
              )}
            </p>
            <div className="knowledge-grid">
              {[
                [
                  "Object-oriented programming",
                  "Объектно-ориентированное программирование",
                  "Объектіге бағытталған бағдарламалау",
                  "Classes, interfaces, abstraction and reusable code.",
                  "Классы, интерфейсы, абстракции и повторное использование кода.",
                  "Кластар, интерфейстер, абстракция және кодты қайта пайдалану.",
                ],
                [
                  "Algorithms & data structures",
                  "Алгоритмы и структуры данных",
                  "Алгоритмдер мен деректер құрылымдары",
                  "Complexity, sorting, graphs and structured problem solving.",
                  "Сложность алгоритмов, сортировки, графы и решение задач.",
                  "Күрделілік, сұрыптау, графтар және есептерді шешу.",
                ],
                [
                  "Databases & backend",
                  "Базы данных и backend",
                  "Дерекқорлар және backend",
                  "SQL, data modeling, REST APIs and authentication.",
                  "SQL, моделирование данных, REST API и аутентификация.",
                  "SQL, деректерді модельдеу, REST API және аутентификация.",
                ],
                [
                  "Computer vision & ML",
                  "Компьютерное зрение и ML",
                  "Компьютерлік көру және ML",
                  "Dataset preparation, CNNs, transfer learning and model evaluation.",
                  "Подготовка датасетов, CNN, transfer learning и оценка моделей.",
                  "Датасет дайындау, CNN, transfer learning және модельдерді бағалау.",
                ],
                [
                  "Software architecture & testing",
                  "Архитектура ПО и тестирование",
                  "БҚ архитектурасы және тестілеу",
                  "Requirements, design patterns, software lifecycle and quality assurance.",
                  "Требования, паттерны проектирования, жизненный цикл ПО и обеспечение качества.",
                  "Талаптар, жобалау үлгілері, БҚ өмірлік циклі және сапаны қамтамасыз ету.",
                ],
                [
                  "Cloud, networks & security",
                  "Облака, сети и безопасность",
                  "Бұлт, желілер және қауіпсіздік",
                  "AWS laboratories, TCP/IP, routing and access control.",
                  "Лабораторные AWS, TCP/IP, маршрутизация и контроль доступа.",
                  "AWS зертханалары, TCP/IP, маршруттау және қолжетімділікті басқару.",
                ],
              ].map((a, i) => (
                <article key={a[0]}>
                  <PixelIcon
                    name={
                      ["code", "compass", "pickaxe", "eye", "book", "cloud"][i]
                    }
                  />
                  <h3>{t(a[0], a[1], a[2])}</h3>
                  <p>{t(a[3], a[4], a[5])}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
        <section id="skills" data-chapter className="chapter skills">
          <div className="wrap">
            <span className="eyebrow">
              {t("TOOL INVENTORY", "ИНВЕНТАРЬ ИНСТРУМЕНТОВ", "ҚҰРАЛДАР ҚОРЫ")}
            </span>
            <h2>
              {t(
                "Technical skills",
                "Технические навыки",
                "Техникалық дағдылар",
              )}
            </h2>
            <div className="skills-grid">
              {skills.map((s, i) => (
                <article className="skill-card" key={s.title}>
                  <div className="skill-title">
                    <PixelIcon name={s.icon} />
                    <h3>
                      {t(
                        s.title,
                        [
                          "Backend",
                          "AI и машинное обучение",
                          "Облака и сети",
                          "Веб-разработка",
                        ][i],
                        [
                          "Backend",
                          "AI және машиналық оқыту",
                          "Бұлт және желілер",
                          "Веб-әзірлеу",
                        ][i],
                      )}
                    </h3>
                  </div>
                  <div className="tags">
                    {s.tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
            <div className="exploring">
              <span className="eyebrow">
                {t(
                  "CURRENTLY EXPLORING",
                  "СЕЙЧАС ИЗУЧАЮ",
                  "ҚАЗІР ҮЙРЕНІП ЖҮРМІН",
                )}
              </span>
              <p>{profile.learning.join(" · ")}</p>
            </div>
          </div>
        </section>
        <section id="workflow" data-chapter className="chapter workflow">
          <div className="wrap">
            <span className="eyebrow">
              {t(
                "DEVELOPMENT WORKFLOW",
                "ПРОЦЕСС РАЗРАБОТКИ",
                "ӘЗІРЛЕУ ҮДЕРІСІ",
              )}
            </span>
            <h2>
              {t(
                "AI-assisted development",
                "Разработка с AI",
                "AI көмегімен әзірлеу",
              )}
            </h2>
            <p>
              {t(
                "Over a year of practical AI-assisted work. Codex is my primary coding tool; previously I used Claude Code. I use AI for prototyping, debugging and learning, then review and test the implementation.",
                "Более года практической работы с AI-инструментами. Основной инструмент — Codex, ранее использовал Claude Code. Применяю AI для прототипов, отладки и изучения технологий, затем проверяю код и тестирую результат.",
                "AI құралдарымен бір жылдан астам жұмыс істеймін. Негізгі құралым — Codex, бұрын Claude Code қолдандым. AI-ды прототип жасауға, қателерді түзетуге және үйренуге пайдаланып, нәтижесін тексеремін.",
              )}
            </p>
            <div className="tool-strip">
              {profile.tools.map((x) => (
                <span key={x}>{x}</span>
              ))}
            </div>
            <ol className="recipe">
              {[
                t("Understand", "Задача", "Тапсырма"),
                t("Implement", "Реализация", "Іске асыру"),
                t("Review & test", "Проверка и тесты", "Тексеру және тест"),
                t(
                  "Refine & commit",
                  "Доработка и коммит",
                  "Жетілдіру және коммит",
                ),
              ].map((x, i) => (
                <li key={x}>
                  <span>{i + 1}</span>
                  {x}
                </li>
              ))}
            </ol>
          </div>
        </section>
        <section id="projects" data-chapter className="chapter projects">
          <div className="wrap">
            <span className="eyebrow">
              {t("SELECTED WORK", "ИЗБРАННЫЕ РАБОТЫ", "ТАҢДАУЛЫ ЖҰМЫСТАР")}
            </span>
            <h2>{t("Projects", "Проекты", "Жобалар")}</h2>
            <ProjectGrid
              lang={lang}
              projects={projects.map((p) => localizeProject(p, lang))}
              onDiscover={(name) => setToast(name)}
            />
          </div>
        </section>
        <section
          id="achievements"
          data-chapter
          className="chapter achievements"
        >
          <div className="wrap">
            <span className="eyebrow">
              {t("ACHIEVEMENTS", "ДОСТИЖЕНИЯ", "ЖЕТІСТІКТЕР")}
            </span>
            <h2>{t("15+ hackathons", "15+ хакатонов", "15+ хакатон")}</h2>
            <div className="achievement-feature">
              <div className="trophy-art">
                <PixelIcon name="trophy" />
              </div>
              <div>
                <h3>
                  {t(
                    "Won 1st place at IEEE Hackathon 2026",
                    "Занял 1-е место на IEEE Hackathon 2026",
                    "IEEE Hackathon 2026 байқауында 1-орын алдым",
                  )}
                </h3>
                <p>Nazarbayev University · 17–18.10.2026</p>
                <a
                  className="text-link"
                  href="/images/achievements/ieee-certificate.webp"
                  target="_blank"
                  rel="noreferrer"
                >
                  {t(
                    "View certificate",
                    "Посмотреть сертификат",
                    "Сертификатты көру",
                  )}
                </a>
              </div>
            </div>
            <div className="timeline">
              {achievements.map((a) => (
                <article key={a.name}>
                  <div>
                    <span className="timeline-dot" />
                    <span className="meta">
                      {t(
                        a.date,
                        a.date === "Autumn 2026"
                          ? "Осень 2026"
                          : "17–18 октября 2026",
                        a.date === "Autumn 2026"
                          ? "2026 жылғы күз"
                          : "17–18 қазан 2026",
                      )}
                    </span>
                  </div>
                  <div>
                    <h3>{a.name}</h3>
                    <p>
                      {t(
                        a.detail,
                        a.name.includes("Datathon")
                          ? "Командный проект по машинному обучению"
                          : a.name === "HackAlem"
                            ? "Хакатон по искусственному интеллекту"
                            : a.detail,
                        a.name.includes("Datathon")
                          ? "Машиналық оқыту бойынша командалық жоба"
                          : a.name === "HackAlem"
                            ? "Жасанды интеллект хакатоны"
                            : a.detail,
                      )}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
        <section id="goals" data-chapter className="chapter goals">
          <div className="wrap">
            <span className="eyebrow">
              {t("NEXT STEPS", "ДАЛЬНЕЙШИЕ ПЛАНЫ", "КЕЛЕСІ ҚАДАМДАР")}
            </span>
            <h2>
              {t(
                "Internship & junior opportunities",
                "Стажировка и junior-позиции",
                "Тағылымдама және junior жұмыс",
              )}
            </h2>
            <p className="lead">
              {t(
                "Backend and AI product development. Remote or flexible opportunities alongside university.",
                "Backend и AI-продукты. Удалённая работа или гибкий график, совместимый с учёбой.",
                "Backend және AI өнімдері. Оқумен үйлесетін қашықтан жұмыс немесе икемді кесте.",
              )}
            </p>
            <p>
              {t(
                "Interests: cycling, fixed-gear bikes, games and learning languages.",
                "Интересы: велоспорт, fixed-gear велосипеды, игры и изучение языков.",
                "Қызығушылықтарым: велоспорт, fixed-gear велосипедтері, ойындар және тіл үйрену.",
              )}
            </p>
            <div className="languages">
              <span className="eyebrow">
                {t("LANGUAGES", "ЯЗЫКИ", "ТІЛДЕР")}
              </span>
              <div>
                {t(
                  "Russian C1 · English B2 · Kazakh B1 · Spanish A1",
                  "Русский C1 · Английский B2 · Казахский B1 · Испанский A1",
                  "Орыс тілі C1 · Ағылшын тілі B2 · Қазақ тілі B1 · Испан тілі A1",
                )}
              </div>
            </div>
          </div>
        </section>
        <section id="contact" data-chapter className="chapter stronghold">
          <div className="stone-arch" aria-hidden="true" />
          <div className="wrap final-content">
            <span className="eyebrow">
              {t(
                "CONTACT & RESUME",
                "КОНТАКТЫ И РЕЗЮМЕ",
                "БАЙЛАНЫС ЖӘНЕ ТҮЙІНДЕМЕ",
              )}
            </span>
            <h2>
              {t(
                "Contact & resume",
                "Контакты и резюме",
                "Байланыс және түйіндеме",
              )}
            </h2>
            <Portal eyes={eyes} active={portal} />
            <ResumeItem lang={lang} />
            <div className="contact-links">
              <a href={`mailto:${profile.email}`}>Email</a>
              <a href={profile.telegram}>Telegram</a>
              <a href={profile.github}>GitHub</a>
              <a href="#home">{t("Back to top", "В начало", "Басына")}</a>
            </div>
            <p className="privacy-note">
              {t(
                "Only anonymous aggregate CV download request counts are collected.",
                "Учитывается только общее анонимное число запросов на скачивание CV.",
                "Тек түйіндемені жүктеу сұрауларының жалпы анонимді саны есептеледі.",
              )}
            </p>
            <footer>
              <span>ALIKHAN NAUANOV</span>
              <p>Loyalty Before Royalty</p>
              <span>Next.js · TypeScript</span>
            </footer>
          </div>
        </section>
      </main>
      <div
        className={`achievement-toast ${toast ? "visible" : ""}`}
        role="status"
      >
        <PixelIcon name="eye" />
        <p>
          {t(
            "Exploration progress saved",
            "Прогресс исследования сохранён",
            "Зерттеу барысы сақталды",
          )}
        </p>
      </div>
    </>
  );
}
