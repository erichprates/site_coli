"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { duration, ease, viewport } from "@/lib/motion";
import { useReducedMotion } from "@/lib/useReducedMotion";

/** Entrada padrao de blocos: sobe devagar e entra em foco. Use `delay` para escalonar. */
export function FadeUp({
  children,
  className,
  delay = 0,
  as = "div",
  blur = true,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  as?: "div" | "li" | "article" | "p";
  /** false para blocos com rolagem propria: um `filter` no pai deixa a rolagem pesada no celular. */
  blur?: boolean;
}) {
  const reduced = useReducedMotion();
  const Tag = motion[as];
  return (
    <Tag
      className={className}
      initial={reduced ? { opacity: 0 } : blur ? { opacity: 0, y: 44, filter: "blur(8px)" } : { opacity: 0, y: 44 }}
      whileInView={blur ? { opacity: 1, y: 0, filter: "blur(0px)" } : { opacity: 1, y: 0 }}
      viewport={viewport}
      transition={{ duration: duration.slow, ease: ease.out, delay }}
    >
      {children}
    </Tag>
  );
}
