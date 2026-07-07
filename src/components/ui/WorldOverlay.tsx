"use client";

import { useEffect, useState } from "react";
import {
  WORLDS,
  WORLD_MAP,
  WorldId,
  PROJECTS,
  Project,
  SKILL_SYSTEMS,
  TIMELINE,
  LEADERSHIP_ROLES,
  ACHIEVEMENTS,
  EDUCATION,
  IDENTITY,
} from "@/data/worlds";

interface WorldOverlayProps {
  worldId: WorldId;
  onClose: () => void;
  onNavigate: (id: WorldId) => void;
  announce: (msg: string) => void;
}

export default function WorldOverlay({
  worldId,
  onClose,
  onNavigate,
  announce,
}: WorldOverlayProps) {
  const world = WORLD_MAP[worldId];
  const [visible, setVisible] = useState(false);

  // let the camera flight land before the panel materializes
  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 1100);
    return () => clearTimeout(t);
  }, []);

  const idx = WORLDS.findIndex((w) => w.id === worldId);
  const prev = WORLDS[(idx - 1 + WORLDS.length) % WORLDS.length];
  const next = WORLDS[(idx + 1) % WORLDS.length];

  return (
    <div
      className="pointer-events-none fixed inset-0 z-30 flex items-end justify-end md:items-stretch"
      style={{
        opacity: visible ? 1 : 0,
        transition: "opacity 0.8s cubic-bezier(0.22,1,0.36,1)",
      }}
    >
      <aside
        className="pointer-events-auto relative flex h-[62vh] w-full flex-col md:h-full md:w-[46%] lg:w-[42%] xl:w-[38%]"
        style={{
          transform: visible ? "translateX(0)" : "translateX(40px)",
          transition: "transform 0.9s cubic-bezier(0.22,1,0.36,1)",
        }}
      >
        <div className="holo-panel relative m-3 flex min-h-0 flex-1 flex-col md:m-6">
          {/* header */}
          <header className="flex items-start justify-between px-7 pb-5 pt-7">
            <div>
              <p className="hud-label" style={{ color: world.glow, fontSize: 9 }}>
                SECTOR {String(idx + 1).padStart(2, "0")} / 09 · {world.name}
              </p>
              <h2 className="h-display mt-2 text-3xl text-ink md:text-4xl">
                {world.designation}
              </h2>
              <p className="mt-2 text-sm text-[#8a8a8a]">{world.tagline}</p>
            </div>
            <button
              onClick={onClose}
              className="hud-label mt-1 shrink-0 border border-[rgba(255,255,255,0.12)] px-3 py-2 transition-colors hover:border-[rgba(255,209,0,0.6)] hover:text-[#FFD100]"
              style={{ fontSize: 9 }}
            >
              ✕ ORBIT
            </button>
          </header>
          <div className="holo-divider mx-7" />

          {/* body */}
          <div className="panel-scroll relative min-h-0 flex-1 px-7 py-6">
            <WorldContent worldId={worldId} onNavigate={onNavigate} announce={announce} />
          </div>

          {/* footer travel controls */}
          <footer className="flex items-center justify-between border-t border-[rgba(255,255,255,0.06)] px-7 py-4">
            <button
              onClick={() => onNavigate(prev.id)}
              className="hud-label transition-colors hover:text-[#FFD100]"
              style={{ fontSize: 9 }}
            >
              ← {prev.designation}
            </button>
            <span className="hud-label" style={{ fontSize: 8, opacity: 0.35 }}>
              TRAVEL
            </span>
            <button
              onClick={() => onNavigate(next.id)}
              className="hud-label transition-colors hover:text-[#FFD100]"
              style={{ fontSize: 9 }}
            >
              {next.designation} →
            </button>
          </footer>
        </div>
      </aside>
    </div>
  );
}

/* ------------------------------------------------------------------ */

