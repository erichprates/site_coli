"use client";

import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/Button";
import { CoMark } from "@/components/ui/CoPattern";
import { Logo } from "@/components/ui/Logo";
import { mainNav, secondaryNav, site } from "@/content/site";
import { ease } from "@/lib/motion";
import { useReducedMotion } from "@/lib/useReducedMotion";

/**
 * Header fixo.
 * - No topo: transparente, de borda a borda. Texto branco nas paginas que abrem com foto
 *   ou video escuro (HERO_PATHS), azul nas paginas de fundo claro.
 * - Ao rolar: encolhe para uma pilula azul centralizada.
 * - Abaixo de 1024px: botao de menu que abre uma tela cheia azul com os links grandes,
 *   em cortina de cima para baixo.
 */
const HERO_PATHS = ["/", "/empreendimentos/"];

function opensOnDark(pathname: string) {
  return HERO_PATHS.some((p) => (p.endsWith("/") && p !== "/" ? pathname.startsWith(p) : pathname === p));
}

export function Header() {
  const pathname = usePathname();
  const onDark = opensOnDark(pathname);
  const reduced = useReducedMotion();
  const { scrollY } = useScroll();
  const [compact, setCompact] = useState(false);
  const [open, setOpen] = useState(false);

  useMotionValueEvent(scrollY, "change", (y) => setCompact(y > 80));

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  const light = compact || onDark;

  return (
    <>
      <header className="pointer-events-none fixed inset-x-0 top-0 z-50 flex justify-center px-gutter pt-3 md:pt-5">
        <div
          className={`pointer-events-auto flex w-full items-center justify-between gap-6 transition-all duration-700 ease-out-expo ${light ? "text-branco" : "text-azul"} ${
            compact ? "max-w-[64rem] rounded-full bg-azul py-2 pl-6 pr-2 shadow-[0_12px_40px_-12px_rgb(20_28_74/0.55)]" : "max-w-[112rem] rounded-none bg-transparent py-2 pl-0 pr-0"
          }`}
        >
          <Link href="/" aria-label="Coli, página inicial" className="flex shrink-0 items-center">
            <Logo className={`w-auto transition-all duration-700 ease-out-expo ${compact ? "h-9" : "h-12 md:h-14"}`} />
          </Link>

          <nav aria-label="Principal" className="hidden items-center gap-1 lg:flex">
            {mainNav.map((item) => {
              const active = pathname === item.href || pathname.startsWith(item.href + "/");
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`group relative whitespace-nowrap rounded-full px-2.5 py-2 xl:px-4 text-small font-medium tracking-[-0.01em] transition-colors duration-300 ${light ? "hover:bg-branco/12" : "hover:bg-azul/8"}`}
                >
                  {item.label}
                  <span aria-hidden className={`absolute inset-x-2.5 bottom-1 h-px xl:inset-x-4 origin-left bg-current transition-transform duration-500 ease-out-expo ${active ? "scale-x-100" : "scale-x-0"}`} />
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <span className="hidden sm:block">
              <Button href="/contato" variant={light ? "branco" : "azul"} size="sm">
                Fale com um consultor
              </Button>
            </span>
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label="Abrir menu"
              aria-expanded={open}
              className={`grid size-10 place-items-center rounded-full lg:hidden ${light ? "bg-branco/15" : "bg-azul/10"}`}
            >
              <span className="flex flex-col gap-[5px]">
                <span className="block h-px w-[18px] bg-current" />
                <span className="block h-px w-[18px] bg-current" />
              </span>
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            data-lenis-prevent
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            className="fixed inset-0 z-[60] flex flex-col overflow-y-auto bg-azul px-gutter pb-8 pt-3 text-branco lg:hidden"
            initial={reduced ? { opacity: 0 } : { clipPath: "inset(0% 0% 100% 0%)" }}
            animate={reduced ? { opacity: 1 } : { clipPath: "inset(0% 0% 0% 0%)" }}
            exit={reduced ? { opacity: 0 } : { clipPath: "inset(0% 0% 100% 0%)" }}
            transition={{ duration: 0.7, ease: ease.inOut }}
          >
            <CoMark className="absolute -bottom-10 -right-24 w-[130vw] max-w-none text-azul-claro" />
            <div className="relative flex items-center justify-between py-2">
              <Logo className="h-12 w-auto" />
              <button type="button" onClick={() => setOpen(false)} aria-label="Fechar menu" className="grid size-10 place-items-center rounded-full bg-branco/15">
                <svg viewBox="0 0 16 16" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden>
                  <path d="m3 3 10 10M13 3 3 13" />
                </svg>
              </button>
            </div>

            <nav aria-label="Principal" className="relative mt-10 flex flex-col">
              {mainNav.map((item, i) => (
                <span key={item.href} className="overflow-hidden border-b border-line-light">
                  <motion.span
                    className="block"
                    initial={reduced ? false : { y: "110%" }}
                    animate={{ y: 0 }}
                    transition={{ duration: 0.8, ease: ease.out, delay: 0.25 + i * 0.07 }}
                  >
                    <Link href={item.href} onClick={() => setOpen(false)} className="display flex items-center justify-between py-4 text-[clamp(2rem,9.5vw,3.25rem)] font-light">
                      {item.label}
                      <span aria-hidden className="text-xl opacity-60">
                        ↗
                      </span>
                    </Link>
                  </motion.span>
                </span>
              ))}
            </nav>

            <motion.div
              className="relative mt-8 grid grid-cols-2 gap-x-6 gap-y-3 text-small"
              initial={reduced ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: ease.out, delay: 0.65 }}
            >
              {secondaryNav.map((item) => (
                <Link key={item.href} href={item.href} onClick={() => setOpen(false)} className="text-branco/85 underline-offset-4 hover:underline">
                  {item.label}
                </Link>
              ))}
            </motion.div>

            <motion.div
              className="relative mt-auto pt-10"
              initial={reduced ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: ease.out, delay: 0.75 }}
            >
              <p className="lead max-w-[14ch]">{site.slogan}</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
