import Link from "next/link";
import { FadeUp } from "@/components/motion/FadeUp";
import { RevealImage } from "@/components/motion/RevealImage";
import { Arrow } from "@/components/ui/Button";
import { Chip } from "@/components/ui/Chip";
import { Confirm } from "@/components/ui/Confirm";
import { Picture, RenderTag } from "@/components/ui/Picture";
import type { Empreendimento } from "@/content/empreendimentos";

/**
 * Card de empreendimento: foto grande, momento da obra, nome e cidade. Sem valor e sem
 * data. `layout="wide"` para o destaque (ocupa a linha), `"tall"` para os demais.
 */
export function EmpreendimentoCard({ item, layout = "tall", index = 0 }: { item: Empreendimento; layout?: "wide" | "tall"; index?: number }) {
  const wide = layout === "wide";
  return (
    <article className="group relative">
      <Link href={`/empreendimentos/${item.slug}`} className="block" aria-label={`${item.name}, ${item.city}. ${item.momento}. Ver empreendimento`}>
        <RevealImage className={`rounded-card bg-pedra-escura ${wide ? "aspect-[4/5] sm:aspect-[16/10] lg:aspect-[21/10]" : "aspect-[4/5]"}`} delay={index * 0.08}>
          <Picture
            image={item.cover}
            fill
            sizes={wide ? "(min-width: 1024px) 92vw, 160vw" : "(min-width: 1024px) 46vw, 100vw"}
            imgClassName="transition-transform duration-[1600ms] ease-out-expo group-hover:scale-[1.05]"
          />
          <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-noite/80 via-noite/5 to-noite/25" />
          <span className="absolute left-5 top-5 md:left-7 md:top-7">
            <Chip>{item.momento}</Chip>
          </span>
          {item.cover.render && <RenderTag className="!bottom-auto !top-5 md:!right-7 md:!top-7" />}
          <span className="absolute inset-x-5 bottom-5 flex items-end justify-between gap-4 text-branco md:inset-x-8 md:bottom-8">
            <span>
              <span className="label block text-branco/85">
                {item.district.startsWith("[") ? item.city : `${item.district} · ${item.city}`}
              </span>
              <span className={`display mt-3 block font-light ${wide ? "text-display-xl" : "text-display-lg"}`}>{item.name}</span>
            </span>
            <span className="grid size-12 shrink-0 place-items-center rounded-full bg-branco text-azul transition-transform duration-500 ease-out-expo group-hover:-rotate-45 md:size-14">
              <Arrow />
            </span>
          </span>
        </RevealImage>
      </Link>
      <FadeUp delay={0.1 + index * 0.08} className="mt-5 flex flex-col gap-3 md:flex-row md:items-start md:justify-between md:gap-10">
        <p className="max-w-[44ch] text-body-lg text-grafite">
          <Confirm text={item.summary} />
        </p>
        <ul className="flex flex-wrap gap-x-5 gap-y-1 text-small text-mute md:justify-end">
          {item.highlights.map((h) => (
            <li key={h} className="flex items-center gap-2">
              <span aria-hidden className="size-1 rounded-full bg-bronze" />
              {h}
            </li>
          ))}
        </ul>
      </FadeUp>
    </article>
  );
}
