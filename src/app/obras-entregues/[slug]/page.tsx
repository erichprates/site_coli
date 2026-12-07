import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FadeUp } from "@/components/motion/FadeUp";
import { RevealImage } from "@/components/motion/RevealImage";
import { RevealLines } from "@/components/motion/RevealLines";
import { ContactSection } from "@/components/sections/ContactSection";
import { MapEmbed } from "@/components/sections/MapEmbed";
import { ArrowLink } from "@/components/ui/Button";
import { Chip } from "@/components/ui/Chip";
import { Picture, RenderTag } from "@/components/ui/Picture";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { getObra, obras } from "@/content/obras";
import { fichas } from "@/content/obras-ficha";
import { largest } from "@/lib/media";
import { JsonLd, breadcrumbLd, obraLd, pageMeta } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => obras.map((o) => ({ slug: o.slug }));

const fmt = (n: number) => n.toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const o = getObra((await params).slug);
  if (!o) return {};
  const f = fichas[o.slug] ?? {};
  const title = o.name.length > 26 ? `${o.name}, ${o.city}` : `Residencial ${o.name}, ${o.city}: obra entregue`;
  const description = `Residencial ${o.name}, entregue pela Coli em ${o.yearLabel ?? o.year} em ${o.city}. ${o.units} unidades${f.types ? `, apartamentos de ${f.types}` : ""}. Veja a ficha completa.`.slice(0, 158);
  return pageMeta({ title, description, path: `/obras-entregues/${o.slug}`, image: o.image ? largest(o.image) : undefined });
}

