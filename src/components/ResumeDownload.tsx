"use client";
import { useRef, useState } from "react";
import { PixelIcon } from "./PixelIcon";
export function ResumeDownload({
  source = "direct",
  label = "Download CV",
  className = "",
}: {
  source?: string;
  label?: string;
  className?: string;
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
        {busy ? "Preparing PDF…" : label}
      </button>
    </form>
  );
}
export function ResumeItem({
  source = "portfolio_final",
  variant = "sword",
  simulate = false,
  onSimulate,
}: {
  source?: string;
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
          Education · Projects · Technical Skills · Achievements
        </span>
      </div>
      <div>
        <span className="eyebrow">READY FOR THE NEXT CHALLENGE</span>
        <h3>Alikhan Nauanov — Resume</h3>
        <p id="resume-description">
          Software Engineering Student | Backend & AI
        </p>
        <span className="meta">PDF document · Take the next step.</span>
      </div>
      {simulate ? (
        <button className="button primary" onClick={onSimulate}>
          Simulate download
        </button>
      ) : (
        <ResumeDownload source={source} />
      )}
    </div>
  );
}
