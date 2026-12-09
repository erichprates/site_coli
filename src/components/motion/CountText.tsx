"use client";

import { animate, useInView } from "framer-motion";
import { useEffect, useRef } from "react";
import { ease } from "@/lib/motion";
import { useReducedMotion } from "@/lib/useReducedMotion";

/**
 * Texto com numeros que contam de zero ate o valor quando entram na tela ("78 a 190 m²",
 * "2 ou 3"). O que nao e numero fica parado. `delay` escalona varios lado a lado.
 */
export function CountText({ text, delay = 0, className }: { text: string; delay?: number; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
  const reduced = useReducedMotion();

  useEffect(() => {
    const node = ref.current;
    if (!node || !inView || reduced) return;
    const parts = text.split(/(\d+)/);
    const controls = animate(0, 1, {
      duration: 1.8,
      delay,
      ease: ease.out,
      onUpdate: (t) => {
        node.textContent = parts.map((p, i) => (i % 2 ? String(Math.round(Number(p) * t)) : p)).join("");
      },
      onComplete: () => {
        node.textContent = text;
      },
    });
    return () => controls.stop();
  }, [inView, reduced, text, delay]);

  return (
    <span ref={ref} className={className} style={{ fontVariantNumeric: "tabular-nums" }}>
      {text}
    </span>
  );
}
