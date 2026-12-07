"use client";

import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { useRef } from "react";
import { useReducedMotion } from "@/lib/useReducedMotion";

/** Texto de manifesto que acende palavra por palavra conforme a rolagem. */
export function ScrubText({ text, className, as = "p" }: { text: string; className?: string; as?: "p" | "h2" }) {
  const ref = useRef<HTMLParagraphElement & HTMLHeadingElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.88", "end 0.5"] });
  const words = text.split(" ");
  const Tag = as;
  return (
    <Tag ref={ref} className={className}>
      <span className="sr-only">{text}</span>
      {words.map((word, i) => (
        <Word key={i} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]} disabled={reduced}>
          {word}
        </Word>
      ))}
    </Tag>
  );
}

function Word({ children, progress, range, disabled }: { children: string; progress: MotionValue<number>; range: [number, number]; disabled: boolean }) {
  const opacity = useTransform(progress, range, [0.68, 1]);
  return (
    <motion.span aria-hidden style={{ opacity: disabled ? 1 : opacity }}>
      {children}{" "}
    </motion.span>
  );
}
