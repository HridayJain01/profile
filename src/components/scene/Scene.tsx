"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import { Stars, Sparkles, Line } from "@react-three/drei";
import {
  EffectComposer,
  Bloom,
  Vignette,
} from "@react-three/postprocessing";
import { WORLDS, WorldId } from "@/data/worlds";
import type { Phase } from "@/components/Experience";
import Planet from "./Planet";
import CameraRig from "./CameraRig";
import { makeGlowMaterial } from "./materials";

interface SceneProps {
  phase: Phase;
  focused: WorldId | null;
  hovered: WorldId | null;
  onHover: (id: WorldId | null) => void;
  onFocus: (id: WorldId | null) => void;
  onIntroDone: () => void;
}

export default function Scene({
  phase,
  focused,
  hovered,
  onHover,
  onFocus,
  onIntroDone,
}: SceneProps) {
  return (
    <>
      <color attach="background" args={["#050506"]} />
      <fog attach="fog" args={["#050506", 40, 160]} />

      <ambientLight intensity={0.25} />
      <directionalLight position={[20, 18, 10]} intensity={0.6} color="#cfd6ff" />

      <StarLayers phase={phase} />
      <Nebula />
      <Sparkles
        count={140}
        scale={[42, 18, 42]}
        size={2.2}
        speed={0.25}
        opacity={0.5}
        color="#ffe9a3"
      />

      <Core />
      <ConstellationLinks hovered={hovered} focused={focused} />

      {WORLDS.map((world) => (
        <Planet
          key={world.id}
          world={world}
          focused={focused}
          hovered={hovered === world.id}
          interactive={phase === "explore"}
          onHover={onHover}
          onFocus={onFocus}
        />
      ))}

      <CameraRig phase={phase} focused={focused} onIntroDone={onIntroDone} />

      <EffectComposer>
        <Bloom
          intensity={0.5}
          luminanceThreshold={0.3}
          luminanceSmoothing={0.7}
          mipmapBlur
        />
        <Vignette eskil={false} offset={0.18} darkness={0.85} />
      </EffectComposer>
    </>
  );
}

/* ------------------------------------------------------------------ */
/* Deep-space star layers — parallax rotation, hyperdrive-aware        */
/* ------------------------------------------------------------------ */

function StarLayers({ phase }: { phase: Phase }) {
  const near = useRef<THREE.Group>(null);
  const far = useRef<THREE.Group>(null);
  const speed = useRef(1);

  useEffect(() => {
    const boost = () => {
      speed.current = 30;
      setTimeout(() => (speed.current = 1), 5000);
    };
    window.addEventListener("hyperdrive", boost);
    return () => window.removeEventListener("hyperdrive", boost);
  }, []);

  useFrame((state, dt) => {
    const s = THREE.MathUtils.lerp(
      1,
      speed.current,
      speed.current > 1 ? 0.5 + 0.5 * Math.sin(state.clock.elapsedTime) : 1
    );
    if (near.current) near.current.rotation.y += dt * 0.005 * s;
    if (far.current) far.current.rotation.y -= dt * 0.002 * s;
  });

  return (
    <>
      <group ref={near}>
        <Stars radius={90} depth={40} count={3200} factor={3.2} saturation={0} fade speed={phase === "intro" ? 2 : 0.6} />
      </group>
      <group ref={far}>
        <Stars radius={140} depth={60} count={2400} factor={5} saturation={0.15} fade speed={0.3} />
      </group>
    </>
  );
}

/* ------------------------------------------------------------------ */
/* Nebula — procedural radial-gradient billboards, additive            */
/* ------------------------------------------------------------------ */

function nebulaTexture(inner: string, outer: string) {
  const c = document.createElement("canvas");
  c.width = c.height = 256;
  const ctx = c.getContext("2d")!;
  const g = ctx.createRadialGradient(128, 128, 8, 128, 128, 128);
  g.addColorStop(0, inner);
  g.addColorStop(0.45, outer);
  g.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 256, 256);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function Nebula() {
  const textures = useMemo(
    () => [
      nebulaTexture("rgba(90,70,160,0.55)", "rgba(40,32,80,0.18)"),
      nebulaTexture("rgba(255,209,0,0.22)", "rgba(120,90,20,0.08)"),
      nebulaTexture("rgba(40,90,140,0.4)", "rgba(20,40,70,0.14)"),
    ],
    []
  );
  const group = useRef<THREE.Group>(null);
  useFrame((_, dt) => {
    if (group.current) group.current.rotation.z += dt * 0.004;
  });

  const planes: { t: number; pos: [number, number, number]; scale: number }[] =
    useMemo(
      () => [
        { t: 0, pos: [-45, 14, -70], scale: 85 },
        { t: 1, pos: [50, -10, -85], scale: 70 },
        { t: 2, pos: [10, 26, -95], scale: 95 },
        { t: 0, pos: [-20, -30, -80], scale: 60 },
      ],
      []
    );

  return (
    <group ref={group}>
      {planes.map((p, i) => (
        <sprite key={i} position={p.pos} scale={[p.scale, p.scale, 1]}>
          <spriteMaterial
            map={textures[p.t]}
            transparent
            opacity={0.55}
            blending={THREE.AdditiveBlending}
            depthWrite={false}
          />
        </sprite>
      ))}
    </group>
  );
}

