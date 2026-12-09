"use client";

import { useEffect, useRef, useState } from "react";
import { FadeUp } from "@/components/motion/FadeUp";
import { ObraModal } from "@/components/sections/ObraModal";
import { Arrow } from "@/components/ui/Button";
import { Picture } from "@/components/ui/Picture";
import type { Obra } from "@/content/obras";

/**
 * Faixa de obras entregues. Anda sozinha, devagar, e para quando o mouse esta em cima, quando
 * alguem rola com o dedo ou usa as setas. As laterais esmaecem e as setas ficam uma de cada
 * lado. Clicar em uma obra abre o resumo dela em uma janela.
 */
export function ObrasCarousel({ items }: { items: Obra[] }) {
  const track = useRef<HTMLUListElement>(null);
  const anim = useRef(0);
  const hold = useRef({ hover: false, until: 0, modal: false });
  const [edge, setEdge] = useState({ start: true, end: false });
  const [open, setOpen] = useState<Obra | null>(null);

  useEffect(() => {
    hold.current.modal = open !== null;
  }, [open]);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const sync = () => {
      const max = el.scrollWidth - el.clientWidth;
      const start = el.scrollLeft <= 2;
      const end = el.scrollLeft >= max - 2;
      setEdge((e) => (e.start === start && e.end === end ? e : { start, end }));
    };
    sync();
    el.addEventListener("scroll", sync, { passive: true });
    window.addEventListener("resize", sync);

    // Movimento automatico: vai ate o fim e volta.
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let visible = false;
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting), { threshold: 0.2 });
    io.observe(el);
    let raf = 0;
    let last = performance.now();
    let pos = el.scrollLeft;
    let dir = 1;
    const tick = (now: number) => {
      const dt = Math.min(now - last, 50);
      last = now;
      const h = hold.current;
      if (!still && visible && !h.hover && !h.modal && now > h.until) {
        const max = el.scrollWidth - el.clientWidth;
        if (Math.abs(el.scrollLeft - pos) > 2) pos = el.scrollLeft;
        pos += dir * 0.032 * dt;
        if (pos >= max) {
          pos = max;
          dir = -1;
        } else if (pos <= 0) {
          pos = 0;
          dir = 1;
        }
        el.scrollLeft = pos;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    const pause = () => (hold.current.until = performance.now() + 3500);
    el.addEventListener("touchstart", pause, { passive: true });
    el.addEventListener("touchmove", pause, { passive: true });
    el.addEventListener("wheel", pause, { passive: true });
    return () => {
      el.removeEventListener("scroll", sync);
      window.removeEventListener("resize", sync);
      el.removeEventListener("touchstart", pause);
      el.removeEventListener("touchmove", pause);
      el.removeEventListener("wheel", pause);
      io.disconnect();
      cancelAnimationFrame(raf);
      cancelAnimationFrame(anim.current);
    };
  }, []);

  const move = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    const card = el.querySelector("li");
    const step = (card?.clientWidth ?? 220) + 16;
    // Avanca quantos cards inteiros cabem na tela, menos um, para manter uma referencia do grupo anterior.
    const group = Math.max(1, Math.floor(el.clientWidth / step) - 1) * step;
    const max = el.scrollWidth - el.clientWidth;
    const from = el.scrollLeft;
    const to = Math.max(0, Math.min(max, Math.round((from + dir * group) / step) * step));
    if (Math.abs(to - from) < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.scrollLeft = to;
      return;
    }
    cancelAnimationFrame(anim.current);
    const t0 = performance.now();
    const dur = 950;
    hold.current.until = t0 + dur + 3500;
    const ease = (t: number) => (t < 0.5 ? 16 * t ** 5 : 1 - (-2 * t + 2) ** 5 / 2);
    const frame = (now: number) => {
      const t = Math.min((now - t0) / dur, 1);
      el.scrollLeft = from + (to - from) * ease(t);
      if (t < 1) anim.current = requestAnimationFrame(frame);
    };
    anim.current = requestAnimationFrame(frame);
  };

  const btn =
    "absolute top-[calc(50%-1.75rem)] z-10 grid size-11 -translate-y-1/2 cursor-pointer place-items-center rounded-full bg-azul text-branco shadow-[0_8px_24px_-8px_rgb(20_28_74/0.7)] transition-[background-color,opacity,transform] duration-300 hover:bg-noite active:scale-95 disabled:pointer-events-none disabled:opacity-0 md:size-12";
  const fade = "linear-gradient(to right, transparent, #000 calc(var(--spacing-gutter) + 2.5rem), #000 calc(100% - var(--spacing-gutter) - 2.5rem), transparent)";

  return (
    <FadeUp>
      <div
        className="relative"
        onPointerEnter={(e) => {
          if (e.pointerType === "mouse") hold.current.hover = true;
        }}
        onPointerLeave={() => (hold.current.hover = false)}
      >
        <ul
          ref={track}
          data-lenis-prevent-touch
          tabIndex={0}
          aria-label="Obras entregues"
          style={{ maskImage: fade, WebkitMaskImage: fade }}
          className="no-scrollbar overflow-y-hidden overscroll-x-contain [touch-action:pan-x_pan-y] -mx-[var(--spacing-gutter)] flex gap-4 overflow-x-auto px-[var(--spacing-gutter)] pb-2"
        >
          {items.map((o) => (
            <li key={o.slug} className="w-[46vw] shrink-0 sm:w-[26vw] lg:w-[16vw] xl:w-[13.5vw]">
              <button type="button" aria-haspopup="dialog" onClick={() => setOpen(o)} className="group block w-full cursor-pointer text-left">
                <div className="relative aspect-[4/5] overflow-hidden rounded-card bg-pedra-escura">
                  {o.image && <Picture image={{ ...o.image, alt: "" }} fill sizes="(min-width: 1280px) 14vw, (min-width: 1024px) 16vw, (min-width: 640px) 26vw, 46vw" imgClassName="transition-transform duration-[1600ms] ease-out-expo group-hover:scale-[1.06]" />}
                  <span aria-hidden className="absolute inset-x-0 bottom-0 h-3/4 bg-gradient-to-t from-noite/90 via-noite/45 to-transparent" />
                  {/* O ano e o protagonista do card: numero grande, em branco cheio. */}
                  <span className="absolute inset-x-4 bottom-4 text-branco">
                    <span className="display block text-[3.5rem] font-light leading-[0.85] tracking-[-0.05em]">{o.year}</span>
                    <span className="display mt-2.5 block text-[1rem] leading-[1.15]">{o.name}</span>
                  </span>
                </div>
                <span className="mt-3 block px-1">
                  <span className="label block text-bronze-texto">{o.city}</span>
                  <span className="mt-1 block text-[0.8125rem] text-mute">{o.units} apartamentos</span>
                </span>
              </button>
            </li>
          ))}
        </ul>
        <button type="button" onClick={() => move(-1)} disabled={edge.start} aria-label="Obras anteriores" className={`${btn} left-0 lg:-left-6`}>
          <Arrow className="rotate-180" />
        </button>
        <button type="button" onClick={() => move(1)} disabled={edge.end} aria-label="Próximas obras" className={`${btn} right-0 lg:-right-6`}>
          <Arrow />
        </button>
      </div>
      {open && <ObraModal obra={open} onClose={() => setOpen(null)} />}
    </FadeUp>
  );
}
