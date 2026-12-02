"use client";
import { useState } from "react";
import { Portal } from "./Portal";
import { ResumeItem } from "./ResumeDownload";
import { ProjectGrid } from "./ProjectGrid";
import type { Project } from "@/content/projects";
const biomeNames = [
  "Overworld",
  "Forest",
  "Stone workshop",
  "Deepslate caves",
  "Emerald caverns",
  "Into the unknown",
  "Stronghold",
];
export function Playground({ projects }: { projects: Project[] }) {
  const [eyes, setEyes] = useState(0),
    [active, setActive] = useState(false),
    [variant, setVariant] = useState<"sword" | "book">("sword"),
    [style, setStyle] = useState("Balanced"),
    [progress, setProgress] = useState(0),
    [message, setMessage] = useState("");
  const biome = Math.min(6, Math.floor(progress / 15));
  return (
    <div className="playground-page">
      <h1>Interaction playground</h1>
      <p>
        Compare the journey’s visual mechanics. All download actions here are
        simulations.
      </p>
      <div className="playground-controls">
        <label>
          World explored: {progress}%
          <input
            aria-label="Demo world progress"
            type="range"
            min="0"
            max="100"
            value={progress}
            onChange={(e) => setProgress(Number(e.target.value))}
          />
        </label>
        <label>
          Collected eyes: {eyes} / 12
          <input
            aria-label="Demo collected eyes"
            type="range"
            min="0"
            max="12"
            value={eyes}
            onChange={(e) => setEyes(Number(e.target.value))}
          />
        </label>
        <label>
          Visual intensity
          <select value={style} onChange={(e) => setStyle(e.target.value)}>
            <option>Subtle</option>
            <option>Balanced</option>
            <option>Expressive</option>
          </select>
        </label>
        <label>
          Resume item
          <select
            value={variant}
            onChange={(e) => setVariant(e.target.value as "sword" | "book")}
          >
            <option value="sword">Diamond sword</option>
            <option value="book">Enchanted book</option>
          </select>
        </label>
        <button className="button secondary" onClick={() => setActive(!active)}>
          {active ? "Deactivate" : "Activate"} portal
        </button>
        <button
          className="button secondary"
          onClick={() => {
            setEyes(0);
            setProgress(0);
            setActive(false);
            setMessage("");
          }}
        >
          Reset demo
        </button>
      </div>
      <div
        className="playground-panel"
        style={{
          background: [
            "#284b36",
            "#203a2c",
            "#363c36",
            "#25313b",
            "#203f34",
            "#3d2e41",
            "#192c29",
          ][biome],
          borderWidth:
            style === "Expressive" ? 4 : style === "Balanced" ? 2 : 1,
        }}
      >
        <span className="eyebrow">
          {biomeNames[biome]} · {style}
        </span>
        <div
          className="demo-biome"
          style={{
            filter: `brightness(${1 - progress / 140}) hue-rotate(${progress}deg)`,
            backgroundPosition: `center ${75 - progress / 3}%`,
          }}
        />
        <div
          className="xp"
          role="progressbar"
          aria-label="Demo exploration"
          aria-valuenow={progress}
          aria-valuemin={0}
          aria-valuemax={100}
        >
          <div style={{ transform: `scaleX(${progress / 100})` }} />
        </div>
        <Portal eyes={eyes} active={active} />
        <ResumeItem
          variant={variant}
          simulate
          onSimulate={() =>
            setMessage(
              "Advancement Made! Simulated PDF request. No file downloaded and no analytics recorded.",
            )
          }
        />
        <button
          className="text-link"
          onClick={() =>
            setMessage("Advancement Made! Eye Spy — demonstration only.")
          }
        >
          Preview advancement notification
        </button>
        <p
          role="status"
          className="notice"
          style={{ display: message ? "block" : "none" }}
        >
          {message}
        </p>
      </div>
      <ProjectGrid
        projects={projects.slice(0, 2)}
        onDiscover={(name) => setMessage(`Project discovered: ${name}`)}
      />
    </div>
  );
}
