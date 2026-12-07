"use client";

import { motion } from "framer-motion";
import type { CSSProperties, ReactNode } from "react";
import { ease, viewport } from "@/lib/motion";
import { useReducedMotion } from "@/lib/useReducedMotion";

/**
 * Entrada de foto: uma mascara sobe revelando a imagem de baixo para cima enquanto a foto
 * desfaz um zoom. O container precisa ter tamanho definido (aspect-ratio ou altura).
 */
export function RevealImage({
  children,
  className = "",
  delay = 0,
  style,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  style?: CSSProperties;
}) {
  const reduced = useReducedMotion();
  if (reduced)
    return (
      <div className={`relative overflow-hidden ${className}`} style={style}>
        {children}
      </div>
    );
  return (
    <motion.div
      className={`relative overflow-hidden ${className}`}
      style={style}
      initial={{ clipPath: "inset(100% 0% 0% 0%)" }}
      whileInView={{ clipPath: "inset(0% 0% 0% 0%)" }}
      viewport={viewport}
      transition={{ duration: 1.2, ease: ease.inOut, delay }}
    >
      <motion.div
        className="absolute inset-0"
        initial={{ scale: 1.28 }}
        whileInView={{ scale: 1 }}
        viewport={viewport}
        transition={{ duration: 1.8, ease: ease.out, delay }}
      >
        {children}
      </motion.div>
    </motion.div>
  );
}
