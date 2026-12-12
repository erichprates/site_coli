"use client";

import { useRef } from "react";
import { Arrow } from "@/components/ui/Button";
import { Picture, RenderTag } from "@/components/ui/Picture";
import type { MediaImage } from "@/lib/media";
import { useDrift } from "@/lib/useDrift";
import { useReducedMotion } from "@/lib/useReducedMotion";

/** Pixels por segundo do movimento continuo. */
const SPEED = 38;

/**
 * Galeria em faixa continua: as imagens passam devagar sozinhas, em formatos alternados
 * (paisagem e retrato), e a faixa recomeca sem emenda. O movimento para com o mouse em cima,
 * com o toque ou com o foco do teclado; da para arrastar e usar as setas.
 * No celular a rolagem e a do navegador, com inercia: ver useDrift.
 */
export function Gallery({ images, label }: { images: MediaImage[]; label: string }) {
  const scroller = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLUListElement>(null);
  const reduced = useReducedMotion();
  const drift = useDrift(scroller, track, { speed: SPEED, mode: "loop", count: images.length, enabled: !reduced });

  const move = (dir: 1 | -1) => {
    const el = scroller.current;
    if (!el) return;
    drift.takeOver(4000);
    el.scrollBy({ left: dir * Math.min(el.clientWidth * 0.6, 720), behavior: "smooth" });
  };
  const btn =
    "absolute top-1/2 z-10 grid size-14 -translate-y-1/2 cursor-pointer place-items-center rounded-full bg-branco text-azul shadow-[0_6px_24px_rgb(20_28_74/0.28)] transition-[background-color,color,transform] duration-300 hover:scale-105 hover:bg-azul hover:text-branco md:size-[4.5rem]";

  return (
    <div>
      <div className="relative">
      <div
        ref={scroller}
        role="region"
        tabIndex={0}
        aria-label={label}
        onPointerEnter={(e) => e.pointerType === "mouse" && drift.setHold(true)}
        onPointerLeave={() => drift.setHold(false)}
        onFocus={() => drift.setHold(true)}
        onBlur={() => drift.setHold(false)}
        className="no-scrollbar overflow-x-auto overflow-y-hidden overscroll-x-contain [touch-action:pan-x_pan-y]"
      >
      {/* Tres copias: a do meio e a que aparece, e sobra faixa para arrastar para os dois lados. */}
      <ul ref={track} className="flex w-max gap-4 px-[var(--spacing-gutter)] will-change-transform md:gap-5">
        {(reduced ? images : [...images, ...images, ...images]).map((image, i) => {
          const copy = !reduced && (i < images.length || i >= images.length * 2);
          return (
            <li key={image.key + i} aria-hidden={copy || undefined} className={`group relative h-[clamp(17rem,56svh,36rem)] shrink-0 overflow-hidden rounded-card bg-pedra-escura ${(i % images.length) % 3 === 1 ? "aspect-[4/5]" : "aspect-[3/2]"}`}>
              <figure className="absolute inset-0">
                <Picture image={copy ? { ...image, alt: "" } : image} fill sizes="(min-width: 1024px) 50vw, 90vw" imgClassName="transition-transform duration-[1600ms] ease-out-expo group-hover:scale-[1.04]" />
                {image.render && <RenderTag />}
              </figure>
            </li>
          );
        })}
      </ul>
      </div>
        <button type="button" onClick={() => move(-1)} aria-label="Imagens anteriores" className={`${btn} left-3 md:left-[var(--spacing-gutter)]`}>
          <Arrow className="size-5 rotate-180 md:size-6" />
        </button>
        <button type="button" onClick={() => move(1)} aria-label="Próximas imagens" className={`${btn} right-3 md:right-[var(--spacing-gutter)]`}>
          <Arrow className="size-5 md:size-6" />
        </button>
      </div>
    </div>
  );
}
