"use client";

import Link from "next/link";
import { useState } from "react";
import { Picture } from "@/components/ui/Picture";
import { decadaDe, regioes, type Obra, type Regiao } from "@/content/obras";

const fmt = (n: number) => n.toLocaleString("pt-BR", { maximumFractionDigits: 0 });

/** Acervo completo em linha do tempo por decada, com filtro por regiao. */
export function Acervo({ items }: { items: Obra[] }) {
  const [region, setRegion] = useState<Regiao | "Todas">("Todas");
  const list = items.filter((o) => region === "Todas" || o.region === region);
  const decades = [...new Set(list.map((o) => decadaDe(o.year)))].sort((a, b) => b - a);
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

      <div className="mt-12">
        {decades.map((d) => (
          <section key={d} aria-label={`Anos ${d}`} className="grid gap-x-10 border-t border-line py-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,3.2fr)] lg:py-14">
            <h3 className="display mb-8 text-display-xl font-light text-azul lg:sticky lg:top-28 lg:mb-0 lg:self-start">{d}</h3>
            <ul>
              {list
                .filter((o) => decadaDe(o.year) === d)
                .map((o) => (
                  <li key={o.slug} id={o.slug} className="relative grid scroll-mt-28 grid-cols-[4.5rem_minmax(0,1fr)] items-center gap-x-5 border-b border-line py-4 last:border-b-0 md:grid-cols-[6rem_minmax(0,1.6fr)_minmax(0,1fr)_auto] md:gap-x-8">
                    <div className="relative aspect-square overflow-hidden rounded-xl bg-pedra-escura">
                      {o.image ? <Picture image={{ ...o.image, alt: "" }} fill sizes="96px" /> : <span aria-hidden className="absolute inset-0 grid place-items-center text-small text-mute">Coli</span>}
                    </div>
                    <div>
                      <p className="display text-[1.375rem] text-azul md:text-[1.5rem]">
                        <Link href={`/obras-entregues/${o.slug}`} className="underline-offset-4 after:absolute after:inset-0 hover:underline">
                          {o.name}
                        </Link>
                      </p>
                      <p className="mt-1 text-small text-mute md:hidden">
                        {o.city} · {o.yearLabel ?? o.year} · {o.units} unidades
                      </p>
                    </div>
                    <p className="hidden text-body text-grafite md:block">
                      {o.city}
                      <span className="block text-small text-mute">{o.region}</span>
                    </p>
                    <p className="hidden text-right text-body tabular-nums text-grafite md:block">
                      {o.yearLabel ?? o.year}
                      <span className="block text-small text-mute">
                        {o.units} unidades{o.area ? ` · ${fmt(o.area)} m²` : ""}
                      </span>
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
