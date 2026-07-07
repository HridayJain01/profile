"use client";

import { useMemo, useRef } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import { Html, Line } from "@react-three/drei";
import { World, WorldId } from "@/data/worlds";
import { makeGlowMaterial } from "./materials";

interface PlanetProps {
  world: World;
  focused: WorldId | null;
  hovered: boolean;
  interactive: boolean;
  onHover: (id: WorldId | null) => void;
  onFocus: (id: WorldId | null) => void;
}

export default function Planet({
  world,
  focused,
  hovered,
  interactive,
  onHover,
  onFocus,
}: PlanetProps) {
  const group = useRef<THREE.Group>(null);
  const body = useRef<THREE.Group>(null);
  const seed = useMemo(() => world.position[0] * 7.3 + world.position[2], [world]);
  const glow = useMemo(
    () => makeGlowMaterial(world.glow, hovered ? 1.1 : 0.55, 3.4),
    [world.glow, hovered]
  );

  useFrame((state, dt) => {
    const t = state.clock.elapsedTime;
    if (group.current) {
      // gentle float
      group.current.position.set(
        world.position[0],
        world.position[1] + Math.sin(t * 0.4 + seed) * 0.25,
        world.position[2]
      );
      const target = hovered ? 1.12 : 1;
      group.current.scale.lerp(
        new THREE.Vector3(target, target, target),
        dt * 5
      );
    }
    if (body.current) body.current.rotation.y += dt * 0.12;
  });

  const isFocused = focused === world.id;
  const showLabel = interactive && !focused;

  return (
    <group ref={group} position={world.position}>
      <group ref={body}>
        <mesh
          onClick={(e) => {
            if (!interactive) return;
            e.stopPropagation();
            onFocus(world.id);
          }}
          onPointerOver={(e) => {
            if (!interactive) return;
            e.stopPropagation();
            onHover(world.id);
            document.body.style.cursor = "pointer";
          }}
          onPointerOut={() => {
            onHover(null);
            document.body.style.cursor = "auto";
          }}
        >
          <sphereGeometry args={[world.radius, 48, 48]} />
          <meshStandardMaterial
            color={world.color}
            roughness={0.75}
            metalness={0.25}
            emissive={world.glow}
            emissiveIntensity={hovered || isFocused ? 0.22 : 0.06}
          />
        </mesh>

        {/* atmosphere */}
        <mesh scale={1.12}>
          <sphereGeometry args={[world.radius, 32, 32]} />
          <primitive object={glow} attach="material" />
        </mesh>

        <Decor world={world} />
      </group>

      {showLabel && (
        <Html
          center
          position={[0, -world.radius - 0.9, 0]}
          style={{ pointerEvents: "none", whiteSpace: "nowrap" }}
          zIndexRange={[10, 0]}
        >
          <div
            style={{
              opacity: hovered ? 1 : 0.45,
              transition: "opacity 0.3s",
              textAlign: "center",
            }}
          >
            <p
              className="hud-label"
              style={{ color: hovered ? world.glow : undefined }}
            >
              {world.name}
            </p>
            <p
              className="hud-label"
              style={{ fontSize: 8, letterSpacing: "0.2em", opacity: 0.7 }}
            >
              {world.designation}
            </p>
          </div>
        </Html>
      )}
    </group>
  );
}

/* ------------------------------------------------------------------ */
/* Variant decorations                                                 */
/* ------------------------------------------------------------------ */

function Orbiters({
  count,
  radius,
  speed,
  tilt = 0.3,
  children,
}: {
  count: number;
  radius: number;
  speed: number;
  tilt?: number;
  children: (i: number) => React.ReactNode;
}) {
  const ref = useRef<THREE.Group>(null);
  useFrame((_, dt) => {
    if (ref.current) ref.current.rotation.y += dt * speed;
  });
  return (
    <group ref={ref} rotation={[tilt, 0, 0]}>
      {Array.from({ length: count }, (_, i) => {
        const a = (i / count) * Math.PI * 2;
        return (
          <group
            key={i}
            position={[Math.cos(a) * radius, 0, Math.sin(a) * radius]}
          >
            {children(i)}
          </group>
        );
      })}
    </group>
  );
}

