import type { ReactNode } from "react";
import { DrawLine } from "@/components/motion/DrawLine";
import { FadeUp } from "@/components/motion/FadeUp";
import { RevealLines } from "@/components/motion/RevealLines";

/**
 * Cabecalho padrao de secao: divisoria que se desenha, etiqueta, titulo que sobe linha por
 * linha e, a direita, um apoio curto e/ou uma acao. `tone="light"` para usar sobre azul.
 */
export function SectionHeader({
  label,
  lines,
  note,
  action,
  tone = "dark",
  size = "text-display-lg",
  as = "h2",
}: {
  label: string;
  lines: string[];
  note?: string;
  action?: ReactNode;
  tone?: "dark" | "light";
  size?: string;
  as?: "h1" | "h2";
}) {
  const light = tone === "light";
  return (
    <div className="mb-12 md:mb-20">
      <DrawLine className={light ? "bg-line-light" : "bg-line"} />
      <div className="grid gap-8 pt-7 md:grid-cols-[1.5fr_1fr] md:items-end md:gap-16">
        <div>
          <p className={`label mb-6 ${light ? "text-branco/80" : "text-azul"}`}>{label}</p>
          <RevealLines as={as} lines={lines} className={`display ${size} ${light ? "text-branco" : "text-azul"}`} />
        </div>
        {(note || action) && (
          <FadeUp className="flex flex-col items-start gap-6 md:items-end md:text-right" delay={0.15}>
            {note && <p className={`max-w-[38ch] text-body-lg leading-[1.5] ${light ? "text-branco/85" : "text-mute"}`}>{note}</p>}
            {action}
          </FadeUp>
        )}
      </div>
    </div>
  );
}
