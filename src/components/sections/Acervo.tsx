"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { ObraButton } from "@/components/sections/ObraModal";
import { Picture } from "@/components/ui/Picture";
import { ease } from "@/lib/motion";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { regioes, type Obra, type Regiao } from "@/content/obras";

/** Quantas fotos a obra tem para mostrar no resumo. */
/** Linha de apoio no celular: unidades, periodo e numero de fotos. */
const detalhes = (o: Obra) => [`${o.units} unidades`, o.yearLabel].filter(Boolean).join(" · ");
const fmt = (n: number) => n.toLocaleString("pt-BR", { maximumFractionDigits: 0 });

/** Ano grande: os algarismos sobem um a um, de dentro de uma mascara, quando entram na tela. */
function Ano({ value }: { value: number }) {
  const reduced = useReducedMotion();
  if (reduced) return <>{value}</>;
  return (
    // Quem observa a entrada na tela e a mascara (os algarismos nascem fora dela, recortados).
    <motion.span className="inline-flex overflow-hidden pb-[0.08em] align-top" aria-label={String(value)} initial="fora" whileInView="dentro" viewport={{ once: true, margin: "0px 0px -12% 0px" }} transition={{ staggerChildren: 0.07 }}>
      {String(value)
        .split("")
        .map((d, i) => (
          <motion.span key={i} aria-hidden className="inline-block" variants={{ fora: { y: "110%", opacity: 0 }, dentro: { y: 0, opacity: 1, transition: { duration: 1, ease: ease.out } } }}>
            {d}
          </motion.span>
        ))}
    </motion.span>
  );
}

/**
 * Acervo completo em lista, ano por ano, com filtro por regiao: o ano grande a esquerda (fica
 * preso no topo enquanto as obras daquele ano passam) e, em cada linha, foto pequena e nome.
 * A linha inteira abre o resumo da obra, com as outras fotos quando existem.
 */
export function Acervo({ items }: { items: Obra[] }) {
  const [region, setRegion] = useState<Regiao | "Todas">("Todas");
  const list = items.filter((o) => region === "Todas" || o.region === region);
  const years = [...new Set(list.map((o) => o.year))].sort((a, b) => b - a);
  const filters: (Regiao | "Todas")[] = ["Todas", ...regioes];

  return (
    <div>
      <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filtrar por região">
        {filters.map((f) => (
          <button
            key={f}
            type="button"
            onClick={() => setRegion(f)}
            aria-pressed={region === f}
            className={`h-11 cursor-pointer rounded-full border px-5 text-small font-medium transition-colors duration-300 ${region === f ? "border-azul bg-azul text-branco" : "border-grafite/25 text-grafite hover:border-azul hover:text-azul"}`}
          >
            {f}
          </button>
        ))}
        <p className="ml-auto text-small tabular-nums text-mute" aria-live="polite">
          {list.length} obras · {fmt(list.reduce((s, o) => s + o.units, 0))} unidades
        </p>
      </div>

      <div className="mt-6 md:mt-8">
        {years.map((y) => (
          <section key={y} aria-label={`Entregues em ${y}`} className="grid gap-x-10 border-t border-line py-6 first:border-t-0 first:pt-2 lg:grid-cols-[minmax(0,1fr)_minmax(0,3.2fr)] lg:py-8 lg:first:pt-4">
            <h3 className="display mb-3 text-[2.75rem] font-light tabular-nums text-azul lg:sticky lg:top-28 lg:mb-0 lg:self-start lg:text-display-lg">
              <Ano value={y} />
            </h3>
            <ul>
              {list
                .filter((o) => o.year === y)
                .map((o) => (
                  <li key={o.slug} id={o.slug} className="group relative grid scroll-mt-28 grid-cols-[4.5rem_minmax(0,1fr)] items-center gap-x-5 border-b border-line py-4 last:border-b-0 md:grid-cols-[6rem_minmax(0,22rem)_minmax(0,1fr)] md:gap-x-8">
                    <div className="relative aspect-square overflow-hidden rounded-xl bg-pedra-escura">
                      {o.image ? (
                        <Picture image={{ ...o.image, alt: "" }} fill sizes="96px" imgClassName="transition-transform duration-[1200ms] ease-out-expo group-hover:scale-[1.08]" />
                      ) : (
                        <span aria-hidden className="absolute inset-0 grid place-items-center text-small text-mute">
                          Coli
                        </span>
                      )}
                    </div>
                    <div>
                      <p className="display text-[1.375rem] text-azul md:text-[1.5rem]">
                        <ObraButton obra={o} className="underline-offset-4 after:absolute after:inset-0 hover:underline">
                          {o.name}
                        </ObraButton>
                      </p>
                      <p className="mt-1.5 text-small text-mute">
                        {o.city} · {o.region}
                      </p>
                      <p className="mt-0.5 text-small text-mute md:hidden">{detalhes(o)}</p>
                    </div>
                    <p className="hidden text-body tabular-nums text-grafite md:block">
                      {o.units} unidades
                      <span className="block text-small text-mute">{[o.yearLabel, o.area ? `${fmt(o.area)} m²` : ""].filter(Boolean).join(" · ")}</span>
                    </p>
                  </li>
                ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