function Ring({
  inner,
  outer,
  color,
  opacity,
  tilt = 0.45,
}: {
  inner: number;
  outer: number;
  color: string;
  opacity: number;
  tilt?: number;
}) {
  return (
    <mesh rotation={[Math.PI / 2 + tilt, 0, 0]}>
      <ringGeometry args={[inner, outer, 96]} />
      <meshBasicMaterial
        color={color}
        transparent
        opacity={opacity}
        side={THREE.DoubleSide}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </mesh>
  );
}

function Decor({ world }: { world: World }) {
  const r = world.radius;
  const glow = world.glow;

  switch (world.variant) {
    case "home":
      return (
        <>
          {/* the explorer, standing at the pole */}
          <group position={[0, r + 0.16, 0]}>
            <mesh position={[0, 0.1, 0]}>
              <capsuleGeometry args={[0.05, 0.16, 4, 8]} />
              <meshStandardMaterial color="#161616" emissive={glow} emissiveIntensity={0.4} />
            </mesh>
            <mesh position={[0, 0.32, 0]}>
              <sphereGeometry args={[0.055, 16, 16]} />
              <meshStandardMaterial color="#161616" emissive={glow} emissiveIntensity={0.9} />
            </mesh>
          </group>
          <Ring inner={r * 1.5} outer={r * 1.55} color={glow} opacity={0.5} tilt={0.2} />
          <Orbiters count={3} radius={r * 2} speed={0.4}>
            {() => (
              <mesh scale={0.09}>
                <boxGeometry />
                <meshStandardMaterial color="#202020" emissive={glow} emissiveIntensity={1.4} />
              </mesh>
            )}
          </Orbiters>
        </>
      );

    case "path": {
      // glowing timeline spiral
      const pts: [number, number, number][] = [];
      for (let i = 0; i <= 80; i++) {
        const t = i / 80;
        const a = t * Math.PI * 5;
        const rr = r * (1.25 + t * 0.7);
        pts.push([Math.cos(a) * rr, (t - 0.5) * r * 2.2, Math.sin(a) * rr]);
      }
      return (
        <>
          <Line points={pts} color={glow} transparent opacity={0.7} lineWidth={1.5} />
          <Orbiters count={4} radius={r * 1.7} speed={0.35} tilt={0.9}>
            {() => (
              <mesh scale={0.06}>
                <sphereGeometry />
                <meshBasicMaterial color={glow} />
              </mesh>
            )}
          </Orbiters>
        </>
      );
    }

    case "ringed":
      return (
        <>
          <Ring inner={r * 1.45} outer={r * 2.1} color="#8a7430" opacity={0.35} />
          <Ring inner={r * 2.15} outer={r * 2.3} color={glow} opacity={0.4} />
          {/* five moons — five projects */}
          <Orbiters count={5} radius={r * 2.7} speed={0.25} tilt={0.45}>
            {(i) => (
              <mesh scale={0.12 + (i % 3) * 0.03}>
                <sphereGeometry args={[1, 12, 12]} />
                <meshStandardMaterial
                  color="#3a3a3a"
                  emissive={glow}
                  emissiveIntensity={0.8}
                />
              </mesh>
            )}
          </Orbiters>
        </>
      );

    case "crystal":
      return (
        <>
          <mesh scale={0.55} position={[0, r * 1.35, 0]}>
            <octahedronGeometry args={[r * 0.5]} />
            <meshStandardMaterial
              color="#1a2a33"
              emissive={glow}
              emissiveIntensity={1.6}
              flatShading
            />
          </mesh>
          <Orbiters count={6} radius={r * 1.9} speed={0.5} tilt={0.6}>
            {(i) => (
              <mesh scale={0.1} rotation={[i, i * 2, 0]}>
                <octahedronGeometry />
                <meshStandardMaterial color="#101418" emissive={glow} emissiveIntensity={1.2} flatShading />
              </mesh>
            )}
          </Orbiters>
        </>
      );

    case "campus":
      return (
        <Orbiters count={4} radius={r * 1.8} speed={0.3} tilt={0.4}>
          {(i) => (
            <mesh scale={[0.06, 0.22, 0.16]} rotation={[0.2 * i, 0.5 * i, 0]}>
              <boxGeometry />
              <meshStandardMaterial color="#202020" emissive={glow} emissiveIntensity={1.1} />
            </mesh>
          )}
        </Orbiters>
      );

    case "station":
      return (
        <>
          <mesh rotation={[Math.PI / 2.4, 0.4, 0]}>
            <torusGeometry args={[r * 1.7, 0.035, 8, 96]} />
            <meshStandardMaterial color="#2a2a2e" emissive={glow} emissiveIntensity={0.7} metalness={0.8} roughness={0.3} />
          </mesh>
          <Orbiters count={2} radius={r * 1.7} speed={0.6} tilt={Math.PI / 2.4}>
            {() => (
              <mesh scale={[0.16, 0.08, 0.08]}>
                <capsuleGeometry args={[0.5, 1, 4, 8]} />
                <meshStandardMaterial color="#35353a" emissive={glow} emissiveIntensity={1.3} />
              </mesh>
            )}
          </Orbiters>
        </>
      );

    case "beacon":
      return (
        <>
          <BeaconBeams radius={r} color={glow} />
          <Ring inner={r * 1.35} outer={r * 1.42} color={glow} opacity={0.45} tilt={0} />
        </>
      );

    case "trophy":
      return (
        <>
          <mesh position={[0, r * 1.5, 0]} scale={0.22}>
            <tetrahedronGeometry />
            <meshStandardMaterial color="#3a3220" emissive="#FFEE32" emissiveIntensity={2.2} flatShading />
          </mesh>
          <Orbiters count={5} radius={r * 1.8} speed={0.45} tilt={0.5}>
            {(i) => (
              <mesh scale={0.09} rotation={[i * 1.3, i, 0]}>
                <tetrahedronGeometry />
                <meshStandardMaterial color="#3a3220" emissive={glow} emissiveIntensity={1.6} flatShading />
              </mesh>
            )}
          </Orbiters>
        </>
      );

    case "dish":
      return (
        <>
          <group position={[0, r * 0.95, 0]} rotation={[0.5, 0, 0]}>
            <mesh>
              <coneGeometry args={[r * 0.55, r * 0.4, 24, 1, true]} />
              <meshStandardMaterial
                color="#2c3138"
                emissive={glow}
                emissiveIntensity={0.6}
                side={THREE.DoubleSide}
                metalness={0.7}
                roughness={0.35}
              />
            </mesh>
            <mesh position={[0, r * 0.35, 0]}>
              <sphereGeometry args={[0.05, 12, 12]} />
              <meshBasicMaterial color={glow} />
            </mesh>
          </group>
          <SignalPulses radius={r} color={glow} />
        </>
      );

    default:
      return null;
  }
}

