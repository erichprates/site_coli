import Link from "next/link";
import { FadeUp } from "@/components/motion/FadeUp";
import { RevealImage } from "@/components/motion/RevealImage";
import { FollowCta } from "@/components/motion/FollowCta";
import { Button } from "@/components/ui/Button";
import { Chip } from "@/components/ui/Chip";
import { Confirm } from "@/components/ui/Confirm";
import { Picture, RenderTag } from "@/components/ui/Picture";
import type { Empreendimento } from "@/content/empreendimentos";
import { asset } from "@/lib/media";
import { whatsappUrl } from "@/lib/whatsapp";

/**
 * Card de empreendimento a venda, no formato de ficha de produto: foto com o logo e o momento
 * da obra, e o selo "Ultimas unidades a venda", e um painel com o resumo, os dados principais e as duas acoes
 * (ver a pagina e falar com um consultor). Sem valor e sem data.
 * `layout="tall"` empilha foto e painel (para grades de 2 ou 3 colunas); `"wide"` poe a foto
 * ao lado do painel no computador (para listas de uma coluna).
 */
export function EmpreendimentoCard({ item, layout = "tall", index = 0 }: { item: Empreendimento; layout?: "wide" | "tall"; index?: number }) {
  const wide = layout === "wide";
  const href = `/empreendimentos/${item.slug}`;
  const local = item.district.startsWith("[") ? item.city : `${item.district} · ${item.city}`;
  return (
    <FadeUp as="article" delay={index * 0.08} className={`group flex h-full flex-col overflow-hidden rounded-card bg-branco transition-shadow duration-700 ease-out-expo hover:shadow-[0_28px_70px_-28px_rgb(20_28_74/0.55)] ${wide ? "lg:grid lg:grid-cols-[1.35fr_1fr]" : ""}`}>
      <Link href={href} className="relative block overflow-hidden [@media(hover:hover)_and_(pointer:fine)]:cursor-none" aria-label={`${item.name}: conhecer o empreendimento`}>
        <RevealImage className={`bg-pedra-escura ${wide ? "aspect-[4/3] lg:aspect-auto lg:h-full lg:min-h-[34rem]" : "aspect-square sm:aspect-[16/10] lg:aspect-[4/5]"}`} delay={index * 0.08}>
          <Picture
            image={item.cover}
            fill
            sizes={wide ? "(min-width: 1024px) 55vw, 100vw" : "(min-width: 1024px) 32vw, 100vw"}
            imgClassName="transition-transform duration-[1600ms] ease-out-expo group-hover:scale-[1.06]"
          />
          {/* Veu uniforme: o logo branco fica no centro da foto e precisa de contraste em qualquer imagem. */}
          <span aria-hidden className="absolute inset-0 bg-noite/40" />
          <span className="absolute inset-x-5 top-5 flex flex-wrap gap-2 md:inset-x-6 md:top-6">
            <Chip>{item.momento}</Chip>
            <Chip tone="azul">Últimas unidades à venda</Chip>
          </span>
          {/* Logo com area visual parecida entre os tres, seja ele largo ou alto. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={asset(item.logo.src)}
            alt=""
            width={item.logo.width}
            height={item.logo.height}
            loading="lazy"
            decoding="async"
            className={`absolute inset-0 m-auto h-auto drop-shadow-[0_2px_12px_rgb(0_0_0/0.35)] ${wide ? "[--logo:7rem] md:[--logo:10rem]" : "[--logo:7rem] md:[--logo:7.75rem]"}`}
            style={{ width: `calc(var(--logo) * ${Math.sqrt(item.logo.width / item.logo.height).toFixed(3)})` }}
          />
          {item.cover.render && <RenderTag className="md:!bottom-4 md:!right-5" />}
        </RevealImage>
        {/* Com o mouse sobre a foto, a chamada acompanha o ponteiro. */}
        <FollowCta label="Clique e conheça" />
      </Link>

      <div className={`flex flex-1 flex-col p-6 md:p-8 ${wide ? "lg:justify-center lg:p-12" : ""}`}>
        <p className="label text-mute">{local}</p>
        <h3 className={`display mt-5 font-light text-azul ${wide ? "text-display-md lg:text-display-lg" : "text-display-md"}`}>
          <Link href={href}>{item.name}</Link>
        </h3>
        <p className="mt-3 max-w-[44ch] text-balance text-body-lg text-grafite">
          <Confirm text={item.pitch} />
        </p>
        <ul className="mt-6 border-t border-line text-small text-grafite">
          {item.highlights.map((h, i) => (
            <li key={h} className={`flex items-center gap-3 border-b border-line ${i === 0 ? "py-3.5 text-body-lg font-medium text-azul" : "py-3"}`}>
              <span aria-hidden className={`shrink-0 rounded-full bg-bronze ${i === 0 ? "size-1.5" : "size-1"}`} />
              {h}
            </li>
          ))}
        </ul>
        <div className={`mt-auto flex flex-col gap-3 pt-8 ${wide ? "sm:flex-row sm:flex-wrap" : ""}`}>
          <Button href={href} className={wide ? "" : "w-full"}>
            Conhecer o empreendimento
          </Button>
          <Button href={whatsappUrl(`Olá! Tenho interesse no ${item.name} e gostaria de falar com um consultor.`)} external variant="bronze" arrow={false} className={wide ? "" : "w-full"}>
            Falar com um consultor
          </Button>
        </div>
      </div>
    </FadeUp>
  );
}
