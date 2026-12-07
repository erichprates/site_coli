"use client";

import { motion } from "framer-motion";
import { duration, ease, stagger, viewport } from "@/lib/motion";
import { useReducedMotion } from "@/lib/useReducedMotion";

type Props = {
  /** Uma string por linha. A quebra e decidida pelo texto, nao pelo navegador. */
  lines: string[];
  as?: "h1" | "h2" | "h3" | "p";
  className?: string;
  delay?: number;
  /** Anima ao carregar (topo da pagina) em vez de esperar entrar na tela. */
  onLoad?: boolean;
};

/** Titulo que sobe linha por linha, por tras de uma mascara. */
export function RevealLines({ lines, as = "h2", className, delay = 0, onLoad = false }: Props) {
  const reduced = useReducedMotion();
  const Tag = motion[as];
  const trigger = onLoad ? { animate: "show" } : { whileInView: "show", viewport };
  return (
    <Tag className={className} initial="hidden" {...trigger} transition={{ staggerChildren: stagger.lines, delayChildren: delay }}>
      <span className="sr-only">{lines.join(" ")}</span>
      {lines.map((line, i) => (
        <span key={i} aria-hidden className="-mb-[0.12em] -mt-[0.1em] block overflow-hidden pb-[0.12em] pt-[0.1em]">
          <motion.span
            className="block origin-bottom-left will-change-transform"
            variants={{
              hidden: reduced ? { opacity: 0 } : { y: "112%", rotate: 3 },
              show: { y: 0, rotate: 0, opacity: 1, transition: { duration: duration.reveal, ease: ease.out } },
            }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}