function BeaconBeams({ radius, color }: { radius: number; color: string }) {
  const ref = useRef<THREE.Group>(null);
  useFrame((_, dt) => {
    if (ref.current) ref.current.rotation.y += dt * 0.4;
  });
  return (
    <group ref={ref}>
      {[0, 1, 2].map((i) => {
        const a = (i / 3) * Math.PI * 2;
        return (
          <mesh
            key={i}
            position={[Math.cos(a) * radius * 0.55, radius * 1.6, Math.sin(a) * radius * 0.55]}
          >
            <cylinderGeometry args={[0.015, 0.06, radius * 2.4, 8, 1, true]} />
            <meshBasicMaterial
              color={color}
              transparent
              opacity={0.35}
              blending={THREE.AdditiveBlending}
              depthWrite={false}
              side={THREE.DoubleSide}
            />
          </mesh>
        );
      })}
    </group>
  );
}

function SignalPulses({ radius, color }: { radius: number; color: string }) {
  const rings = useRef<(THREE.Mesh | null)[]>([]);
  useFrame((state) => {
    rings.current.forEach((m, i) => {
      if (!m) return;
      const t = (state.clock.elapsedTime * 0.5 + i / 3) % 1;
      const s = radius * (1.3 + t * 2.2);
      m.scale.setScalar(s);
      (m.material as THREE.MeshBasicMaterial).opacity = (1 - t) * 0.4;
    });
  });
  return (
    <group rotation={[Math.PI / 2, 0, 0]}>
      {[0, 1, 2].map((i) => (
        <mesh
          key={i}
          ref={(el) => {
            rings.current[i] = el;
          }}
        >
          <torusGeometry args={[1, 0.012, 8, 64]} />
          <meshBasicMaterial
            color={color}
            transparent
            opacity={0.3}
            blending={THREE.AdditiveBlending}
            depthWrite={false}
          />
        </mesh>
      ))}
    </group>
  );
}