/* ------------------------------------------------------------------ */
/* The Core — the energy source at the center of the universe          */
/* ------------------------------------------------------------------ */

function Core() {
  const mesh = useRef<THREE.Mesh>(null);
  const light = useRef<THREE.PointLight>(null);
  const clicks = useRef(0);
  const [overload, setOverload] = useState(false);

  const glow = useMemo(() => makeGlowMaterial("#FFD100", 0.9, 3), []);

  useFrame((state, dt) => {
    if (mesh.current) {
      mesh.current.rotation.y += dt * 0.15;
      const pulse = 1 + Math.sin(state.clock.elapsedTime * 1.4) * 0.035;
      mesh.current.scale.setScalar(pulse * (overload ? 1.25 : 1));
    }
    if (light.current) {
      light.current.intensity =
        (overload ? 110 : 45) +
        Math.sin(state.clock.elapsedTime * 2.2) * 7;
    }
  });

  const onClick = () => {
    clicks.current += 1;
    if (clicks.current === 5) {
      clicks.current = 0;
      setOverload(true);
      window.dispatchEvent(
        new CustomEvent("toast", {
          detail: "ACHIEVEMENT · CORE OVERLOAD — YOU FOUND THE HEART OF THE UNIVERSE",
        })
      );
      setTimeout(() => setOverload(false), 4000);
    }
  };

  return (
    <group>
      <mesh
        ref={mesh}
        onClick={onClick}
        onPointerOver={(e) => {
          e.stopPropagation();
          document.body.style.cursor = "pointer";
        }}
        onPointerOut={() => (document.body.style.cursor = "auto")}
      >
        <icosahedronGeometry args={[1.1, 3]} />
        <meshStandardMaterial
          color="#fff6c8"
          emissive="#FFD100"
          emissiveIntensity={overload ? 6 : 2.6}
          roughness={0.2}
        />
      </mesh>
      {/* halo */}
      <mesh scale={1.8}>
        <sphereGeometry args={[1.1, 32, 32]} />
        <primitive object={glow} attach="material" />
      </mesh>
      {/* slow outer ring */}
      <SpinRing radius={2.6} tilt={1.2} speed={0.3} color="#FFD100" opacity={0.5} />
      <SpinRing radius={3.3} tilt={-0.6} speed={-0.18} color="#4d4d4d" opacity={0.6} />
      <pointLight ref={light} color="#ffdf60" intensity={45} distance={70} decay={2} />
    </group>
  );
}

export function SpinRing({
  radius,
  tilt,
  speed,
  color,
  opacity = 0.6,
  thickness = 0.012,
}: {
  radius: number;
  tilt: number;
  speed: number;
  color: string;
  opacity?: number;
  thickness?: number;
}) {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((_, dt) => {
    if (ref.current) ref.current.rotation.z += dt * speed;
  });
  return (
    <mesh ref={ref} rotation={[Math.PI / 2 + tilt, 0, 0]}>
      <torusGeometry args={[radius, thickness * radius, 8, 128]} />
      <meshBasicMaterial
        color={color}
        transparent
        opacity={opacity}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </mesh>
  );
}

/* ------------------------------------------------------------------ */
/* Constellation links between worlds                                  */
/* ------------------------------------------------------------------ */

function ConstellationLinks({
  hovered,
  focused,
}: {
  hovered: WorldId | null;
  focused: WorldId | null;
}) {
  const active = hovered ?? focused;
  return (
    <group>
      {WORLDS.map((w) => (
        <Line
          key={w.id}
          points={[
            [0, 0, 0],
            w.position,
          ]}
          color={active === w.id ? "#FFD100" : "#4d4d4d"}
          transparent
          opacity={active === w.id ? 0.5 : 0.1}
          lineWidth={1}
          dashed
          dashScale={2.5}
          dashSize={0.5}
          gapSize={0.35}
        />
      ))}
    </group>
  );
}
