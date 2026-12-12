"use client";

import { useEffect, useRef, useState } from "react";
import { Picture } from "@/components/ui/Picture";
import type { MediaImage } from "@/lib/media";
import { useReducedMotion } from "@/lib/useReducedMotion";

/**
 * Sequencia de fotos no mesmo quadro: troca sozinha, com dissolucao, e tem pontos para
 * escolher a foto. No celular, deslizar o dedo para o lado troca a foto. Para quem pede menos
 * movimento, so troca pelo clique ou pelo dedo.
 * O container precisa ter tamanho definido (aspect-ratio ou altura).
 */
export function PhotoSlides({ images, sizes, interval = 4500, className = "" }: { images: MediaImage[]; sizes: string; interval?: number; className?: string }) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduced = useReducedMotion();
  const touch = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    if (reduced || paused || images.length < 2) return;
    const id = window.setTimeout(() => setActive((i) => (i + 1) % images.length), interval);
    return () => window.clearTimeout(id);
  }, [active, paused, reduced, images.length, interval]);

  return (
    <div
      className={`relative overflow-hidden [touch-action:pan-y] ${className}`} onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={(e) => (touch.current = { x: e.touches[0].clientX, y: e.touches[0].clientY })}
      onTouchEnd={(e) => {
        const from = touch.current;
        touch.current = null;
        if (!from || images.length < 2) return;
        const dx = e.changedTouches[0].clientX - from.x;
        const dy = e.changedTouches[0].clientY - from.y;
        // So conta como troca um gesto claramente horizontal; o vertical continua rolando a pagina.
        if (Math.abs(dx) < 40 || Math.abs(dx) < Math.abs(dy) * 1.5) return;
        setActive((i) => (i + (dx < 0 ? 1 : -1) + images.length) % images.length);
      }}
    >
      {images.map((image, i) => (
        <div key={image.key} aria-hidden={i !== active} className={`absolute inset-0 transition-opacity duration-1000 ease-out ${i === active ? "opacity-100" : "opacity-0"}`}>
          <Picture image={image} fill sizes={sizes} />
        </div>
      ))}
      <div aria-hidden className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-noite/55 to-transparent" />
      <div className="absolute inset-x-0 bottom-4 flex justify-center gap-2">
        {images.map((image, i) => (
          <button
            key={image.key}
            type="button"
            onClick={() => setActive(i)}
            aria-label={`Foto ${i + 1} de ${images.length}`}
            aria-current={i === active}
            className="grid size-6 cursor-pointer place-items-center"
          >
            <span className={`block h-1.5 rounded-full bg-branco transition-all duration-500 ${i === active ? "w-6" : "w-1.5 opacity-60"}`} />
          </button>
        ))}
      </div>
    </div>
  );
}
