"use client";
import { PixelIcon } from "./PixelIcon";
const slots = [
  [1, 0],
  [2, 0],
  [3, 0],
  [4, 1],
  [4, 2],
  [4, 3],
  [3, 4],
  [2, 4],
  [1, 4],
  [0, 3],
  [0, 2],
  [0, 1],
];
export function Portal({
  eyes = 0,
  active = false,
}: {
  eyes?: number;
  active?: boolean;
}) {
  return (
    <div
      className={`portal-scene ${active ? "portal-active" : ""}`}
      role="img"
      aria-label={`Twelve-slot portal${active ? ", illuminated" : ", waiting"}. ${eyes} exploration eyes collected.`}
    >
      <div className="portal-floor" />
      <div className="portal">
        <div className="portal-surface">
          <i />
          <i />
          <i />
          <i />
          <i />
          <i />
        </div>
        {slots.map(([x, y], i) => (
          <div
            key={i}
            className={`portal-slot ${i < eyes ? "collected" : ""}`}
            style={{
              left: `${x * 20}%`,
              top: `${y * 20}%`,
              transitionDelay: `${i * 70}ms`,
            }}
          >
            <PixelIcon name="eye" />
          </div>
        ))}
      </div>
      <div className="portal-glow" />
    </div>
  );
}
