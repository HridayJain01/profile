"use client";

import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { useFrame, useThree } from "@react-three/fiber";
import gsap from "gsap";
import { WORLD_MAP, WorldId } from "@/data/worlds";
import type { Phase } from "@/components/Experience";

const OVERVIEW_LOOK = new THREE.Vector3(0, 0.5, 0);
const UP = new THREE.Vector3(0, 1, 0);

// portrait screens need to sit further back to frame the whole system
function overviewPos() {
  const portrait =
    typeof window !== "undefined" && window.innerWidth < window.innerHeight;
  return new THREE.Vector3(0, portrait ? 9 : 6.5, portrait ? 40 : 26);
}

interface CameraRigProps {
  phase: Phase;
  focused: WorldId | null;
  onIntroDone: () => void;
}

export default function CameraRig({ phase, focused, onIntroDone }: CameraRigProps) {
  const { camera } = useThree();
  const pos = useMemo(() => new THREE.Vector3(0, 3, 90), []);
  const look = useMemo(() => new THREE.Vector3(0, 0, 0), []);
  const parallax = useMemo(() => new THREE.Vector3(), []);
  const smoothLook = useMemo(() => new THREE.Vector3(0, 0, 0), []);
  const introDone = useRef(false);

  // Cinematic intro — fly in from deep space
  useEffect(() => {
    if (phase !== "intro" || introDone.current) return;
    introDone.current = true;
    const tl = gsap.timeline({
      defaults: { ease: "power2.inOut" },
      onComplete: onIntroDone,
    });
    const target = overviewPos();
    tl.to(pos, { x: -6, y: 12, z: 48, duration: 2.2 })
      .to(pos, {
        x: target.x,
        y: target.y,
        z: target.z,
        duration: 2.6,
        ease: "power3.out",
      })
      .to(
        look,
        { x: OVERVIEW_LOOK.x, y: OVERVIEW_LOOK.y, z: OVERVIEW_LOOK.z, duration: 4.4 },
        0
      );
    return () => {
      tl.kill();
    };
  }, [phase, pos, look, onIntroDone]);

  // Focus flights
  useEffect(() => {
    if (phase !== "explore") return;
    gsap.killTweensOf(pos);
    gsap.killTweensOf(look);

    let targetPos = overviewPos();
    let targetLook = OVERVIEW_LOOK;

    if (focused) {
      const w = WORLD_MAP[focused];
      const p = new THREE.Vector3(...w.position);
      const out = p.clone().normalize();
      const camPos = p
        .clone()
        .add(out.multiplyScalar(w.radius * 4.6))
        .add(new THREE.Vector3(0, w.radius * 1.3, 0));

      // shift the planet toward the left of frame so the panel breathes
      const forward = p.clone().sub(camPos).normalize();
      const right = forward.clone().cross(UP).normalize();
      const wide = typeof window !== "undefined" && window.innerWidth > 900;
      const lookAt = wide
        ? p.clone().add(right.multiplyScalar(w.radius * 1.6))
        : p.clone();

      targetPos = camPos;
      targetLook = lookAt;
    }

    gsap.to(pos, {
      x: targetPos.x,
      y: targetPos.y,
      z: targetPos.z,
      duration: 2.1,
      ease: "power3.inOut",
    });
    gsap.to(look, {
      x: targetLook.x,
      y: targetLook.y,
      z: targetLook.z,
      duration: 2.1,
      ease: "power3.inOut",
    });
  }, [focused, phase, pos, look]);

  useFrame((state, dt) => {
    // cursor parallax — the camera breathes with the mouse
    const amp = focused ? 0.35 : 1.1;
    parallax.lerp(
      new THREE.Vector3(state.pointer.x * amp, state.pointer.y * amp * 0.5, 0),
      1 - Math.exp(-dt * 2.5)
    );
    camera.position.copy(pos).add(parallax);
    smoothLook.lerp(look, 1 - Math.exp(-dt * 4));
    camera.lookAt(smoothLook);
  });

  return null;
}
