"use client";

import { motion, useMotionTemplate, useScroll, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { RevealLines } from "@/components/motion/RevealLines";
import { Button } from "@/components/ui/Button";
import { asset } from "@/lib/media";
import { useReducedMotion } from "@/lib/useReducedMotion";

type Props = {
  headline: string[];
  support: string;
  alt: string;
  primary: { label: string; href: string };
  secondary: { label: string; href: string };
};

const V = "/media/video";

/**
 * Hero da home: video em tela cheia com o slogan.
 *
 * Ao rolar, o video recua para dentro de uma moldura de cantos arredondados, com um zoom
 * lento, e a pedra da pagina aparece em volta. A secao fica presa na tela enquanto isso.
 *
 * Desempenho: a capa e uma imagem leve (retrato no celular, paisagem no computador) e o
 * video so comeca a baixar depois que ela chegou. No celular com conexao lenta, com
 * economia de dados ligada, ou para quem pede menos movimento, fica so a imagem.
 */
export function HeroVideo({ headline, support, alt, primary, secondary }: Props) {
  const ref = useRef<HTMLElement>(null);
  const coverRef = useRef<HTMLImageElement>(null);
  const reduced = useReducedMotion();
  const [coverReady, setCoverReady] = useState(false);
  const [useVideo, setUseVideo] = useState(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const id = requestAnimationFrame(() => coverRef.current?.complete && setCoverReady(true));
    return () => cancelAnimationFrame(id);
  }, []);

  useEffect(() => {
    if (!coverReady || reduced) return;
    const conn = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
    const mobile = window.matchMedia("(max-width: 767px)").matches;
    const slow = !!conn && (conn.saveData === true || /(^|-)2g$|^3g$/.test(conn.effectiveType ?? ""));
    if (mobile && slow) return;
    if (conn?.saveData) return;
    // Espera a pagina assentar antes de pedir o video, para ele nao disputar a rede com a abertura.
    const id = window.setTimeout(() => setUseVideo(true), 900);
    return () => window.clearTimeout(id);
  }, [coverReady, reduced]);

  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const top = useTransform(p, [0, 1], [0, 88]);
  const side = useTransform(p, [0, 1], [0, 3]);
  const radius = useTransform(p, [0, 1], [0, 28]);
  const clipPath = useMotionTemplate`inset(${top}px ${side}vw ${side}vw ${side}vw round ${radius}px)`;
  const mediaScale = useTransform(p, [0, 1], [1, 1.12]);
  const textY = useTransform(p, [0, 1], ["0svh", "-5svh"]);
  const textX = useTransform(p, [0, 1], ["0vw", "3vw"]);
  const textScale = useTransform(p, [0, 1], [1, 0.8]);
  // Opacidade calculada por funcao, e nao por faixas: com faixas o Framer entrega a animacao
  // ao navegador (ViewTimeline), que media o progresso errado e deixava o apoio e os botoes
  // meio apagados ja no topo da pagina.
  const hintOpacity = useTransform(p, (v) => 0.85 * (1 - Math.min(v / 0.12, 1)));
  const ctaOpacity = useTransform(p, (v) => 1 - Math.min(v / 0.35, 1));

  return (
    <section ref={ref} className={reduced ? "relative h-svh" : "relative h-[150svh]"} aria-label="Abertura">
      <div className="sticky top-0 h-svh overflow-hidden bg-pedra">
        <motion.div className="absolute inset-0 bg-noite" style={reduced ? undefined : { clipPath }}>
          <motion.div className="absolute inset-0" style={reduced ? undefined : { scale: mediaScale }}>
            <picture>
              <source media="(min-width: 768px)" type="image/avif" srcSet={asset(`${V}/hero-poster.avif`)} />
              <source media="(min-width: 768px)" type="image/webp" srcSet={asset(`${V}/hero-poster.webp`)} />
              <source type="image/avif" srcSet={asset(`${V}/hero-poster-m.avif`)} />
              <source type="image/webp" srcSet={asset(`${V}/hero-poster-m.webp`)} />
              <img
                ref={coverRef}
                src={asset(`${V}/hero-poster.jpg`)}
                alt={alt}
                width={1600}
                height={900}
                fetchPriority="high"
                loading="eager"
                decoding="async"
                onLoad={() => setCoverReady(true)}
                onError={() => setCoverReady(true)}
                className="absolute inset-0 size-full object-cover"
              />
            </picture>
            {useVideo && (
              <video
                className={`absolute inset-0 size-full object-cover transition-opacity duration-1000 ${playing ? "opacity-100" : "opacity-0"}`}
                autoPlay
                muted
                loop
                playsInline
                preload="auto"
                aria-hidden
                tabIndex={-1}
                onPlaying={() => setPlaying(true)}
              >
                <source src={asset(`${V}/hero-m.mp4`)} type="video/mp4" media="(max-width: 767px)" />
                <source src={asset(`${V}/hero.webm`)} type="video/webm" />
                <source src={asset(`${V}/hero.mp4`)} type="video/mp4" />
              </video>
            )}
          </motion.div>
          {/* Veu azul noite: garante contraste do texto branco sobre o mar claro. */}
          <div className="absolute inset-0 bg-noite/45" />
          <div className="absolute inset-0 bg-gradient-to-t from-noite/85 via-noite/20 to-noite/50" />
        </motion.div>

        <motion.div
          className="container-page absolute inset-x-0 bottom-0 origin-bottom-left pb-[clamp(5.5rem,12svh,8.5rem)] text-branco"
          style={reduced ? undefined : { y: textY, x: textX, scale: textScale }}
        >
          <RevealLines as="h1" lines={headline} className="display text-hero font-light" delay={1.2} onLoad />
          <motion.div className="mt-8 flex flex-col gap-7 md:mt-10 md:flex-row md:items-end md:justify-between" style={reduced ? undefined : { opacity: ctaOpacity }}>
            <p className="rise lead max-w-[30ch] text-branco/90" style={{ ["--rise-delay" as string]: "1.7s" }}>
              {support}
            </p>
            <div className="rise flex flex-wrap gap-3" style={{ ["--rise-delay" as string]: "1.85s" }}>
              <Button href={primary.href} variant="branco" size="lg">
                {primary.label}
              </Button>
              <Button href={secondary.href} variant="outline-light" size="lg" arrow={false}>
                {secondary.label}
              </Button>
            </div>
          </motion.div>
        </motion.div>

        <motion.p aria-hidden className="label pointer-events-none absolute inset-x-0 bottom-6 hidden text-center text-branco md:block" style={{ opacity: hintOpacity }}>
          Role para conhecer ↓
        </motion.p>
      </div>
    </section>
  );
}
