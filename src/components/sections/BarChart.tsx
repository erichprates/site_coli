"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { ease, viewport } from "@/lib/motion";
import { useReducedMotion } from "@/lib/useReducedMotion";

export type ChartSerie = { name: string; color: string };
export type ChartGroup = { label: string; values: number[] };

const fmt = {
  percent: (v: number) => `${v.toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}%`,
  inteiro: (v: number) => v.toLocaleString("pt-BR"),
};

/**
 * Grafico de barras horizontais: um grupo por linha (um ano, por exemplo) e uma barra por
 * serie, com o valor escrito na ponta. As barras crescem ao entrar na tela. Com o mouse (ou o
 * foco) em uma barra, as outras recuam e aparece a leitura completa. Os mesmos numeros vao em
 * uma tabela para leitores de tela.
 */
export function BarChart({ series, groups, max, unit, caption }: { series: ChartSerie[]; groups: ChartGroup[]; max: number; unit: keyof typeof fmt; caption: string }) {
  const [hover, setHover] = useState<string | null>(null);
  const reduced = useReducedMotion();
  const f = fmt[unit];
  const multi = series.length > 1;

  return (
    <figure>
      {multi && (
        <ul className="mb-6 flex flex-wrap gap-x-6 gap-y-2 text-small text-grafite">
          {series.map((s) => (
            <li key={s.name} className="flex items-center gap-2">
              <span aria-hidden className="size-3 rounded-[3px]" style={{ background: s.color }} />
              {s.name}
            </li>
          ))}
        </ul>
      )}

      <div aria-hidden className="space-y-5" onPointerLeave={() => setHover(null)}>
        {groups.map((g, gi) => (
          <div key={g.label} className="grid grid-cols-[4.5rem_minmax(0,1fr)] items-center gap-3 md:grid-cols-[6.5rem_minmax(0,1fr)]">
            <p className="text-small font-medium leading-tight text-grafite">{g.label}</p>
            <div className="space-y-[2px] border-l border-line py-1">
              {g.values.map((v, si) => {
                const id = `${gi}-${si}`;
                const dim = hover !== null && hover !== id;
                return (
                  <div key={id} className="relative flex items-center gap-2.5 py-[3px]" onPointerEnter={() => setHover(id)}>
                    <motion.span
                      className="block h-4 origin-left rounded-r-[4px] transition-opacity duration-300"
                      style={{ width: `${(v / max) * 78}%`, background: series[si].color, opacity: dim ? 0.35 : 1 }}
                      initial={reduced ? false : { scaleX: 0 }}
                      whileInView={{ scaleX: 1 }}
                      viewport={viewport}
                      transition={{ duration: 1.1, ease: ease.out, delay: gi * 0.1 + si * 0.06 }}
                    />
                    <span className={`whitespace-nowrap text-small tabular-nums transition-opacity duration-300 ${si === 0 ? "font-medium text-grafite" : "text-mute"} ${dim ? "opacity-40" : ""}`}>{f(v)}</span>
                    {hover === id && (
                      <span className="pointer-events-none absolute -top-8 left-2 z-10 whitespace-nowrap rounded-md bg-grafite px-2.5 py-1.5 text-[0.75rem] text-branco shadow-lg">
                        {multi ? `${series[si].name} · ` : ""}
                        {g.label}: {f(v)}
                      </span>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      <table className="sr-only">
        <caption>{caption}</caption>
        <thead>
          <tr>
            <th scope="col">Período</th>
            {series.map((s) => (
              <th key={s.name} scope="col">
                {s.name}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {groups.map((g) => (
            <tr key={g.label}>
              <th scope="row">{g.label}</th>
              {g.values.map((v, i) => (
                <td key={i}>{f(v)}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </figure>
  );
}
