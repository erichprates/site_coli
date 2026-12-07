"use client";

import { animate, useInView } from "framer-motion";
import { useEffect, useRef } from "react";
import { ease } from "@/lib/motion";
import { useReducedMotion } from "@/lib/useReducedMotion";

const format = new Intl.NumberFormat("pt-BR");

/** Numero que conta de zero ate o valor quando entra na tela. */
export function Counter({ value, prefix = "", suffix = "", className }: { value: number; prefix?: string; suffix?: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -12% 0px" });
  const reduced = useReducedMotion();

  useEffect(() => {
    const node = ref.current;
    if (!node || !inView || reduced) return;
    const controls = animate(0, value, {
      duration: 2,
      ease: ease.out,
      onUpdate: (v) => {
        node.textContent = prefix + format.format(Math.round(v)) + suffix;
      },
    });
    return () => controls.stop();
  }, [inView, reduced, value, prefix, suffix]);

  return (
    <span ref={ref} className={className} style={{ fontVariantNumeric: "tabular-nums" }}>
      {prefix + format.format(value) + suffix}
    </span>
  );
}
