"use client";

import { motion } from "framer-motion";
import { ease, viewport } from "@/lib/motion";

/** Divisoria que se desenha da esquerda para a direita ao entrar na tela. */
export function DrawLine({ className = "bg-line" }: { className?: string }) {
  return (
    <motion.div
      aria-hidden
      className={`h-px w-full origin-left ${className}`}
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={viewport}
      transition={{ duration: 1.4, ease: ease.inOut }}
    />
  );
}
