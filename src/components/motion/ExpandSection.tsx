"use client";

import { motion, useMotionTemplate, useScroll, useTransform } from "framer-motion";
import { useRef, type ReactNode } from "react";
import { useReducedMotion } from "@/lib/useReducedMotion";

/**
 * Bloco de cor que "abre": entra como um cartao estreito, de cantos arredondados, e se
 * expande ate ocupar a largura toda conforme sobe na tela. E o movimento inverso do hero.
 */
export function ExpandSection({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start end", "start 0.25"] });
  const side = useTransform(p, [0, 1], [10, 0]);
  const top = useTransform(p, [0, 1], [90, 0]);
  const radius = useTransform(p, [0, 1], [28, 0]);
  const clipPath = useMotionTemplate`inset(${top}px ${side}vw 0px ${side}vw round ${radius}px)`;
  return (
    <motion.div ref={ref} className={`relative overflow-hidden ${className}`} style={reduced ? undefined : { clipPath }}>
      {children}
    </motion.div>
  );
}
