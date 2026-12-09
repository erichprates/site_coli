"use client";

import { useEffect, useRef } from "react";
import { Arrow } from "@/components/ui/Button";

/**
 * Chamada que acompanha o ponteiro do mouse sobre o elemento pai (que precisa ser `relative`).
 * Ao entrar, surge um ponto no ponteiro e o botao cresce a partir dele, do centro para fora;
 * depois segue o ponteiro com um atraso suave e, ao sair, volta ao ponto e some. So para mouse:
 * em tela de toque nao aparece.
 */
export function FollowCta({ label }: { label: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    const host = el?.parentElement;
    if (!el || !host) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    let x = 0;
    let y = 0;
    let vx = 0;
    let vy = 0;
    let tx = 0;
    let ty = 0;
    let raf = 0;
    let on = false;
    // Segue o ponteiro com um atraso suave, sem deformar.
    const tick = () => {
      vx = (tx - x) * 0.16;
      vy = (ty - y) * 0.16;
      x += vx;
      y += vy;
      el.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;
      const moving = Math.abs(tx - x) > 0.3 || Math.abs(ty - y) > 0.3;
      raf = on || moving ? requestAnimationFrame(tick) : 0;
    };
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const r = host.getBoundingClientRect();
      tx = e.clientX - r.left;
      ty = e.clientY - r.top;
      if (!on) {
        on = true;
        x = tx;
        y = ty;
        vx = 0;
        vy = 0;
        el.dataset.on = "true";
      }
      if (!raf) raf = requestAnimationFrame(tick);
    };
    const leave = () => {
      on = false;
      el.dataset.on = "false";
    };
    host.addEventListener("pointermove", move);
    host.addEventListener("pointerleave", leave);
    return () => {
      host.removeEventListener("pointermove", move);
      host.removeEventListener("pointerleave", leave);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <span ref={ref} data-on="false" aria-hidden className="group/cta pointer-events-none absolute left-0 top-0 z-10 will-change-transform">
      {/* Entrada: surge um ponto branco no ponteiro; o botao cresce a partir dele, do centro
          para fora, e as letras aparecem em seguida. Na saida, volta ao ponto e some. */}
      <span className="cta-pill relative inline-flex h-12 items-center gap-3 whitespace-nowrap rounded-control bg-branco px-6 text-small font-medium text-azul">
        <span>
          {[...label].map((ch, i) => (
            <span key={i} style={{ ["--d" as string]: `${420 + i * 22}ms` }} className="cta-letter inline-block">
              {ch === " " ? "\u00A0" : ch}
            </span>
          ))}
        </span>
        <span className="cta-letter inline-flex" style={{ ["--d" as string]: "780ms" }}>
          <Arrow className="animate-[cta-nudge_1.6s_ease-in-out_infinite]" />
        </span>
      </span>
    </span>
  );
}
