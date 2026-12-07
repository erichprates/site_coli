"use client";

import Link from "next/link";
import { useRef } from "react";
import { FadeUp } from "@/components/motion/FadeUp";
import { Arrow } from "@/components/ui/Button";
import { Picture } from "@/components/ui/Picture";
import type { Obra } from "@/content/obras";

/**
 * Carrossel horizontal de obras entregues. Rola com o dedo, com o trackpad ou pelas setas;
 * cada card encaixa no lugar (scroll-snap). Funciona tambem pelo teclado.
 */
export function ObrasCarousel({ items }: { items: Obra[] }) {
  const track = useRef<HTMLUListElement>(null);
  const move = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    const card = el.querySelector("li");
    el.scrollBy({ left: dir * ((card?.clientWidth ?? 320) + 20), behavior: "smooth" });
  };
  return (
    <div>
      <ul ref={track} data-lenis-prevent-touch tabIndex={0} aria-label="Obras entregues em destaque" className="no-scrollbar overflow-y-hidden overscroll-x-contain [touch-action:pan-x_pan-y] -mx-[var(--spacing-gutter)] flex snap-x snap-mandatory gap-5 overflow-x-auto px-[var(--spacing-gutter)] pb-2 [scroll-padding-inline:var(--spacing-gutter)]">
        {items.map((o, i) => (
          <li key={o.slug} className="w-[72vw] shrink-0 snap-start sm:w-[42vw] lg:w-[27vw] xl:w-[22vw]">
            <FadeUp delay={Math.min(i, 4) * 0.07}>
              <Link href={`/obras-entregues/${o.slug}`} className="group block">
                <div className="relative aspect-[4/5] overflow-hidden rounded-card bg-pedra-escura">
                  {o.image && <Picture image={o.image} fill sizes="(min-width: 1280px) 22vw, (min-width: 1024px) 27vw, (min-width: 640px) 42vw, 72vw" imgClassName="transition-transform duration-[1600ms] ease-out-expo group-hover:scale-[1.06]" />}
                </div>
                <div className="mt-4 flex items-baseline justify-between gap-4 border-b border-line pb-4">
                  <h3 className="display text-[1.5rem] text-azul">{o.name}</h3>
                  <span className="shrink-0 text-small tabular-nums text-mute">{o.yearLabel ?? o.year}</span>
                </div>
                <p className="mt-3 text-small text-mute">
                  {o.city} · {o.units} apartamentos
                </p>
              </Link>
            </FadeUp>
          </li>
        ))}
      </ul>
      <div className="mt-8 flex gap-2">
        <button type="button" onClick={() => move(-1)} aria-label="Obras anteriores" className="grid size-12 cursor-pointer place-items-center rounded-full border border-grafite/25 text-grafite transition-colors duration-300 hover:border-azul hover:bg-azul hover:text-branco">
          <Arrow className="rotate-180" />
        </button>
        <button type="button" onClick={() => move(1)} aria-label="Próximas obras" className="grid size-12 cursor-pointer place-items-center rounded-full border border-grafite/25 text-grafite transition-colors duration-300 hover:border-azul hover:bg-azul hover:text-branco">
          <Arrow />
        </button>
      </div>
    </div>
  );
}