function Stagger({
  children,
  i,
}: {
  children: React.ReactNode;
  i: number;
}) {
  return (
    <div className="rise" style={{ animationDelay: `${0.15 + i * 0.09}s` }}>
      {children}
    </div>
  );
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="hud-label mb-3 mt-8 first:mt-0" style={{ fontSize: 9 }}>
      <span className="hud-accent">◆</span> {children}
    </p>
  );
}

function WorldContent({
  worldId,
  onNavigate,
  announce,
}: {
  worldId: WorldId;
  onNavigate: (id: WorldId) => void;
  announce: (msg: string) => void;
}) {
  switch (worldId) {
    case "home":
      return <HomeContent onNavigate={onNavigate} />;
    case "journey":
      return <JourneyContent />;
    case "projects":
      return <ProjectsContent />;
    case "skills":
      return <SkillsContent />;
    case "education":
      return <EducationContent />;
    case "experience":
      return <ExperienceContent />;
    case "leadership":
      return <LeadershipContent />;
    case "achievements":
      return <AchievementsContent />;
    case "contact":
      return <ContactContent announce={announce} />;
  }
}

/* ---------------------------- HOME -------------------------------- */

function HomeContent({ onNavigate }: { onNavigate: (id: WorldId) => void }) {
  return (
    <div>
      <Stagger i={0}>
        <p className="text-[15px] leading-8 text-[#c9c7c1]">
          I&apos;m <span className="text-ink">Hriday Jain</span> — a software
          engineer and builder studying Information Technology at TSEC, Mumbai.
          I design and ship AI products, lead teams, and treat every project
          like a world worth building properly.
        </p>
      </Stagger>

      <Stagger i={1}>
        <SectionLabel>IDENTITY MATRIX</SectionLabel>
        <div className="flex flex-wrap gap-2">
          {IDENTITY.roles.map((r) => (
            <span
              key={r}
              className="hud-label border border-[rgba(255,255,255,0.1)] px-3 py-1.5"
              style={{ fontSize: 9, letterSpacing: "0.18em" }}
            >
              {r}
            </span>
          ))}
        </div>
      </Stagger>

      <Stagger i={2}>
        <SectionLabel>MISSION STATEMENT</SectionLabel>
        <p className="border-l border-[rgba(255,209,0,0.5)] pl-4 text-sm leading-7 text-[#a8a6a0]">
          {IDENTITY.mission}
        </p>
      </Stagger>

      <Stagger i={3}>
        <SectionLabel>QUICK JUMPS</SectionLabel>
        <div className="grid grid-cols-2 gap-2">
          {(
            [
              ["projects", "SEE THE FORGE"],
              ["journey", "READ THE TIMELINE"],
              ["skills", "SCAN THE TECH"],
              ["contact", "OPEN A CHANNEL"],
            ] as [WorldId, string][]
          ).map(([id, label]) => (
            <button
              key={id}
              onClick={() => onNavigate(id)}
              className="hud-label group border border-[rgba(255,255,255,0.1)] px-4 py-3 text-left transition-all hover:border-[rgba(255,209,0,0.6)]"
              style={{ fontSize: 9 }}
            >
              <span className="transition-colors group-hover:text-[#FFD100]">
                {label} →
              </span>
            </button>
          ))}
        </div>
      </Stagger>
    </div>
  );
}

/* --------------------------- JOURNEY ------------------------------ */

function JourneyContent() {
  return (
    <div className="relative">
      <div
        className="absolute bottom-2 left-[5px] top-2 w-px"
        style={{
          background:
            "linear-gradient(180deg, rgba(255,209,0,0.7), rgba(154,134,255,0.4), transparent)",
        }}
      />
      <div className="space-y-8">
        {TIMELINE.map((node, i) => (
          <Stagger key={node.era} i={i}>
            <div className="relative pl-8">
              <span
                className="absolute left-0 top-1 block h-[11px] w-[11px] rounded-full border"
                style={{
                  borderColor: "#FFD100",
                  background: i === TIMELINE.length - 1 ? "#FFD100" : "#0a0a0b",
                  boxShadow: "0 0 12px rgba(255,209,0,0.5)",
                }}
              />
              <p className="hud-label hud-accent" style={{ fontSize: 8 }}>
                {node.era}
              </p>
              <h3 className="h-display mt-1 text-lg text-ink">{node.title}</h3>
              <p className="mt-1.5 text-sm leading-7 text-[#a8a6a0]">
                {node.detail}
              </p>
            </div>
          </Stagger>
        ))}
      </div>
    </div>
  );
}

