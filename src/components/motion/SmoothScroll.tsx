"use client";

import { MotionConfig } from "framer-motion";
import { ReactLenis, useLenis } from "lenis/react";
import { usePathname } from "next/navigation";
import { useEffect, useRef, type ReactNode } from "react";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { captureUtm } from "@/lib/utm";

/** Ao trocar de pagina, volta ao topo (a menos que o link aponte para um trecho). */
function ScrollToTopOnNavigate() {
  const pathname = usePathname();
  const lenis = useLenis();
  const last = useRef(pathname);
  useEffect(() => {
    captureUtm();
  }, []);
  useEffect(() => {
    if (last.current === pathname) return;
    last.current = pathname;
    if (window.location.hash) return;
    if (lenis) lenis.scrollTo(0, { immediate: true, force: true });
    window.scrollTo(0, 0);
  }, [pathname, lenis]);
  return null;
}

/**
 * Provedores de movimento do site inteiro: scroll suave (Lenis) e configuracao do Framer
 * Motion. Quem pede menos movimento no sistema fica com a rolagem nativa e sem deslocamentos.
 */
export function SmoothScroll({ children }: { children: ReactNode }) {
  const reduced = useReducedMotion();
  return (
    <MotionConfig reducedMotion="user">
      {reduced ? (
        <>
          <ScrollToTopOnNavigate />
          {children}
        </>
      ) : (
        <ReactLenis root options={{ lerp: 0.1, wheelMultiplier: 1 }}>
          <ScrollToTopOnNavigate />
          {children}
        </ReactLenis>
      )}
    </MotionConfig>
  );
}
