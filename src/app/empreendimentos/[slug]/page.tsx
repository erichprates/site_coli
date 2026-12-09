import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CountText } from "@/components/motion/CountText";
import { FadeUp } from "@/components/motion/FadeUp";
import { ParallaxImage } from "@/components/motion/Parallax";
import { RevealImage } from "@/components/motion/RevealImage";
import { RevealLines } from "@/components/motion/RevealLines";
import { Gallery } from "@/components/sections/Gallery";
import { LeadForm } from "@/components/sections/LeadForm";
import { MapEmbed } from "@/components/sections/MapEmbed";
import { Arrow, ArrowLink, Button } from "@/components/ui/Button";
import { Chip } from "@/components/ui/Chip";
import { Confirm } from "@/components/ui/Confirm";
import { LazerIcon } from "@/components/ui/LazerIcon";
import { Picture, RenderTag } from "@/components/ui/Picture";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { empreendimentos, getEmpreendimento } from "@/content/empreendimentos";
import { interesses } from "@/lib/lead";
import { asset, largest } from "@/lib/media";
import { JsonLd, breadcrumbLd, empreendimentoLd, pageMeta } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => empreendimentos.map((e) => ({ slug: e.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const e = getEmpreendimento((await params).slug);
  if (!e) return {};
  return pageMeta({ ...e.seo, path: `/empreendimentos/${e.slug}`, image: largest(e.cover) });
}

export default async function EmpreendimentoPage({ params }: Props) {
  const e = getEmpreendimento((await params).slug);
  if (!e) notFound();
  const path = `/empreendimentos/${e.slug}`;
  const interesse = interesses.find((i) => i.startsWith(e.name.split(" ")[0])) ?? interesses[0];
  const outros = empreendimentos.filter((o) => o.slug !== e.slug);
  const primeiroNome = e.name.split(" ")[0];
  // Tabela de tipologias: o tipo sai do titulo, as vagas saem do fim da composicao.
  const plantas = e.plans.items.map((pl, i) => {
    const vagas = pl.rooms.match(/,?\s*(\d+) vagas?$/);
    return {
      id: pl.id,
      tipo: pl.title.replace(pl.area, "").trim() || `Planta ${String(i + 1).padStart(2, "0")}`,
      area: pl.area,
      composicao: vagas ? pl.rooms.slice(0, vagas.index) : pl.rooms,
      vagas: vagas?.[1],
    };
  });
  const temVagas = plantas.every((pl) => pl.vagas);
  const lugar = e.district.startsWith("[") ? e.city : `${e.district} · ${e.city}`;

  return (
    <main>
      <JsonLd data={[empreendimentoLd(e), breadcrumbLd([["Início", "/"], ["À venda", "/empreendimentos"], [e.name, path]])]} />
      {/* Abertura em tela cheia */}
      <section className="relative isolate flex min-h-svh flex-col justify-end overflow-hidden bg-noite text-branco">
        <Picture image={e.hero} fill eager sizes="(min-width: 1024px) 100vw, 220vw" className="-z-10" />
        <div aria-hidden className="absolute inset-0 -z-10 bg-noite/35" />
        <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-noite/90 via-noite/15 to-noite/55" />
        <div className="container-page pb-[clamp(4rem,9svh,6.5rem)] pt-40">
          <div className="rise flex flex-wrap items-center gap-4">
            <Chip>{e.momento}</Chip>
            <Chip tone="azul">Últimas unidades à venda</Chip>
            <p className="label text-branco/90">{lugar}</p>
          </div>
          <RevealLines as="h1" lines={e.heroLines} className="display mt-7 text-hero font-light" onLoad delay={0.2} />
          <div className="rise mt-9 flex flex-col gap-6 md:flex-row md:items-end md:justify-between" style={{ ["--rise-delay" as string]: "0.6s" }}>
            <p className="lead max-w-[32ch] text-branco/90">{e.summary}</p>
            <div className="flex flex-wrap gap-3">
              <Button href="#contato" variant="branco" size="lg">
                Fale com um consultor
              </Button>
              <Button href="#plantas" variant="outline-light" size="lg" arrow={false}>
                Ver tipologias
              </Button>
            </div>
          </div>
        </div>
        {e.hero.render && <RenderTag className="!bottom-4 md:!right-[var(--spacing-gutter)]" />}
      </section>

      {/* O projeto: texto e numeros de um lado; do outro, a imagem ocupa a lateral inteira da secao, de cima a baixo e ate a borda da tela. */}
      <section>
        <div className="grid lg:grid-cols-2 lg:items-stretch">
          <div className="flex flex-col px-[var(--spacing-gutter)] py-[clamp(4.5rem,9vw,8rem)] lg:pl-[max(var(--spacing-gutter),calc((100vw-112rem)/2+var(--spacing-gutter)))] lg:pr-[clamp(2.5rem,5vw,5rem)]">
            <p className="label mb-6 text-azul">{e.concept.label}</p>
            <RevealLines lines={e.concept.lines} className="display text-display-lg font-light text-azul" />
            <FadeUp delay={0.15} className="mb-10 mt-7 max-w-[48ch] text-body-lg text-grafite">
              <p>{e.concept.paragraphs[0]}</p>
            </FadeUp>
            <dl className="grid grid-cols-2 border-t border-line lg:mt-auto lg:pt-0">
              {e.facts.map((f, i) => (
                <FadeUp key={f.label} delay={i * 0.08} className={`flex flex-col-reverse justify-end gap-1.5 border-b border-line py-5 md:py-6 ${i % 2 === 1 ? "border-l pl-5 md:pl-8" : "pr-4"}`}>
                  <dt className="max-w-[24ch] text-small leading-snug text-mute">{f.label}</dt>
                  <dd className="display whitespace-nowrap text-[clamp(1.5rem,2.7vw,2.6rem)] font-light leading-[1.1] text-azul">
                    <CountText text={f.value} delay={i * 0.12} />
                  </dd>
                </FadeUp>
              ))}
            </dl>
          </div>
          <div className="relative aspect-[4/3] bg-pedra-escura lg:aspect-auto lg:min-h-[34rem]">
            <ParallaxImage className="!absolute inset-0" amount={10}>
              <Picture image={e.concept.image} fill sizes="(min-width: 1024px) 50vw, 100vw" />
            </ParallaxImage>
            {e.concept.image.render && <RenderTag />}
          </div>
        </div>
      </section>

      {/* Imagem sozinha, de ponta a ponta, entre o projeto e a galeria. */}
      {e.feature && (
        <section className="pt-[clamp(4.5rem,9vw,8rem)]" aria-label={e.feature.alt}>
          <RevealImage className="aspect-[3/2] bg-pedra-escura lg:aspect-[16/9]">
            <Picture image={e.feature} fill sizes="100vw" />
            {e.feature.render && <RenderTag />}
          </RevealImage>
        </section>
      )}

      {/* Galeria */}
      <section className="py-[clamp(4.5rem,9vw,8rem)]" aria-label="Galeria">
        <div className="container-page">
          <SectionHeader label="Galeria" lines={["Por dentro", "e por fora."]} />
        </div>
        <Gallery images={e.gallery} label={`Galeria de imagens do ${e.name}`} />
      </section>

      {/* Lazer */}
      <section className="container-page pb-[clamp(4.5rem,9vw,8rem)]">
        <SectionHeader label="Lazer" lines={e.leisure.lines} note={e.leisure.text} />
        <ul className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4 xl:grid-cols-4">
          {e.leisure.items.map((item, i) => (
            <FadeUp as="li" key={item} delay={(i % 4) * 0.06} className="group flex flex-col gap-5 rounded-card bg-branco p-5 transition-colors duration-500 hover:bg-azul md:p-7">
              <span className="grid size-16 place-items-center rounded-full bg-pedra text-azul transition-colors duration-500 group-hover:bg-branco/15 group-hover:text-branco">
                <LazerIcon item={item} />
              </span>
              <span className="text-body leading-snug text-grafite transition-colors duration-500 group-hover:text-branco md:text-body-lg">{item}</span>
            </FadeUp>
          ))}
        </ul>
      </section>

      {/* Tipologias em tabela, com o formulario do empreendimento ao lado (unico contato da pagina, alem do rodape). As plantas desenhadas ficam com o consultor e na LP. */}
      <section id="plantas" className="scroll-mt-24 bg-pedra-escura/60">
        <div className="container-page py-[clamp(4.5rem,9vw,8rem)]">
          <SectionHeader label="Tipologias" lines={["Escolha", "o seu tamanho."]} note={e.plans.note} />
          <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr] lg:items-start lg:gap-16">
            <FadeUp>
              <table className="w-full border-collapse text-left">
                <caption className="sr-only">Tipologias do {e.name}</caption>
                <thead>
                  <tr className="border-b border-grafite/30 text-[0.75rem] font-medium uppercase tracking-[0.1em] text-mute">
                    <th scope="col" className="py-3 pr-4 font-medium">Planta</th>
                    <th scope="col" className="py-3 pr-4 font-medium">Área privativa</th>
                    <th scope="col" className="py-3 pr-4 font-medium max-sm:hidden">Composição</th>
                    {temVagas && <th scope="col" className="py-3 text-right font-medium">Vagas</th>}
                  </tr>
                </thead>
                <tbody>
                  {plantas.map((pl) => (
                    <tr key={pl.id} className="border-b border-line align-baseline transition-colors duration-300 hover:bg-branco/60">
                      <th scope="row" className="py-3.5 pr-4 text-body font-normal text-grafite">
                        {pl.tipo}
                        <span className="mt-0.5 block text-small text-mute sm:hidden">{pl.composicao}</span>
                      </th>
                      <td className="display whitespace-nowrap py-3.5 pr-4 text-[1.25rem] font-light text-azul">{pl.area}</td>
                      <td className="py-3.5 pr-4 text-small text-mute max-sm:hidden">{pl.composicao}</td>
                      {temVagas && <td className="py-3.5 text-right text-body tabular-nums text-grafite">{pl.vagas}</td>}
                    </tr>
                  ))}
                </tbody>
              </table>
              {e.lp && (
                <div className="mt-8">
                  <Button href={e.lp} external variant="outline" size="lg">
                    Ver a página completa
                  </Button>
                </div>
              )}
            </FadeUp>

            <FadeUp delay={0.1} className="relative rounded-card bg-branco p-6 md:p-9 lg:sticky lg:top-28">
              {/* Ancora dos botoes "Fale com um consultor": o formulario do empreendimento e o contato desta pagina. */}
              <span id="contato" aria-hidden className="absolute -top-28" />
              <p className="label text-azul">{e.name}</p>
              <h3 className="display mt-3 text-display-md font-light text-azul">Receba as plantas e os valores.</h3>
              <p className="mb-8 mt-4 text-body text-mute">Um consultor da Coli envia as plantas desenhadas do {primeiroNome} pelo WhatsApp.</p>
              <LeadForm origem={`${path}#plantas`} interesse={interesse} fixedInteresse compact submitLabel="Receber as plantas" />
            </FadeUp>
          </div>
        </div>
      </section>

      {/* Localizacao */}
      <section className="bg-branco">
        <div className="container-page section">
          <SectionHeader label="Localização" lines={e.location.lines} note={e.location.text} />
          <div className="grid gap-10 lg:grid-cols-[1.6fr_1fr] lg:gap-16">
            <MapEmbed query={e.location.mapQuery} title={`Mapa da localização do ${e.name}`} />
            <FadeUp>
              <p className="label text-mute">Endereço</p>
              <p className="mt-3 text-body-lg text-grafite">
                <Confirm text={e.location.address} />
              </p>
              <p className="label mt-10 text-mute">Por perto</p>
              <dl className="mt-3 border-t border-line">
                {e.location.points.map((p) => (
                  <div key={p.label} className="flex items-center justify-between gap-6 border-b border-line py-4">
                    <dt>
                      <span className="block text-body-lg text-grafite">{p.label}</span>
                      {p.note && <span className="mt-0.5 block text-small text-mute">{p.note}</span>}
                    </dt>
                    <dd className="display shrink-0 whitespace-nowrap text-right text-[1.25rem] font-light text-azul">
                      <Confirm text={p.value} />
                    </dd>
                  </div>
                ))}
              </dl>
            </FadeUp>
          </div>
        </div>
      </section>

      {/* Dados legais: so o que e obrigatorio em pagina de imovel. A ficha completa fica na LP. */}
      <section className="container-page py-16 md:py-20">
        <dl className="grid gap-x-16 border-t border-line lg:grid-cols-2">
          {e.specs
            .filter((sp) => /^constru|incorpora|registro|projeto aprovado/i.test(sp.label))
            .map((sp) => (
              <div key={sp.label} className="grid grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] gap-6 border-b border-line py-4">
                <dt className="text-small text-mute">{sp.label}</dt>
                <dd className="text-small text-grafite">
                  <Confirm text={sp.value} />
                </dd>
              </div>
            ))}
        </dl>
        <p className="mt-8 max-w-[80ch] text-small leading-relaxed text-mute">{e.legal}</p>
      </section>

      {/* Outros empreendimentos: cards baixos, so com a foto, o logo e o essencial. */}
      <section className="container-page py-[clamp(4rem,7vw,6.5rem)]">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4 md:mb-10">
          <div>
            <p className="label mb-4 text-azul">Outros empreendimentos</p>
            <RevealLines lines={["Conheça também."]} className="display text-display-md font-light text-azul" />
          </div>
          <ArrowLink href="/empreendimentos">Ver todos à venda</ArrowLink>
        </div>
        <div className="grid gap-4 md:grid-cols-2 md:gap-5">
          {outros.map((o, i) => (
            <FadeUp as="article" key={o.slug} delay={i * 0.08} className="group relative isolate flex min-h-60 flex-col justify-between gap-8 overflow-hidden rounded-card bg-noite p-5 text-branco md:min-h-72 md:p-7">
              <Picture image={o.cover} fill sizes="(min-width: 768px) 50vw, 100vw" className="-z-10" imgClassName="transition-transform duration-[1600ms] ease-out-expo group-hover:scale-[1.05]" />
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
                        className="h-auto drop-shadow-[0_2px_12px_rgb(0_0_0/0.4)] [--logo:4.25rem] md:[--logo:5.25rem]"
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
    </main>
  );
}
