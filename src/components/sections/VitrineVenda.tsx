"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Arrow } from "@/components/ui/Button";
import { Chip } from "@/components/ui/Chip";
import { Picture } from "@/components/ui/Picture";
import type { Empreendimento } from "@/content/empreendimentos";
import { asset } from "@/lib/media";
import { useReducedMotion } from "@/lib/useReducedMotion";

/**
 * Vitrine dos empreendimentos a venda: um card grande por empreendimento, um embaixo do outro.
 * O fundo do card e o video do empreendimento (campo `video`); enquanto ele nao existe, a imagem
 * de capa se move devagar o tempo todo, como um plano de video. Nos dois casos o fundo desliza
 * dentro do card conforme a pagina rola.
 */
export function VitrineVenda({ items }: { items: Empreendimento[] }) {
  return (
    <div className="flex flex-col gap-5 md:gap-8">
      {items.map((e, i) => (
        <Card key={e.slug} item={e} index={i} total={items.length} />
      ))}
    </div>
  );
}

function Card({ item, index, total }: { item: Empreendimento; index: number; total: number }) {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-9%", "9%"]);
  const local = item.district.startsWith("[") ? item.city : `${item.district} · ${item.city}`;
  const [tipologia, ...dados] = item.highlights;

  return (
    <article
      ref={ref}
      style={{ ["--rise-delay" as string]: `${0.25 + index * 0.1}s` }}
      className="rise group relative isolate flex min-h-[36rem] flex-col justify-between overflow-hidden rounded-card bg-noite text-branco md:min-h-[40rem] lg:h-[84svh] lg:max-h-[52rem]"
    >
      {/* Fundo: sobra para cima e para baixo, para deslizar com a rolagem sem mostrar a borda. */}
      <motion.div className="absolute inset-x-0 -bottom-[12%] -top-[12%] -z-10" style={{ y: reduced ? 0 : y }}>
        <div className="drift absolute inset-0" style={{ animationDuration: `${22 + index * 5}s`, animationDelay: `${index * -7}s` }}>
          <Picture image={item.cover} fill eager={index === 0} sizes="100vw" imgClassName="transition-transform duration-[1800ms] ease-out-expo group-hover:scale-[1.04]" />
          {item.video && !reduced && <Loop src={asset(item.video)} start={item.videoStart ?? 0} />}
        </div>
      </motion.div>
      <span aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-noite/90 via-noite/20 to-noite/50" />
      <span aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-noite/55 via-transparent to-transparent max-lg:hidden" />

      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 p-5 md:p-8 lg:p-10">
        <div className="flex flex-wrap items-center gap-2">
          <Chip>{item.momento}</Chip>
          <Chip tone="azul">Últimas unidades à venda</Chip>
        </div>
        <p className="flex items-center gap-4 text-[0.75rem] font-medium tracking-wide text-branco/90 [text-shadow:0_1px_4px_rgb(0_0_0/0.75)]">
          {item.cover.render && !item.video && <span>Perspectiva artística</span>}
          <span aria-hidden className="tabular-nums">
            {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
          </span>
        </p>
      </div>

      <div className="grid gap-8 p-5 md:p-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:items-end lg:gap-16 lg:p-10">
        <div>
          <p className="label text-branco/85">{local}</p>
          {/* O logo faz as vezes de titulo; o nome em texto fica para leitores de tela e para o Google. */}
          <h2 className="mt-5">
            <Link href={`/empreendimentos/${item.slug}`} className="block after:absolute after:inset-0">
              <span className="sr-only">{item.name}</span>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={asset(item.logo.src)}
                alt=""
                width={item.logo.width}
                height={item.logo.height}
                decoding="async"
                className="h-auto drop-shadow-[0_2px_14px_rgb(0_0_0/0.4)] [--logo:6.5rem] md:[--logo:8.5rem] xl:[--logo:10rem]"
                style={{ width: `calc(var(--logo) * ${Math.sqrt(item.logo.width / item.logo.height).toFixed(3)})` }}
              />
            </Link>
          </h2>
          <p className="mt-6 max-w-[34ch] text-balance text-[clamp(1.25rem,1.9vw,1.75rem)] font-light leading-[1.3] text-branco">{item.pitch}</p>
        </div>

        <div className="lg:justify-self-end">
          <p className="display text-[clamp(1.5rem,2.2vw,2rem)] font-light">{tipologia}</p>
          {dados.length > 0 && (
            <ul className="mt-4 border-t border-branco/25 text-small text-branco/85">
              {dados.map((d) => (
                <li key={d} className="border-b border-branco/25 py-2.5">
                  {d}
                </li>
              ))}
            </ul>
          )}
          <span className="mt-6 inline-flex h-13 items-center gap-3 rounded-control bg-branco px-7 text-small font-medium text-azul transition-colors duration-500 group-hover:bg-bronze group-hover:text-branco">
            Conhecer o empreendimento
            <Arrow className="transition-transform duration-500 ease-out-expo group-hover:translate-x-1" />
          </span>
        </div>
      </div>
    </article>
  );
}

/** Video em repeticao, sem som. So baixa e toca quando o painel esta na tela. */
function Loop({ src, start }: { src: string; start: number }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        if (!v.getAttribute("src")) v.src = start ? `${src}#t=${start}` : src;
        v.play().catch(() => {});
      } else v.pause();
    });
    io.observe(v);
    return () => io.disconnect();
  }, [src, start]);

  return <video ref={ref} muted loop playsInline preload="none" aria-hidden onPlaying={() => setPlaying(true)} className={`absolute inset-0 size-full object-cover transition-opacity duration-1000 ${playing ? "opacity-100" : "opacity-0"}`} />;
}
