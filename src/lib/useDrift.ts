"use client";

import { useCallback, useEffect, useRef, type RefObject } from "react";

type Options = {
  /** Pixels por segundo. */
  speed: number;
  /** "loop": a faixa tem tres copias e da a volta sem emenda. "bounce": vai ate o fim e volta. */
  mode: "loop" | "bounce";
  /** No modo "loop", quantos itens tem uma copia. */
  count?: number;
  enabled: boolean;
  /** Posicao visivel da faixa e o maximo, para quem precisa saber se esta no comeco ou no fim. */
  onMove?: (pos: number, max: number) => void;
};

/**
 * Movimento automatico de uma faixa horizontal que tambem rola com o dedo.
 *
 * O movimento sozinho e feito com `transform` na faixa de dentro, nunca escrevendo na rolagem:
 * escrever `scrollLeft` a cada quadro briga com o arrasto e com a inercia do toque no celular
 * (a faixa engasga). A rolagem fica toda com o navegador. Quando a pessoa toca, o deslocamento
 * acumulado vira rolagem de uma vez so (`settle`), antes de o gesto comecar, e o movimento so
 * volta depois que a rolagem para de verdade.
 */
export function useDrift(scroller: RefObject<HTMLElement | null>, inner: RefObject<HTMLElement | null>, { speed, mode, count = 0, enabled, onMove }: Options) {
  const state = useRef({ hold: false, resumeAt: 0, settle: () => {} });
  const moved = useRef(onMove);
  useEffect(() => {
    moved.current = onMove;
  }, [onMove]);

  useEffect(() => {
    const el = scroller.current;
    const tr = inner.current;
    if (!el || !tr) return;
    const s = state.current;

    let sl = el.scrollLeft; // rolagem real, atualizada pelo evento de scroll
    let off = 0; // deslocamento automatico, aplicado com transform
    let dir = 1;
    let max = 0;
    let loop = 0;
    let touching = false;
    let visible = false;
    let lastScroll = 0;
    let ownUntil = 0; // ignora o evento de scroll causado por nos mesmos
    let raf = 0;
    let last = performance.now();

    const measure = () => {
      max = Math.max(0, tr.offsetWidth - el.clientWidth);
      const a = tr.children[0] as HTMLElement | undefined;
      const b = tr.children[count] as HTMLElement | undefined;
      loop = mode === "loop" && a && b ? b.offsetLeft - a.offsetLeft : 0;
    };
    const apply = () => {
      tr.style.transform = off ? `translate3d(${-off}px,0,0)` : "";
    };
    const write = (to: number) => {
      ownUntil = performance.now() + 120;
      el.scrollTo({ left: to, behavior: "instant" });
      sl = el.scrollLeft;
    };
    /** Passa o deslocamento automatico para a rolagem, sem a imagem sair do lugar. */
    const settle = () => {
      if (!off) return;
      const to = sl + off;
      off = 0;
      apply();
      write(to);
    };
    s.settle = settle;
    const report = () => moved.current?.(sl + off, max);

    measure();
    if (enabled && mode === "loop" && loop > 0 && max >= 2 * loop) write(loop);
    report();

    const ro = new ResizeObserver(() => {
      measure();
      report();
    });
    ro.observe(el);
    ro.observe(tr);
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting), { threshold: 0.1 });
    io.observe(el);

    const onScroll = () => {
      sl = el.scrollLeft;
      if (performance.now() > ownUntil) lastScroll = performance.now();
      report();
    };
    const onTouchStart = () => {
      touching = true;
      settle();
    };
    const onTouchEnd = (e: TouchEvent) => {
      touching = e.touches.length > 0;
      s.resumeAt = performance.now() + 2500;
    };
    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaX) <= Math.abs(e.deltaY) && !e.shiftKey) return;
      settle();
      s.resumeAt = performance.now() + 2000;
    };
    const onKey = () => {
      settle();
      s.resumeAt = performance.now() + 4000;
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    el.addEventListener("touchstart", onTouchStart, { passive: true });
    el.addEventListener("touchend", onTouchEnd, { passive: true });
    el.addEventListener("touchcancel", onTouchEnd, { passive: true });
    el.addEventListener("wheel", onWheel, { passive: true });
    el.addEventListener("keydown", onKey);

    const tick = (now: number) => {
      const dt = Math.min(now - last, 64) / 1000;
      last = now;
      // So anda com a faixa na tela, sem dedo, e com a rolagem (inclusive a inercia) parada.
      const idle = enabled && visible && !touching && !s.hold && now >= s.resumeAt && now - lastScroll > 180;
      if (idle && mode === "loop" && loop > 0 && max >= 2 * loop) {
        // A pessoa pode ter parado em outra copia: volta para a do meio (imagem identica).
        if (sl < loop || sl >= 2 * loop) {
          let to = sl + off;
          while (to >= 2 * loop) to -= loop;
          while (to < loop) to += loop;
          off = 0;
          write(to);
        }
        off += speed * dt;
        if (sl + off >= 2 * loop) off -= loop;
        apply();
      } else if (idle && mode === "bounce" && max > 0) {
        let pos = sl + off + dir * speed * dt;
        if (pos >= max) {
          pos = max;
          dir = -1;
        } else if (pos <= 0) {
          pos = 0;
          dir = 1;
        }
        off = pos - sl;
        apply();
        report();
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      el.removeEventListener("scroll", onScroll);
      el.removeEventListener("touchstart", onTouchStart);
      el.removeEventListener("touchend", onTouchEnd);
      el.removeEventListener("touchcancel", onTouchEnd);
      el.removeEventListener("wheel", onWheel);
      el.removeEventListener("keydown", onKey);
      settle();
      s.settle = () => {};
    };
  }, [scroller, inner, speed, mode, count, enabled]);

  /** Para o movimento enquanto `on` (mouse em cima, foco, janela aberta). */
  const setHold = useCallback((on: boolean) => {
    state.current.hold = on;
  }, []);
  /** Antes de rolar por codigo (setas): acerta a rolagem e segura o movimento por `ms`. */
  const takeOver = useCallback((ms: number) => {
    state.current.settle();
    state.current.resumeAt = performance.now() + ms;
  }, []);
  return { setHold, takeOver };
}
