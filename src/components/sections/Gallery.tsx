"use client";

import { useRef } from "react";
import { Arrow } from "@/components/ui/Button";
import { Picture, RenderTag } from "@/components/ui/Picture";
import type { MediaImage } from "@/lib/media";

/** Galeria horizontal de fotos grandes, com encaixe e setas. */
export function Gallery({ images, label }: { images: MediaImage[]; label: string }) {
  const track = useRef<HTMLUListElement>(null);
  const move = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    const card = el.querySelector("li");
    el.scrollBy({ left: dir * ((card?.clientWidth ?? 600) + 20), behavior: "smooth" });
  };
  return (
    <div>
      <ul ref={track} tabIndex={0} aria-label={label} className="no-scrollbar overflow-y-hidden overscroll-x-contain [touch-action:pan-x_pan-y] flex snap-x snap-mandatory gap-5 overflow-x-auto px-[var(--spacing-gutter)] [scroll-padding-inline:var(--spacing-gutter)]">
        {images.map((image, i) => (
          <li key={image.key + i} className="relative aspect-[4/5] w-[84vw] shrink-0 snap-start overflow-hidden rounded-card bg-pedra-escura sm:aspect-[3/2] sm:w-[76vw] lg:w-[62vw]">
            <figure className="absolute inset-0">
              <Picture image={image} fill sizes="(min-width: 1024px) 62vw, (min-width: 640px) 76vw, 130vw" />
              {image.render && <RenderTag />}
            </figure>
          </li>
        ))}
      </ul>
      <div className="container-page mt-7 flex items-center justify-between">
        <p className="text-small text-mute">{images.length} imagens. Arraste para o lado.</p>
        <div className="flex gap-2">
          <button type="button" onClick={() => move(-1)} aria-label="Imagem anterior" className="grid size-12 cursor-pointer place-items-center rounded-full border border-grafite/25 text-grafite transition-colors duration-300 hover:border-azul hover:bg-azul hover:text-branco">
            <Arrow className="rotate-180" />
          </button>
          <button type="button" onClick={() => move(1)} aria-label="Próxima imagem" className="grid size-12 cursor-pointer place-items-center rounded-full border border-grafite/25 text-grafite transition-colors duration-300 hover:border-azul hover:bg-azul hover:text-branco">
            <Arrow />
          </button>
        </div>
      </div>
    </div>
  );
}