/* --------------------------- PROJECTS ----------------------------- */

function ProjectsContent() {
  const [open, setOpen] = useState<Project | null>(null);

  if (open) {
    return (
      <div>
        <button
          onClick={() => setOpen(null)}
          className="hud-label mb-6 transition-colors hover:text-[#FFD100]"
          style={{ fontSize: 9 }}
        >
          ← ALL MOONS
        </button>
        <Stagger i={0}>
          <p className="hud-label hud-accent" style={{ fontSize: 9 }}>
            MOON · {open.codename}
          </p>
          <h3 className="h-display mt-2 text-3xl text-ink">{open.name}</h3>
          <p className="mt-1 text-sm italic text-[#8a8a8a]">{open.environment}</p>
        </Stagger>
        <Stagger i={1}>
          <SectionLabel>MISSION BRIEF</SectionLabel>
          <p className="text-sm leading-7 text-[#c9c7c1]">{open.summary}</p>
        </Stagger>
        <Stagger i={2}>
          <SectionLabel>POWERED BY</SectionLabel>
          <div className="flex flex-wrap gap-2">
            {open.stack.map((s) => (
              <span
                key={s}
                className="hud-label border border-[rgba(255,209,0,0.25)] px-3 py-1.5 text-[#FFD100]"
                style={{ fontSize: 9 }}
              >
                {s}
              </span>
            ))}
          </div>
        </Stagger>
        <Stagger i={3}>
          <SectionLabel>SIGNAL HIGHLIGHTS</SectionLabel>
          <ul className="space-y-2.5">
            {open.highlights.map((h) => (
              <li key={h} className="flex gap-3 text-sm leading-6 text-[#a8a6a0]">
                <span className="hud-accent mt-0.5">▸</span>
                {h}
              </li>
            ))}
          </ul>
        </Stagger>
        <Stagger i={4}>
          <SectionLabel>UPLINKS</SectionLabel>
          <div className="flex gap-2">
            {open.github && (
              <a
                href={open.github}
                target="_blank"
                rel="noreferrer"
                className="hud-label border border-[rgba(255,255,255,0.12)] px-4 py-2.5 transition-colors hover:border-[rgba(255,209,0,0.6)] hover:text-[#FFD100]"
                style={{ fontSize: 9 }}
              >
                GITHUB ↗
              </a>
            )}
            {open.live && (
              <a
                href={open.live}
                target="_blank"
                rel="noreferrer"
                className="hud-label border border-[rgba(255,209,0,0.4)] px-4 py-2.5 text-[#FFD100] transition-colors hover:bg-[rgba(255,209,0,0.08)]"
                style={{ fontSize: 9 }}
              >
                LIVE TRANSMISSION ↗
              </a>
            )}
          </div>
        </Stagger>
      </div>
    );
  }

  return (
    <div>
      <Stagger i={0}>
        <p className="text-sm leading-7 text-[#a8a6a0]">
          Five moons orbit the Forge — each one a project conceived, built and
          shipped from scratch. Select a moon to land on it.
        </p>
      </Stagger>
      <div className="mt-6 space-y-2.5">
        {PROJECTS.map((p, i) => (
          <Stagger key={p.id} i={i + 1}>
            <button
              onClick={() => setOpen(p)}
              className="group flex w-full items-center justify-between border border-[rgba(255,255,255,0.08)] px-5 py-4 text-left transition-all duration-300 hover:border-[rgba(255,209,0,0.5)] hover:bg-[rgba(255,209,0,0.03)]"
            >
              <div>
                <p className="hud-label" style={{ fontSize: 8, opacity: 0.55 }}>
                  MOON {String(i + 1).padStart(2, "0")} · {p.codename}
                </p>
                <h3 className="h-display mt-1 text-lg text-ink transition-colors group-hover:text-[#FFEE32]">
                  {p.name}
                </h3>
              </div>
              <span className="hud-label opacity-0 transition-opacity group-hover:opacity-100">
                LAND →
              </span>
            </button>
          </Stagger>
        ))}
      </div>
    </div>
  );
}

