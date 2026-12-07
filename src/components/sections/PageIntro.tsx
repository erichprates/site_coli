import type { ReactNode } from "react";
import { DrawLine } from "@/components/motion/DrawLine";
import { RevealLines } from "@/components/motion/RevealLines";
import { Confirm } from "@/components/ui/Confirm";

/**
 * Abertura de pagina interna (sem foto no topo): etiqueta, titulo grande e um apoio curto.
 * Ja reserva o espaco do header fixo.
 */
export function PageIntro({ label, lines, lead, children }: { label: string; lines: string[]; lead?: string; children?: ReactNode }) {
  return (
    <section className="container-page pb-[calc(var(--spacing-section)/2.2)] pt-[clamp(9rem,22svh,14rem)]">
      <p className="rise label mb-7 text-azul">{label}</p>
      <RevealLines as="h1" lines={lines} className="display text-display-xl font-light text-azul" onLoad delay={0.1} />
      <div className="mt-12">
        <DrawLine />
      </div>
      {(lead || children) && (
        <div className="grid gap-8 pt-8 md:grid-cols-[1.4fr_1fr]">
          {lead && (
            <p className="rise lead max-w-[34ch]" style={{ ["--rise-delay" as string]: "0.35s" }}>
              <Confirm text={lead} />
            </p>
          )}
          {children && <div className="md:justify-self-end">{children}</div>}
        </div>
      )}
    </section>
  );
}