export default async function ObraPage({ params }: Props) {
  const o = getObra((await params).slug);
  if (!o) notFound();
  const f = fichas[o.slug] ?? {};
  const year = String(o.yearLabel ?? o.year);
  const i = obras.findIndex((x) => x.slug === o.slug);
  const newer = obras[i - 1];
  const older = obras[i + 1];
  const vizinhas = obras.filter((x) => x.city === o.city && x.slug !== o.slug).slice(0, 4);

  const rows: [string, string | undefined][] = [
    ["Endereço", f.address],
    ["Entrega", year],
    ["Lançamento", f.launch],
    ["Incorporação", "Coli Empreendimentos"],
    ["Unidades", String(o.units)],
    ["Tipos de apartamento", f.types],
    ["Torres", f.towers],
    ["Andares", f.floors],
    ["Unidades por andar", f.perFloor],
    ["Vagas", f.parking],
    ["Vagas por apartamento", f.parkingPerUnit],
    ["Área do terreno", f.land],
    ["Área construída", o.area ? `${fmt(o.area)} m²` : undefined],
    ["Área útil total", f.usefulArea],
    ["Aprovação", f.approval],
    ["Projeto de arquitetura", f.architect],
  ];

  return (
    <main>
      <JsonLd data={[obraLd(o, f), breadcrumbLd([["Início", "/"], ["Obras entregues", "/obras-entregues"], [o.name, `/obras-entregues/${o.slug}`]])]} />
      <section className="container-page pb-[calc(var(--spacing-section)/1.6)] pt-[clamp(8rem,18svh,12rem)]">
        <nav aria-label="Você está em" className="rise mb-8 text-small text-mute">
          <Link href="/obras-entregues" className="underline-offset-4 hover:text-azul hover:underline">
            Obras entregues
          </Link>
          <span aria-hidden> / </span>
          <span>{o.name}</span>
        </nav>
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:gap-20">
          <div>
            <RevealImage className="aspect-[4/5] rounded-card bg-pedra-escura lg:sticky lg:top-28">
              {o.image ? <Picture image={o.image} fill eager sizes="(min-width: 1024px) 42vw, 92vw" /> : <span className="absolute inset-0 grid place-items-center text-mute">Sem foto no acervo</span>}
              {o.image?.render && <RenderTag />}
            </RevealImage>
          </div>
          <div>
            <div className="rise flex flex-wrap items-center gap-4">
              <Chip tone="azul">Entregue em {year}</Chip>
              <p className="label text-bronze-texto">
                {f.district ? `${f.district} · ` : ""}
                {o.city} · {o.region}
              </p>
            </div>
            <RevealLines as="h1" lines={[o.name]} className="display mt-7 text-display-xl font-light text-azul" onLoad delay={0.1} />
            <p className="rise lead mt-7 max-w-[34ch]" style={{ ["--rise-delay" as string]: "0.3s" }}>
              {o.note ?? `${o.units} unidades entregues em ${o.city}.`}
            </p>

            <h2 className="label mt-14 text-azul">Ficha da obra</h2>
            <dl className="mt-5 border-t border-line">
              {rows
                .filter((r): r is [string, string] => !!r[1])
                .map(([label, value]) => {
                  const small = label === "Projeto de arquitetura";
                  return (
                    <div key={label} className="grid grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] gap-6 border-b border-line py-4">
                      <dt className={small ? "text-small text-mute" : "text-body text-mute"}>{label}</dt>
                      <dd className={small ? "text-small text-mute" : "text-body text-grafite"}>{value}</dd>
                    </div>
                  );
                })}
            </dl>
            <p className="mt-5 text-small text-mute">Dados do acervo da Coli. Empreendimento entregue, sem unidades à venda pela construtora.</p>
          </div>
        </div>
      </section>

      {f.gallery && (
        <section className="container-page pb-[var(--spacing-section)]">
          <SectionHeader label="Imagens" lines={["Do acervo."]} />
          <ul className="grid grid-cols-2 gap-4 md:gap-6 lg:grid-cols-4">
            {f.gallery.map((image, k) => (
              <li key={image.key}>
                <RevealImage delay={(k % 4) * 0.07} className="aspect-[4/3] rounded-card bg-pedra-escura">
                  <Picture image={image} fill sizes="(min-width: 1024px) 24vw, 46vw" />
                  {image.render && <RenderTag />}
                </RevealImage>
              </li>
            ))}
          </ul>
        </section>
      )}

      {f.leisure && (
        <section className="container-page pb-[var(--spacing-section)]">
          <SectionHeader label="Lazer" lines={["Áreas comuns."]} />
          <ul className="grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
            {f.leisure.map((item, k) => (
              <FadeUp as="li" key={item} delay={(k % 3) * 0.05} className="flex items-baseline gap-4 border-b border-line py-5 text-body-lg text-grafite">
                <span className="text-small tabular-nums text-bronze-texto">{String(k + 1).padStart(2, "0")}</span>
                {item}
              </FadeUp>
            ))}
          </ul>
        </section>
      )}

      {f.address && (
        <section className="bg-branco">
          <div className="container-page section">
            <SectionHeader label="Localização" lines={[`${o.city}.`]} note={f.address} />
            <MapEmbed query={f.address} title={`Mapa da localização do residencial ${o.name}`} />
          </div>
        </section>
      )}

      {vizinhas.length > 0 && (
        <section className="container-page section">
          <SectionHeader label="No mesmo lugar" lines={[`Mais obras em ${o.city}.`]} action={<ArrowLink href="/obras-entregues" className="text-azul">Ver o acervo completo</ArrowLink>} />
          <ul className="grid grid-cols-2 gap-x-5 gap-y-10 lg:grid-cols-4">
            {vizinhas.map((v, k) => (
              <li key={v.slug}>
                <Link href={`/obras-entregues/${v.slug}`} className="group block">
                  <RevealImage delay={k * 0.07} className="aspect-[4/5] rounded-card bg-pedra-escura">
                    {v.image && <Picture image={v.image} fill sizes="(min-width: 1024px) 23vw, 46vw" imgClassName="transition-transform duration-[1600ms] ease-out-expo group-hover:scale-[1.06]" />}
                  </RevealImage>
                  <h3 className="display mt-4 text-[1.375rem] text-azul">{v.name}</h3>
                  <p className="mt-1 text-small text-mute">
                    {v.yearLabel ?? v.year} · {v.units} unidades
                  </p>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      <nav aria-label="Outras obras" className="container-page flex justify-between gap-6 border-t border-line py-8 text-small">
        {newer ? (
          <Link href={`/obras-entregues/${newer.slug}`} className="text-azul underline-offset-4 hover:underline">
            ← {newer.name}
          </Link>
        ) : (
          <span />
        )}
        {older && (
          <Link href={`/obras-entregues/${older.slug}`} className="text-right text-azul underline-offset-4 hover:underline">
            {older.name} →
          </Link>
        )}
      </nav>

      <ContactSection lines={["Conheça o que", "estamos construindo."]} text="O padrão desta obra está nos empreendimentos à venda em Ubatuba e Taubaté. Fale com um consultor." origem={`/obras-entregues/${o.slug}#contato`} />
    </main>
  );
}
