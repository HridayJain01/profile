"use client";

import dynamic from "next/dynamic";

const Experience = dynamic(() => import("@/components/Experience"), {
  ssr: false,
  loading: () => (
    <div className="fixed inset-0 grid place-items-center bg-[#0a0a0b]">
      <span className="hud-label blink">INITIALIZING UNIVERSE</span>
    </div>
  ),
});

export default function Home() {
  return <Experience />;
}
