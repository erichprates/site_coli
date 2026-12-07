"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Picture } from "@/components/ui/Picture";
import type { Planta } from "@/content/empreendimentos";
import { ease } from "@/lib/motion";
import { largest } from "@/lib/media";
import { LeadForm } from "./LeadForm";

/**
 * Plantas: escolha por metragem, desenho grande ao lado. O download fica liberado depois
 * do cadastro (formulario curto no proprio bloco).
 */
export function Plantas({ items, origem, interesse, name }: { items: Planta[]; origem: string; interesse: string; name: string }) {
  const [current, setCurrent] = useState(0);
  const [stage, setStage] = useState<"closed" | "form" | "open">("closed");
  const plan = items[current];

  return (
    <div className="grid gap-10 lg:grid-cols-[1fr_1.5fr] lg:gap-16">
      <div>
        <ul className="flex flex-wrap gap-2" aria-label="Plantas disponíveis">
          {items.map((p, i) => (
            <li key={p.id}>
              <button
                type="button"
                onClick={() => setCurrent(i)}
                aria-pressed={i === current}
                className={`h-11 cursor-pointer rounded-full border px-4 text-small font-medium transition-colors duration-300 ${i === current ? "border-azul bg-azul text-branco" : "border-grafite/25 text-grafite hover:border-azul hover:text-azul"}`}
              >
                {p.title}
              </button>
            </li>
          ))}
        </ul>

        <div className="mt-10 border-t border-line pt-7" aria-live="polite">
          <p className="display text-display-md text-azul">{plan.area}</p>
          <p className="mt-3 text-body-lg text-mute">{plan.rooms}</p>
        </div>

        <div className="mt-10">
          {stage === "closed" && (
            <Button type="button" onClick={() => setStage("form")} variant="azul" size="lg">
              Baixar as plantas
            </Button>
          )}
          {stage === "form" && (
            <div className="rounded-card bg-branco p-6 md:p-8">
              <p className="mb-6 text-body-lg text-grafite">Deixe seu contato para liberar o download das plantas do {name}.</p>
              <LeadForm origem={`${origem}#plantas`} interesse={interesse} submitLabel="Liberar o download" onSuccess={() => setStage("open")} successTitle="Download liberado." successText="Os arquivos estão logo abaixo." />
            </div>
          )}
          {stage === "open" && (
            <div className="rounded-card bg-branco p-6 md:p-8">
              <p className="display text-[1.5rem] text-azul">Download liberado.</p>
              <ul className="mt-5 grid gap-2 sm:grid-cols-2">
                {items.map((p) => (
                  <li key={p.id}>
                    <a href={largest(p.image)} download={`${name} ${p.title}`.replace(/[^\p{L}\p{N}]+/gu, "-")} className="flex items-center justify-between gap-3 border-b border-line py-3 text-small font-medium text-azul underline-offset-4 hover:underline">
                      {p.title}
                      <span aria-hidden>↓</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>

      <div className="relative overflow-hidden rounded-card bg-branco p-4 md:p-8">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div key={plan.id} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.45, ease: ease.out }}>
            <Picture image={plan.image} sizes="(min-width: 1024px) 55vw, 92vw" imgClassName="mx-auto max-h-[78svh] w-auto object-contain" />
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
