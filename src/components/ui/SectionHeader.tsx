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
  highlight = false,
}: {
  label: string;
  lines: string[];
  note?: string;
  action?: ReactNode;
  tone?: "dark" | "light";
  size?: string;
  as?: "h1" | "h2";
  /** Etiqueta em formato de selo, maior e com fundo azul, para a secao que precisa chamar atencao. */
  highlight?: boolean;
}) {
  const light = tone === "light";
  return (
    <div className="mb-12 md:mb-20">
      <DrawLine className={light ? "bg-line-light" : "bg-line"} />
      <div className="grid gap-8 pt-7 md:grid-cols-[1.5fr_1fr] md:items-end md:gap-16">
        <div>
          {highlight ? (
            <p className="mb-7 inline-flex items-center gap-2.5 rounded-full bg-azul px-4 py-2 text-[0.875rem] font-semibold uppercase tracking-[0.12em] text-branco md:px-5 md:py-2.5 md:text-[0.9375rem]">
              <span aria-hidden className="size-2 animate-pulse rounded-full bg-bronze" />
              {label}
            </p>
          ) : (
            <p className={`label mb-6 ${light ? "text-branco/80" : "text-azul"}`}>{label}</p>
          )}
          <RevealLines as={as} lines={lines} className={`display ${size} ${light ? "text-branco" : "text-azul"}`} />
        </div>
        {(note || action) && (
          <FadeUp className="flex flex-col items-start gap-6 md:items-end md:text-right" delay={0.15}>
            {note && <p className={`max-w-[38ch] text-balance text-body-lg leading-[1.5] ${light ? "text-branco/85" : "text-mute"}`}>{note}</p>}
            {action}
          </FadeUp>
        )}
      </div>
    </div>
  );
}
