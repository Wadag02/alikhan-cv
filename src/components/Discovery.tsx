"use client";
import { useEffect, useState } from "react";
import { PixelIcon } from "./PixelIcon";
export function Discovery({ name }: { name: string }) {
  const [show, setShow] = useState(false);
  useEffect(() => {
    try {
      if (sessionStorage.getItem(`discovered:${name}`)) return;
      sessionStorage.setItem(`discovered:${name}`, "1");
    } catch {}
    const start = setTimeout(() => setShow(true), 100);
    const timer = setTimeout(() => setShow(false), 3600);
    return () => {
      clearTimeout(start);
      clearTimeout(timer);
    };
  }, [name]);
  return (
    <div role="status" className={`achievement-toast ${show ? "visible" : ""}`}>
      <PixelIcon name="gem" />
      <div>
        <span>ADVANCEMENT MADE!</span>
        <p>Project discovered: {name}</p>
      </div>
    </div>
  );
}
