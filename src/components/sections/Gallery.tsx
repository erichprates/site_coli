"use client";

import { useEffect, useRef } from "react";
import { Arrow } from "@/components/ui/Button";
import { Picture, RenderTag } from "@/components/ui/Picture";
import type { MediaImage } from "@/lib/media";
import { useReducedMotion } from "@/lib/useReducedMotion";

/** Pixels por segundo do movimento continuo. */
const SPEED = 38;

/**
 * Galeria em faixa continua: as imagens passam devagar sozinhas, em formatos alternados
 * (paisagem e retrato), e a faixa recomeca sem emenda. O movimento para com o mouse em cima,
 * com o toque ou com o foco do teclado; da para arrastar e usar as setas.
 */
export function Gallery({ images, label }: { images: MediaImage[]; label: string }) {
  const track = useRef<HTMLUListElement>(null);
  const hold = useRef(false);
  const resumeAt = useRef(0);
  const reduced = useReducedMotion();

  useEffect(() => {
    const el = track.current;
    if (!el || reduced) return;
    let raf = 0;
    let last = performance.now();
    let pos = el.scrollLeft;
    let visible = false;
    const io = new IntersectionObserver(([entry]) => (visible = entry.isIntersecting));
    io.observe(el);

    const tick = (now: number) => {
      const dt = Math.min(now - last, 64) / 1000;
      last = now;
      const first = el.children[0] as HTMLElement | undefined;
      const copy = el.children[images.length] as HTMLElement | undefined;
      const loop = first && copy ? copy.offsetLeft - first.offsetLeft : 0;
      if (hold.current || now < resumeAt.current || !visible) {
        pos = el.scrollLeft;
      } else {
        pos += SPEED * dt;
        el.scrollLeft = pos;
      }
      // Passou de uma volta inteira (sozinho ou arrastando): volta o equivalente, sem salto visivel.
      if (loop > 0 && el.scrollLeft >= loop) {
        pos = el.scrollLeft - loop;
        el.scrollLeft = pos;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
    };
  }, [images.length, reduced]);

  const pause = (ms: number) => (resumeAt.current = performance.now() + ms);
  const move = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    pause(4000);
    el.scrollBy({ left: dir * Math.min(el.clientWidth * 0.6, 720), behavior: "smooth" });
  };
  const btn =
    "absolute top-1/2 z-10 grid size-14 -translate-y-1/2 cursor-pointer place-items-center rounded-full bg-branco text-azul shadow-[0_6px_24px_rgb(20_28_74/0.28)] transition-[background-color,color,transform] duration-300 hover:scale-105 hover:bg-azul hover:text-branco md:size-[4.5rem]";

  return (
    <div>
      <div className="relative">
      <ul
        ref={track}
        tabIndex={0}
        aria-label={label}
        onPointerEnter={(e) => e.pointerType === "mouse" && (hold.current = true)}
        onPointerLeave={() => (hold.current = false)}
        onTouchStart={() => (hold.current = true)}
        onTouchEnd={() => ((hold.current = false), pause(2500))}
        onFocus={() => (hold.current = true)}
        onBlur={() => (hold.current = false)}
        onWheel={() => pause(1500)}
        className="no-scrollbar flex gap-4 overflow-x-auto overflow-y-hidden overscroll-x-contain px-[var(--spacing-gutter)] [touch-action:pan-x_pan-y] md:gap-5"
      >
        {[...images, ...images].map((image, i) => {
          const copy = i >= images.length;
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
