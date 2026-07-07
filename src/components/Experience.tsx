"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { WORLDS, WorldId } from "@/data/worlds";
import Scene from "@/components/scene/Scene";
import Boot from "@/components/ui/Boot";
import HUD from "@/components/ui/HUD";
import WorldOverlay from "@/components/ui/WorldOverlay";
import { useEasterEggs } from "@/hooks/useEasterEggs";

export type Phase = "boot" | "intro" | "explore";

export default function Experience() {
  const [phase, setPhase] = useState<Phase>("boot");
  const [focused, setFocused] = useState<WorldId | null>(null);
  const [hovered, setHovered] = useState<WorldId | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const announce = useCallback((msg: string) => {
    setToast(msg);
    if (toastTimer.current) clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(null), 4200);
  }, []);

  useEasterEggs(announce);

  const focus = useCallback(
    (id: WorldId | null) => {
      if (phase !== "explore") return;
      setFocused(id);
      setHovered(null);
    },
    [phase]
  );

  // ESC returns to orbit
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setFocused(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // Scroll = travel between worlds (no traditional scrolling)
  const wheelLock = useRef(0);
  useEffect(() => {
    const onWheel = (e: WheelEvent) => {
      if (phase !== "explore") return;
      // Let panels scroll normally
      if ((e.target as HTMLElement)?.closest?.(".panel-scroll")) return;
      const now = Date.now();
      if (now - wheelLock.current < 1400) return;
      if (Math.abs(e.deltaY) < 24) return;
      wheelLock.current = now;
      const dir = e.deltaY > 0 ? 1 : -1;
      setFocused((cur) => {
        const idx = cur ? WORLDS.findIndex((w) => w.id === cur) : -1;
        const next = (idx + dir + WORLDS.length) % WORLDS.length;
        return WORLDS[next].id;
      });
    };
    window.addEventListener("wheel", onWheel, { passive: true });
    return () => window.removeEventListener("wheel", onWheel);
  }, [phase]);

  return (
    <div className="fixed inset-0 bg-[#050506]">
      <Canvas
        dpr={[1, 1.75]}
        camera={{ position: [0, 3, 90], fov: 50, near: 0.1, far: 400 }}
        gl={{ antialias: true, powerPreference: "high-performance" }}
      >
        <Scene
          phase={phase}
          focused={focused}
          hovered={hovered}
          onHover={setHovered}
          onFocus={focus}
          onIntroDone={() => setPhase("explore")}
        />
      </Canvas>

      {/* UI layers */}
      {phase === "boot" && <Boot onEnter={() => setPhase("intro")} />}
      {phase === "explore" && (
        <HUD focused={focused} hovered={hovered} onNavigate={focus} />
      )}
      {phase === "explore" && focused && (
        <WorldOverlay
          key={focused}
          worldId={focused}
          onClose={() => focus(null)}
          onNavigate={focus}
          announce={announce}
        />
      )}

      {/* Toast / achievement */}
      {toast && (
        <div className="pointer-events-none fixed bottom-24 left-1/2 z-50 -translate-x-1/2">
          <div className="corner-frame holo-panel relative px-6 py-3">
            <p className="hud-label hud-accent">{toast}</p>
          </div>
        </div>
      )}

      {/* Film grain vignette */}
      <div
        className="pointer-events-none fixed inset-0 z-40"
        style={{
          background:
            "radial-gradient(ellipse at center, transparent 55%, rgba(0,0,0,0.55) 100%)",
        }}
      />
    </div>
  );
}
