import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { FadeUp } from "@/components/motion/FadeUp";
import { ExpandSection } from "@/components/motion/ExpandSection";
import { RevealImage } from "@/components/motion/RevealImage";
import { RevealLines } from "@/components/motion/RevealLines";
import { ContactSection } from "@/components/sections/ContactSection";
import { EmpreendimentoCard } from "@/components/sections/EmpreendimentoCard";
import { Gallery } from "@/components/sections/Gallery";
import { MapEmbed } from "@/components/sections/MapEmbed";
import { Plantas } from "@/components/sections/Plantas";
import { Button } from "@/components/ui/Button";
import { Chip } from "@/components/ui/Chip";
import { Confirm } from "@/components/ui/Confirm";
import { Picture, RenderTag } from "@/components/ui/Picture";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { empreendimentos, getEmpreendimento } from "@/content/empreendimentos";
import { interesses } from "@/lib/lead";
import { largest } from "@/lib/media";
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
  const lugar = e.district.startsWith("[") ? e.city : `${e.district} · ${e.city}`;

  return (
    <main>
      <JsonLd data={[empreendimentoLd(e), breadcrumbLd([["Início", "/"], ["Empreendimentos", "/empreendimentos"], [e.name, path]])]} />
      {/* Abertura em tela cheia */}
      <section className="relative isolate flex min-h-svh flex-col justify-end overflow-hidden bg-noite text-branco">
        <Picture image={e.hero} fill eager sizes="(min-width: 1024px) 100vw, 220vw" className="-z-10" />
        <div aria-hidden className="absolute inset-0 -z-10 bg-noite/35" />
        <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-noite/90 via-noite/15 to-noite/55" />
        <div className="container-page pb-[clamp(4rem,9svh,6.5rem)] pt-40">
          <div className="rise flex flex-wrap items-center gap-4">
            <Chip>{e.momento}</Chip>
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
                Veja as plantas
              </Button>
            </div>
          </div>
        </div>
        {e.hero.render && <RenderTag className="!bottom-auto !top-24 md:!right-[var(--spacing-gutter)] md:!top-28" />}
      </section>

      {/* Conceito */}
      <section className="container-page section">
        <div className="grid gap-12 lg:grid-cols-[1fr_1fr] lg:gap-24">
          <div>
            <p className="label mb-6 text-azul">{e.concept.label}</p>
            <RevealLines lines={e.concept.lines} className="display text-display-xl font-light text-azul" />
            <FadeUp delay={0.15} className="mt-10 max-w-[46ch] space-y-5 text-body-lg text-grafite">
              {e.concept.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </FadeUp>
          </div>
          <RevealImage className="aspect-[4/5] rounded-card bg-pedra-escura">
            <Picture image={e.concept.image} fill sizes="(min-width: 1024px) 55vw, 150vw" />
            {e.concept.image.render && <RenderTag />}
          </RevealImage>
        </div>

        {/* Numeros essenciais */}
        <dl className="mt-[calc(var(--spacing-section)/1.6)] grid grid-cols-1 border-t border-line sm:grid-cols-2">
          {e.facts.map((f, i) => (
            <FadeUp key={f.label} delay={i * 0.07} className={`flex flex-col-reverse justify-end gap-2 border-b border-line py-8 md:py-10 ${i % 2 === 1 ? "sm:border-l sm:pl-10 lg:pl-16" : "sm:pr-6"}`}>
              <dt className="max-w-[22ch] text-body text-mute">{f.label}</dt>
              <dd className="display whitespace-nowrap text-display-lg font-light text-azul">{f.value}</dd>
            </FadeUp>
          ))}
        </dl>
      </section>

      {/* Galeria */}
      <section className="pb-[var(--spacing-section)]" aria-label="Galeria">
        <div className="container-page">
          <SectionHeader label="Galeria" lines={["Por dentro", "e por fora."]} />
        </div>
        <Gallery images={e.gallery} label={`Galeria de imagens do ${e.name}`} />
      </section>

      {/* Plantas */}
      <section id="plantas" className="scroll-mt-24 bg-pedra-escura/60">
        <div className="container-page section">
          <SectionHeader label="Plantas" lines={["Escolha", "a sua planta."]} note={e.plans.note} />
          <Plantas items={e.plans.items} origem={path} interesse={interesse} name={e.name} />
        </div>
      </section>

      {/* Lazer */}
      <section className="container-page section">
        <SectionHeader label="Lazer" lines={e.leisure.lines} note={e.leisure.text} />
        <ul className="grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
          {e.leisure.items.map((item, i) => (
            <FadeUp as="li" key={item} delay={(i % 3) * 0.05} className="flex items-baseline gap-4 border-b border-line py-5 text-body-lg text-grafite">
              <span className="text-small tabular-nums text-bronze-texto">{String(i + 1).padStart(2, "0")}</span>
              {item}
            </FadeUp>
          ))}
        </ul>
        {e.leisure.images.length > 0 && (
          <div className="mt-16 grid grid-cols-2 gap-4 md:gap-6 lg:grid-cols-3">
            {e.leisure.images.map((image, i) => (
              <RevealImage key={image.key} delay={(i % 3) * 0.08} className={`rounded-card ${image.render ? "aspect-[4/3] bg-pedra-escura" : "aspect-[4/3] bg-branco"}`}>
                <Picture image={image} fill sizes="(min-width: 1024px) 40vw, 60vw" imgClassName={image.render ? "" : "!object-contain p-3"} />
                {image.render && <RenderTag />}
              </RevealImage>
            ))}
          </div>
        )}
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
              <dl className="mt-8 border-t border-line">
                {e.location.points.map((p) => (
                  <div key={p.label} className="flex items-baseline justify-between gap-6 border-b border-line py-4">
                    <dt className="text-body text-grafite">{p.label}</dt>
                    <dd className="text-right text-small text-mute">
                      <Confirm text={p.value} />
                    </dd>
                  </div>
                ))}
              </dl>
            </FadeUp>
          </div>
        </div>
      </section>

      {/* Andamento da obra */}
      {e.progress && (
        <ExpandSection className="bg-azul text-branco">
          <section className="container-page section">
            <div className="grid gap-12 lg:grid-cols-[1fr_1fr] lg:gap-24">
              <div>
                <p className="label mb-6 text-branco/80">{e.progress.label}</p>
                <RevealLines lines={e.progress.lines} className="display text-display-xl font-light" />
              </div>
              <FadeUp delay={0.15} className="max-w-[46ch] space-y-5 text-body-lg text-branco/90 lg:pt-10">
                {e.progress.paragraphs.map((p) => (
                  <p key={p}>
                    <Confirm text={p} />
                  </p>
                ))}
              </FadeUp>
            </div>
            {e.progress.photos.length > 0 && (
              <ul className="mt-14 grid gap-4 sm:grid-cols-3 md:gap-6">
                {e.progress.photos.map((photo, i) => (
                  <li key={photo.key}>
                    <RevealImage delay={i * 0.08} className="aspect-[4/3] rounded-card bg-noite">
                      <Picture image={photo} fill sizes="(min-width: 640px) 32vw, 92vw" />
                    </RevealImage>
                  </li>
                ))}
              </ul>
            )}
          </section>
        </ExpandSection>
      )}

      {/* Fotos reais (empreendimento pronto) */}
      {e.realPhotos && (
        <section className="container-page section">
          <SectionHeader label="Fotos" lines={e.realPhotos.lines} note={e.realPhotos.text.replace(/\s*\[A CONFIRMAR[^\]]*\]/, "")} />
          <ul className="grid grid-cols-2 gap-4 md:gap-6 lg:grid-cols-4">
            {e.realPhotos.photos.map((photo, i) => (
              <li key={photo.key}>
                <RevealImage delay={i * 0.07} className="aspect-[3/4] rounded-card bg-pedra-escura">
                  <Picture image={photo} fill sizes="(min-width: 1024px) 24vw, 46vw" />
                </RevealImage>
              </li>
            ))}
          </ul>
          {/\[A CONFIRMAR/.test(e.realPhotos.text) && (
            <p className="mt-6 text-small">
              <Confirm text={e.realPhotos.text.match(/\[A CONFIRMAR[^\]]*\]/)?.[0] ?? ""} />
            </p>
          )}
        </section>
      )}

      {/* Ficha tecnica */}
      <section className="container-page section">
        <SectionHeader label="Ficha técnica" lines={["Os dados", "do projeto."]} />
        <dl className="grid gap-x-16 lg:grid-cols-2">
          {e.specs.map((s) => {
            const small = s.label === "Projeto de arquitetura";
            return (
              <div key={s.label} className="grid grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] gap-6 border-b border-line py-4">
                <dt className={small ? "text-small text-mute" : "text-body text-mute"}>{s.label}</dt>
                <dd className={small ? "text-small text-mute" : "text-body text-grafite"}>
                  <Confirm text={s.value} />
                </dd>
              </div>
            );
          })}
        </dl>
        <p className="mt-10 max-w-[80ch] text-small leading-relaxed text-mute">{e.legal}</p>
      </section>

      <ContactSection
        lines={["Conheça o", `${e.name.split(" ")[0]} de perto.`]}
        text="Um consultor da Coli apresenta as plantas e o andamento da obra, no seu tempo."
        origem={`${path}#contato`}
        interesse={interesse}
        submitLabel="Agende sua visita"
      />

      {/* Outros empreendimentos */}
      <section className="container-page section">
        <SectionHeader label="Outros empreendimentos" lines={["Conheça", "também."]} />
        <div className="grid gap-x-6 gap-y-14 lg:grid-cols-2">
          {outros.map((o, i) => (
            <EmpreendimentoCard key={o.slug} item={o} index={i} />
          ))}
        </div>
      </section>
    </main>
  );
}
