import type { Metadata } from "next";
import Link from "next/link";
import { FadeUp } from "@/components/motion/FadeUp";
import { ParallaxImage } from "@/components/motion/Parallax";
import { RevealLines } from "@/components/motion/RevealLines";
import { BarChart } from "@/components/sections/BarChart";
import { ContactSection } from "@/components/sections/ContactSection";
import { Arrow } from "@/components/ui/Button";
import { Chip } from "@/components/ui/Chip";
import { Icon } from "@/components/ui/Icon";
import { Picture } from "@/components/ui/Picture";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { empreendimentos } from "@/content/empreendimentos";
import { investir } from "@/content/paginas";
import { asset } from "@/lib/media";
import { JsonLd, breadcrumbLd, pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({ ...investir.seo, path: "/investir" });

/** Cor das barras do grafico: o azul da marca, um tom mais claro para leitura. */
const AZUL = "#3a4ea8";

export default function Investir() {
  const b = investir.beneficios;
  return (
    <main>
      <JsonLd data={breadcrumbLd([["Início", "/"], ["Investir", "/investir"]])} />

      {/* Abertura baixa: a chamada e, logo abaixo, o argumento da pagina. */}
      <section className="container-page pt-[clamp(7rem,15svh,9.5rem)]">
        <div className="grid gap-6 md:grid-cols-[1.4fr_1fr] md:items-end md:gap-16">
          <div>
            <p className="rise label mb-5 text-azul">{investir.intro.label}</p>
            <RevealLines as="h1" lines={investir.intro.lines} className="display text-display-lg font-light text-azul" onLoad delay={0.1} />
          </div>
          <p className="rise max-w-[40ch] text-balance text-body-lg leading-[1.5] text-mute md:justify-self-end md:text-right" style={{ ["--rise-delay" as string]: "0.35s" }}>
            {investir.intro.lead}
          </p>
        </div>
      </section>

      {/* Por que imovel: o argumento da pagina, com foto e quatro pilares. */}
      <section className="container-page pb-[clamp(4.5rem,9vw,8rem)] pt-[clamp(3rem,6vw,5rem)]">
        <div className="grid gap-10 lg:grid-cols-[1fr_1fr] lg:items-stretch lg:gap-20">
          <ParallaxImage className="aspect-[4/3] rounded-card bg-pedra-escura lg:aspect-auto lg:min-h-[30rem]" amount={7}>
            <Picture image={b.image} fill sizes="(min-width: 1024px) 50vw, 100vw" />
          </ParallaxImage>
          <div className="flex flex-col justify-center">
            <p className="label mb-6 text-azul">{b.label}</p>
            <RevealLines lines={b.lines} className="display text-display-lg font-light text-azul" />
            <FadeUp delay={0.1} className="mt-7 max-w-[48ch] space-y-4 text-body-lg text-grafite">
              {b.text.map((t) => (
                <p key={t}>{t}</p>
              ))}
            </FadeUp>
          </div>
        </div>
        <ul className="mt-10 grid gap-4 sm:grid-cols-2 md:mt-14 md:gap-5 lg:grid-cols-4">
          {b.items.map((it, i) => (
            <FadeUp as="li" key={it.title} delay={i * 0.06} className="rounded-card bg-branco p-6 md:p-8">
              <Icon name={it.icon} className="size-14" />
              <h3 className="display mt-6 text-[clamp(1.4rem,1.9vw,1.85rem)] text-azul">{it.title}</h3>
              <p className="mt-3 text-body text-mute">{it.text}</p>
            </FadeUp>
          ))}
        </ul>
      </section>

      {/* Cidades, com os dados de cada uma. */}
      <section className="bg-pedra-escura/60">
        <div className="container-page py-[clamp(4.5rem,9vw,8rem)]">
        <SectionHeader label="Onde" lines={["Por que Ubatuba", "e Taubaté."]} note="Duas cidades com motivos diferentes: uma vive do mar e da temporada, a outra é polo do Vale do Paraíba." />
        <div className="grid gap-5 lg:grid-cols-2">
          {investir.cidades.map((c, i) => {
            const azul = i === 0;
            return (
              <FadeUp key={c.name} delay={i * 0.1} className={`group flex flex-col overflow-hidden rounded-card ${azul ? "bg-azul text-branco" : "bg-branco text-grafite"}`}>
                <div className="relative aspect-[16/9] overflow-hidden bg-pedra-escura sm:aspect-[16/8]">
                  <Picture image={c.image} fill sizes="(min-width: 1024px) 50vw, 100vw" imgClassName={`transition-transform duration-[1800ms] ease-out-expo group-hover:scale-[1.04]`} />
                </div>
                <div className="flex flex-1 flex-col p-7 md:p-10">
                <p className={`label ${azul ? "text-branco/80" : "text-bronze-texto"}`}>{c.region}</p>
                <h3 className={`display mt-3 text-display-lg font-light ${azul ? "" : "text-azul"}`}>{c.name}</h3>
                <dl className={`mt-8 grid grid-cols-2 border-y ${azul ? "border-line-light" : "border-line"}`}>
                  {c.stats.map((s, si) => (
                    <div key={s.label} className={`flex flex-col-reverse justify-end gap-1.5 py-5 ${si === 1 ? `border-l pl-5 md:pl-7 ${azul ? "border-line-light" : "border-line"}` : "pr-4"}`}>
                      <dt className={`text-small leading-snug ${azul ? "text-branco/85" : "text-mute"}`}>{s.label}</dt>
                      <dd className={`display whitespace-nowrap text-[clamp(1.6rem,2.6vw,2.5rem)] font-light leading-none ${azul ? "" : "text-azul"}`}>{s.value}</dd>
                    </div>
                  ))}
                </dl>
                {"chart" in c && c.chart && (
                  <div className="mt-7">
                    <p className="mb-4 text-small font-medium text-grafite">{c.chart.title}</p>
                    <BarChart unit="inteiro" max={c.chart.max} caption={c.chart.title} series={[{ name: "Moradores", color: AZUL }]} groups={c.chart.groups} />
                  </div>
                )}
                <ul className="mt-7">
                  {c.points.map((p) => (
                    <li key={p} className={`border-b py-4 text-body first:border-t ${azul ? "border-line-light text-branco/90" : "border-line"}`}>
                      {p}
                    </li>
                  ))}
                </ul>
                <p className={`mt-auto pt-6 text-[0.75rem] ${azul ? "text-branco/70" : "text-mute"}`}>Fonte: {c.fonte}{" "}
                  <a href={c.credito.href} target="_blank" rel="noopener noreferrer license" className="hover:underline">
                    {c.credito.texto}.
                  </a>
                </p>
                </div>
              </FadeUp>
            );
          })}
        </div>
        </div>
      </section>

      {/* Modelos de uso */}
      <section className="bg-branco">
        <div className="container-page py-[clamp(4.5rem,9vw,8rem)]">
          <SectionHeader label="Modelos de uso" lines={["Um imóvel,", "vários caminhos."]} />
          <ul className="grid gap-x-10 sm:grid-cols-2 lg:grid-cols-4">
            {investir.modelos.map((mo, i) => (
              <FadeUp as="li" key={mo.title} delay={i * 0.06} className="border-t border-line py-7">
                <h3 className="display text-[clamp(1.4rem,1.9vw,1.85rem)] text-azul">{mo.title}</h3>
                <p className="mt-3 max-w-[32ch] text-body text-mute">{mo.text}</p>
              </FadeUp>
            ))}
          </ul>
        </div>
      </section>

      {/* Empreendimentos: cards baixos, um por momento de obra. */}
      <section className="container-page py-[clamp(4.5rem,9vw,8rem)]">
        <SectionHeader label="Empreendimentos indicados" lines={["Três momentos", "de obra."]} note="Obra retomada, em obras e pronto para morar. Cada momento atende a um perfil." />
        <div className="grid gap-4 md:grid-cols-3 md:gap-5">
          {empreendimentos.map((o, i) => (
            <FadeUp as="article" key={o.slug} delay={i * 0.08} className="group relative isolate flex min-h-72 flex-col justify-between gap-8 overflow-hidden rounded-card bg-noite p-5 text-branco md:min-h-80 md:p-7">
              <Picture image={o.cover} fill sizes="(min-width: 768px) 33vw, 100vw" className="-z-10" imgClassName="transition-transform duration-[1600ms] ease-out-expo group-hover:scale-[1.05]" />
              <span aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-noite/90 via-noite/35 to-noite/45" />
              <div className="flex flex-wrap items-center gap-2">
                <Chip>{o.momento}</Chip>
                <Chip tone="azul">Últimas unidades à venda</Chip>
              </div>
              <div className="flex items-end justify-between gap-4">
                <div>
                  <h3>
                    <Link href={`/empreendimentos/${o.slug}`} className="block after:absolute after:inset-0">
                      <span className="sr-only">{o.name}</span>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={asset(o.logo.src)}
                        alt=""
                        width={o.logo.width}
                        height={o.logo.height}
                        loading="lazy"
                        decoding="async"
                        className="h-auto drop-shadow-[0_2px_12px_rgb(0_0_0/0.4)] [--logo:4.25rem] md:[--logo:5rem]"
                        style={{ width: `calc(var(--logo) * ${Math.sqrt(o.logo.width / o.logo.height).toFixed(3)})` }}
                      />
                    </Link>
                  </h3>
                  <p className="mt-3 text-small text-branco/85">
                    {o.city} · {o.highlights[0]}
                  </p>
                </div>
                <span aria-hidden className="grid size-11 shrink-0 place-items-center rounded-full bg-branco text-azul transition-colors duration-500 group-hover:bg-bronze group-hover:text-branco">
                  <Arrow />
                </span>
              </div>
            </FadeUp>
          ))}
        </div>
      </section>

      <ContactSection {...investir.contact} origem="/investir#contato" />
    </main>
  );
}
