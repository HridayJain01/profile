"use client";

import { WORLDS, WORLD_MAP, WorldId, IDENTITY } from "@/data/worlds";

interface HUDProps {
  focused: WorldId | null;
  hovered: WorldId | null;
  onNavigate: (id: WorldId | null) => void;
}

export default function HUD({ focused, hovered, onNavigate }: HUDProps) {
  const active = focused ?? hovered;

  return (
    <>
      {/* top-left identity */}
      <div className="rise fixed left-6 top-6 z-30 md:left-8 md:top-8">
        <button
          onClick={() => onNavigate(null)}
          className="text-left"
          aria-label="Return to orbit"
        >
          <p className="h-display text-sm tracking-[0.18em] text-ink">
            HRIDAY JAIN
          </p>
          <p className="hud-label mt-1" style={{ fontSize: 8 }}>
            SOFTWARE ENGINEER · BUILDER · AI
          </p>
        </button>
      </div>

      {/* right star map nav */}
      <nav className="rise fixed right-6 top-1/2 z-30 hidden -translate-y-1/2 md:block md:right-8">
        <ul className="space-y-3 text-right">
          {WORLDS.map((w) => {
            const on = active === w.id;
            return (
              <li key={w.id}>
                <button
                  onClick={() => onNavigate(w.id)}
                  className="group flex w-full items-center justify-end gap-3"
                >
                  <span
                    className="hud-label transition-all duration-300"
                    style={{
                      color: on ? w.glow : undefined,
                      opacity: on ? 1 : 0.45,
                      fontSize: 9,
                    }}
                  >
                    {w.designation}
                  </span>
                  <span
                    className="h-px transition-all duration-300"
                    style={{
                      width: on ? 28 : 12,
                      background: on ? w.glow : "#4d4d4d",
                    }}
                  />
                </button>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* bottom status bar */}
      <div className="rise fixed bottom-6 left-6 right-6 z-30 flex items-end justify-between md:bottom-8 md:left-8 md:right-8">
        <div>
          <p className="hud-label" style={{ fontSize: 8, opacity: 0.5 }}>
            CURRENT SECTOR
          </p>
          <p className="hud-label mt-1 text-ink" style={{ opacity: 0.9 }}>
            {focused ? (
              <>
                <span style={{ color: WORLD_MAP[focused].glow }}>
                  {WORLD_MAP[focused].name}
                </span>{" "}
                · {WORLD_MAP[focused].designation}
              </>
            ) : (
              "OPEN SPACE · ORBIT VIEW"
            )}
          </p>
        </div>

        <p className="hud-label hidden text-center sm:block" style={{ opacity: 0.4 }}>
          {focused
            ? "SCROLL TO TRAVEL · ESC TO RETURN TO ORBIT"
            : "CLICK A WORLD TO LAND · SCROLL TO TRAVEL"}
        </p>

        <a
          href={`mailto:${IDENTITY.email}`}
          className="hud-label transition-colors hover:text-[#FFD100]"
          style={{ opacity: 0.7 }}
        >
          OPEN CHANNEL ↗
        </a>
      </div>
    </>
  );
}