/* ---------------------------- SKILLS ------------------------------ */

function SkillsContent() {
  return (
    <div>
      <Stagger i={0}>
        <p className="text-sm leading-7 text-[#a8a6a0]">
          No progress bars here. These are the systems that keep this universe
          running — and what powers each of them.
        </p>
      </Stagger>
      <div className="mt-6 space-y-7">
        {SKILL_SYSTEMS.map((sys, i) => (
          <Stagger key={sys.system} i={i + 1}>
            <div className="flex items-center gap-3">
              <span
                className="h-2 w-2 rounded-full"
                style={{ background: sys.color, boxShadow: `0 0 10px ${sys.color}` }}
              />
              <p className="hud-label" style={{ fontSize: 10, color: sys.color }}>
                {sys.system}
              </p>
              <span className="h-px flex-1 bg-[rgba(255,255,255,0.07)]" />
            </div>
            <div className="mt-3 flex flex-wrap gap-2 pl-5">
              {sys.skills.map((s) => (
                <span
                  key={s}
                  className="border border-[rgba(255,255,255,0.1)] px-3 py-1.5 text-xs tracking-wide text-[#c9c7c1] transition-colors hover:border-[rgba(255,209,0,0.5)] hover:text-[#FFEE32]"
                >
                  {s}
                </span>
              ))}
            </div>
          </Stagger>
        ))}
      </div>
    </div>
  );
}

/* --------------------------- EDUCATION ---------------------------- */

function EducationContent() {
  return (
    <div>
      <Stagger i={0}>
        <SectionLabel>PRIMARY INSTITUTION</SectionLabel>
        <h3 className="h-display text-2xl text-ink">{EDUCATION.college}</h3>
        <p className="mt-1 text-sm text-[#8a8a8a]">{EDUCATION.location}</p>
      </Stagger>
      <Stagger i={1}>
        <SectionLabel>ACTIVE PROGRAM</SectionLabel>
        <p className="border-l border-[rgba(125,255,184,0.5)] pl-4 text-[15px] leading-7 text-[#c9c7c1]">
          {EDUCATION.degree}
        </p>
      </Stagger>
      <Stagger i={2}>
        <SectionLabel>HOLOGRAPHIC LIBRARY · FOCUS AREAS</SectionLabel>
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          {EDUCATION.focus.map((f) => (
            <div
              key={f}
              className="border border-[rgba(255,255,255,0.08)] px-4 py-3 text-sm text-[#a8a6a0] transition-colors hover:border-[rgba(125,255,184,0.4)]"
            >
              {f}
            </div>
          ))}
        </div>
      </Stagger>
      <Stagger i={3}>
        <SectionLabel>BEYOND THE SYLLABUS</SectionLabel>
        <p className="text-sm leading-7 text-[#a8a6a0]">
          The real education happened in CodeCell rooms, hackathon halls and
          council meetings — building things the syllabus never asked for.
        </p>
      </Stagger>
    </div>
  );
}

/* -------------------------- EXPERIENCE ---------------------------- */

const EXPERIENCE_ENTRIES = [
  {
    role: "Client Work — Arte Jewels",
    detail:
      "Designed and shipped a premium e-commerce experience for a jewellery brand — from brand language to deployed product.",
    tags: ["React", "Node.js", "UI/UX"],
  },
  {
    role: "CodeCell — Builder & Member",
    detail:
      "Ran workshops and hackathons; helped more students go from tutorial-watchers to shippers.",
    tags: ["Community", "Mentoring"],
  },
  {
    role: "Hackathon Circuit",
    detail:
      "Repeated tours of duty in 24–36 hour builds — FinSecAI and SafeSpaces class prototypes under real deadlines.",
    tags: ["Python", "AI", "Prototyping"],
  },
];

