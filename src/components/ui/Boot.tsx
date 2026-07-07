"use client";

import { useEffect, useState } from "react";
import { IDENTITY } from "@/data/worlds";

const BOOT_LINES = [
  "ESTABLISHING UPLINK",
  "CALIBRATING STAR CHARTS",
  "LOADING 9 WORLDS",
  "WAKING THE CORE",
  "UNIVERSE READY",
];

export default function Boot({ onEnter }: { onEnter: () => void }) {
  const [lines, setLines] = useState(0);
  const [ready, setReady] = useState(false);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    if (lines < BOOT_LINES.length) {
      const t = setTimeout(() => setLines((l) => l + 1), 350);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => setReady(true), 300);
    return () => clearTimeout(t);
  }, [lines]);

  const enter = () => {
    setLeaving(true);
    setTimeout(onEnter, 700);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#050506] transition-opacity duration-700"
      style={{ opacity: leaving ? 0 : 1 }}
    >
      {/* boot log */}
      <div className="absolute left-8 top-8 space-y-1.5">
        {BOOT_LINES.slice(0, lines).map((l, i) => (
          <p key={l} className="hud-label rise" style={{ animationDelay: "0s" }}>
            <span className="hud-accent">▸</span> {l}
            {i === lines - 1 && lines < BOOT_LINES.length && (
              <span className="blink"> _</span>
            )}
          </p>
        ))}
      </div>

      <div className="flex flex-col items-center px-6 text-center">
        <p className="hud-label track-in mb-6">PORTFOLIO UNIVERSE // EST. MMXXVI</p>
        <h1 className="h-display text-5xl leading-none tracking-tight text-ink sm:text-7xl md:text-8xl">
          {IDENTITY.name.toUpperCase()}
        </h1>
        <div className="holo-divider my-8 w-48" />
        <p className="hud-label" style={{ letterSpacing: "0.5em" }}>
          A UNIVERSE, NOT A PORTFOLIO
        </p>

        <div className="mt-16 h-14">
          {ready && (
            <button
              onClick={enter}
              className="group rise relative px-10 py-4"
              aria-label="Enter the universe"
            >
              <span className="absolute inset-0 border border-[rgba(255,209,0,0.4)] transition-all duration-300 group-hover:border-[rgba(255,209,0,0.9)] group-hover:shadow-[0_0_40px_rgba(255,209,0,0.15)]" />
              <span className="absolute inset-0 pulse-ring border border-[rgba(255,209,0,0.25)]" />
              <span className="hud-label relative text-[11px] text-ink transition-colors group-hover:text-[#FFD100]">
                ENTER THE UNIVERSE
              </span>
            </button>
          )}
        </div>
      </div>

      <p className="hud-label absolute bottom-8" style={{ opacity: 0.4 }}>
        HEADPHONES OPTIONAL · CURIOSITY REQUIRED
      </p>
    </div>
  );
}
