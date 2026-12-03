"use client";
import { useRef, useState } from "react";
import { PixelIcon } from "./PixelIcon";
export function ResumeDownload({
  source = "direct",
  label = "Download CV",
  className = "",
  busyLabel = "Preparing PDF…",
}: {
  source?: string;
  label?: string;
  className?: string;
  busyLabel?: string;
}) {
  const [busy, setBusy] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  return (
    <form
      action="/api/resume"
      method="post"
      className={`download-form ${className}`}
      onSubmit={() => {
        setBusy(true);
        if (timer.current) clearTimeout(timer.current);
        timer.current = setTimeout(() => setBusy(false), 3000);
      }}
    >
      <input type="hidden" name="source" value={source} />
      <button className="button primary" type="submit" disabled={busy}>
        <PixelIcon name="sword" />
        {busy ? busyLabel : label}
      </button>
    </form>
  );
}
export function ResumeItem({
  lang = "EN",
  source = "portfolio_final",
  variant = "sword",
  simulate = false,
  onSimulate,
}: {
  source?: string;
  lang?: "EN" | "RU" | "KZ";
  variant?: "sword" | "book";
  simulate?: boolean;
  onSimulate?: () => void;
}) {
  return (
    <div className="resume-item">
      <div
        className="inventory-slot"
        tabIndex={0}
        aria-describedby="resume-description"
      >
        <PixelIcon name={variant} />
        <span className="item-tooltip">
          {lang === "RU"
            ? "Образование · Проекты · Навыки · Достижения"
            : lang === "KZ"
              ? "Білім · Жобалар · Дағдылар · Жетістіктер"
              : "Education · Projects · Skills · Achievements"}
        </span>
      </div>
      <div>
        <span className="eyebrow">
          {lang === "RU" ? "РЕЗЮМЕ" : lang === "KZ" ? "ТҮЙІНДЕМЕ" : "RESUME"}
        </span>
        <h3>
          {lang === "RU"
            ? "Алихан Науанов"
            : lang === "KZ"
              ? "Алихан Науанов"
              : "Alikhan Nauanov"}
        </h3>
        <p id="resume-description">
          {lang === "RU"
            ? "Студент последнего курса · Программная инженерия"
            : lang === "KZ"
              ? "Соңғы курс студенті · Бағдарламалық инженерия"
              : "Final-year Software Engineering student"}
        </p>
        <span className="meta">PDF · CV</span>
      </div>
      {simulate ? (
        <button className="button primary" onClick={onSimulate}>
          Simulate download
        </button>
      ) : (
        <ResumeDownload
          busyLabel={
            lang === "RU"
              ? "Подготовка PDF…"
              : lang === "KZ"
                ? "PDF дайындалуда…"
                : "Preparing PDF…"
          }
          source={source}
          label={
            lang === "RU"
              ? "Скачать CV"
              : lang === "KZ"
                ? "CV жүктеу"
                : "Download CV"
          }
        />
      )}
    </div>
  );
}
