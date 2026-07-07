"use client";

import { useEffect } from "react";

const KONAMI = [
  "ArrowUp",
  "ArrowUp",
  "ArrowDown",
  "ArrowDown",
  "ArrowLeft",
  "ArrowRight",
  "ArrowLeft",
  "ArrowRight",
  "b",
  "a",
];

export function useEasterEggs(announce: (msg: string) => void) {
  // Developer console greeting
  useEffect(() => {
    console.log(
      "%c\n  ██╗  ██╗     ██╗\n  ██║  ██║     ██║\n  ███████║     ██║\n  ██╔══██║██   ██║\n  ██║  ██║╚█████╔╝\n  ╚═╝  ╚═╝ ╚════╝ \n",
      "color:#FFD100"
    );
    console.log(
      "%cWell hello there, fellow dev-tools opener. 👀",
      "color:#FFD100;font-size:14px;font-weight:bold"
    );
    console.log(
      "%cYou just unlocked the first secret: curiosity.\nTry the Konami code next. And yes — this universe was handcrafted, not templated.\n→ hridaymjain@gmail.com",
      "color:#8a8a8a;font-size:12px"
    );
  }, []);

  // Konami code → hyperdrive
  useEffect(() => {
    let idx = 0;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === KONAMI[idx]) {
        idx += 1;
        if (idx === KONAMI.length) {
          idx = 0;
          window.dispatchEvent(new CustomEvent("hyperdrive"));
          announce("ACHIEVEMENT · HYPERDRIVE ENGAGED — KONAMI PROTOCOL ACCEPTED");
        }
      } else {
        idx = e.key === KONAMI[0] ? 1 : 0;
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [announce]);

  // Scene-dispatched toasts (e.g. core overload)
  useEffect(() => {
    const onToast = (e: Event) => announce((e as CustomEvent<string>).detail);
    window.addEventListener("toast", onToast);
    return () => window.removeEventListener("toast", onToast);
  }, [announce]);
}