function ExperienceContent() {
  return (
    <div>
      <Stagger i={0}>
        <p className="text-sm leading-7 text-[#a8a6a0]">
          Every building in this district is a place where the work was real —
          real users, real deadlines, real consequences.
        </p>
      </Stagger>
      <div className="mt-6 space-y-5">
        {EXPERIENCE_ENTRIES.map((e, i) => (
          <Stagger key={e.role} i={i + 1}>
            <div className="border border-[rgba(255,255,255,0.08)] p-5 transition-colors hover:border-[rgba(255,157,245,0.4)]">
              <h3 className="h-display text-base text-ink">{e.role}</h3>
              <p className="mt-2 text-sm leading-7 text-[#a8a6a0]">{e.detail}</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {e.tags.map((t) => (
                  <span key={t} className="hud-label" style={{ fontSize: 8, color: "#ff9df5" }}>
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </Stagger>
        ))}
      </div>
    </div>
  );
}

/* -------------------------- LEADERSHIP ---------------------------- */

function LeadershipContent() {
  return (
    <div>
      <Stagger i={0}>
        <p className="text-sm leading-7 text-[#a8a6a0]">
          The council hall of Atlas. Four seats held, each one a different way
          of moving people toward something bigger.
        </p>
      </Stagger>
      <div className="mt-6 space-y-5">
        {LEADERSHIP_ROLES.map((r, i) => (
          <Stagger key={r.role} i={i + 1}>
            <div className="group border border-[rgba(255,255,255,0.08)] p-5 transition-colors hover:border-[rgba(255,182,72,0.45)]">
              <div className="flex items-center justify-between">
                <h3 className="h-display text-base text-ink">{r.role}</h3>
                <span
                  className="hud-label border border-[rgba(255,182,72,0.35)] px-2 py-1"
                  style={{ fontSize: 8, color: "#ffb648" }}
                >
                  {r.stats}
                </span>
              </div>
              <p className="hud-label mt-1" style={{ fontSize: 8, opacity: 0.55 }}>
                {r.org.toUpperCase()}
              </p>
              <p className="mt-3 text-sm leading-7 text-[#a8a6a0]">{r.impact}</p>
            </div>
          </Stagger>
        ))}
      </div>
    </div>
  );
}

/* ------------------------- ACHIEVEMENTS ---------------------------- */

function AchievementsContent() {
  return (
    <div>
      <Stagger i={0}>
        <p className="text-sm leading-7 text-[#a8a6a0]">
          The Hall of Fame. Each trophy in orbit above Halo marks a moment
          worth keeping.
        </p>
      </Stagger>
      <div className="mt-6 grid grid-cols-1 gap-3">
        {ACHIEVEMENTS.map((a, i) => (
          <Stagger key={a.title} i={i + 1}>
            <div className="flex gap-4 border border-[rgba(255,255,255,0.08)] p-5 transition-colors hover:border-[rgba(255,238,50,0.45)]">
              <span
                className="h-display mt-0.5 text-xl"
                style={{ color: "#FFEE32", textShadow: "0 0 18px rgba(255,238,50,0.6)" }}
              >
                ✦
              </span>
              <div>
                <h3 className="h-display text-base text-ink">{a.title}</h3>
                <p className="mt-1.5 text-sm leading-7 text-[#a8a6a0]">{a.detail}</p>
              </div>
            </div>
          </Stagger>
        ))}
      </div>
    </div>
  );
}

/* ---------------------------- CONTACT ------------------------------ */

function ContactContent({ announce }: { announce: (msg: string) => void }) {
  const [from, setFrom] = useState("");
  const [msg, setMsg] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "sent">("idle");

  const transmit = () => {
    if (!msg.trim()) return;
    setState("sending");
    setTimeout(() => {
      setState("sent");
      announce("TRANSMISSION RECEIVED · SIGNAL LOCKED");
      window.location.href = `mailto:${IDENTITY.email}?subject=${encodeURIComponent(
        `Transmission from ${from || "an explorer"}`
      )}&body=${encodeURIComponent(msg)}`;
    }, 1800);
  };

  if (state === "sent") {
    return (
      <div className="flex h-full flex-col items-center justify-center py-16 text-center">
        <span
          className="h-display text-4xl"
          style={{ color: "#7ddcff", textShadow: "0 0 30px rgba(125,220,255,0.7)" }}
        >
          ⟡
        </span>
        <h3 className="h-display mt-6 text-2xl text-ink">SIGNAL AWAY</h3>
        <p className="mt-3 max-w-xs text-sm leading-7 text-[#a8a6a0]">
          Your transmission is crossing space. Expect a response from this
          sector soon.
        </p>
        <button
          onClick={() => {
            setState("idle");
            setMsg("");
          }}
          className="hud-label mt-8 border border-[rgba(255,255,255,0.12)] px-5 py-3 transition-colors hover:border-[rgba(125,220,255,0.6)]"
          style={{ fontSize: 9 }}
        >
          SEND ANOTHER
        </button>
      </div>
    );
  }

  return (
    <div style={{ opacity: state === "sending" ? 0.4 : 1, transition: "opacity 1.5s" }}>
      <Stagger i={0}>
        <p className="text-sm leading-7 text-[#a8a6a0]">
          You&apos;ve reached the Signal comm station — the only structure in
          this universe built to talk back. Compose a transmission.
        </p>
      </Stagger>
      <Stagger i={1}>
        <SectionLabel>CALLSIGN</SectionLabel>
        <input
          value={from}
          onChange={(e) => setFrom(e.target.value)}
          placeholder="Your name / organization"
          className="w-full border border-[rgba(255,255,255,0.1)] bg-transparent px-4 py-3 text-sm text-ink outline-none transition-colors placeholder:text-[#4d4d4d] focus:border-[rgba(125,220,255,0.6)]"
        />
      </Stagger>
      <Stagger i={2}>
        <SectionLabel>MESSAGE PAYLOAD</SectionLabel>
        <textarea
          value={msg}
          onChange={(e) => setMsg(e.target.value)}
          rows={5}
          placeholder="Type your transmission…"
          className="w-full resize-none border border-[rgba(255,255,255,0.1)] bg-transparent px-4 py-3 text-sm leading-6 text-ink outline-none transition-colors placeholder:text-[#4d4d4d] focus:border-[rgba(125,220,255,0.6)]"
        />
      </Stagger>
      <Stagger i={3}>
        <button
          onClick={transmit}
          disabled={state === "sending" || !msg.trim()}
          className="hud-label mt-4 w-full border border-[rgba(125,220,255,0.5)] py-4 text-[#7ddcff] transition-all hover:bg-[rgba(125,220,255,0.06)] disabled:opacity-40"
          style={{ fontSize: 10 }}
        >
          {state === "sending" ? "TRANSMITTING ▸▸▸" : "TRANSMIT INTO SPACE ⟶"}
        </button>
        <div className="mt-6 flex justify-center gap-6">
          <a
            href={IDENTITY.github}
            target="_blank"
            rel="noreferrer"
            className="hud-label transition-colors hover:text-[#FFD100]"
            style={{ fontSize: 9 }}
          >
            GITHUB ↗
          </a>
          <a
            href={IDENTITY.linkedin}
            target="_blank"
            rel="noreferrer"
            className="hud-label transition-colors hover:text-[#FFD100]"
            style={{ fontSize: 9 }}
          >
            LINKEDIN ↗
          </a>
          <a
            href={`mailto:${IDENTITY.email}`}
            className="hud-label transition-colors hover:text-[#FFD100]"
            style={{ fontSize: 9 }}
          >
            DIRECT LINE ↗
          </a>
        </div>
      </Stagger>
    </div>
  );
}
