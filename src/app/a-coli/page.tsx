import type { Metadata } from "next";
import { ExpandSection } from "@/components/motion/ExpandSection";
import { FadeUp } from "@/components/motion/FadeUp";
import { ParallaxImage } from "@/components/motion/Parallax";
import { RevealLines } from "@/components/motion/RevealLines";
import { ScrubText } from "@/components/motion/ScrubText";
import { ContactSection } from "@/components/sections/ContactSection";
import { Numbers } from "@/components/sections/Numbers";
import { PageIntro } from "@/components/sections/PageIntro";
import { CoPattern } from "@/components/ui/CoPattern";
import { Confirm } from "@/components/ui/Confirm";
import { Icon } from "@/components/ui/Icon";
import { Picture } from "@/components/ui/Picture";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { coli } from "@/content/coli";
import { home } from "@/content/home";
import { JsonLd, breadcrumbLd, pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "A Coli: história, padrão construtivo e valores",
  description: "Mais de 40 anos construindo no Vale do Paraíba e no Litoral Norte de São Paulo. Conheça a trajetória, o padrão construtivo e os valores da Coli.",
  path: "/a-coli",
});

export default function AColi() {
  return (
    <main>
      <JsonLd data={breadcrumbLd([["Início", "/"], ["A Coli", "/a-coli"]])} />
      <PageIntro {...coli.intro} />

      <section className="relative h-[70svh] overflow-hidden md:h-[88svh]">
        <ParallaxImage className="!absolute inset-0">
          <Picture image={coli.image} fill eager sizes="130vw" />
        </ParallaxImage>
      </section>

      {/* Manifesto */}
      <section className="container-page section">
        <p className="label mb-10 text-azul">Manifesto</p>
        <div className="max-w-[26ch] space-y-8 text-display-md md:space-y-10">
          {coli.manifesto.map((p) => (
            <ScrubText key={p} text={p} className="display font-light leading-[1.14] text-azul" />
          ))}
        </div>
        <RevealLines lines={coli.manifestoEnd} className="display mt-16 text-display-xl text-azul" />
      </section>

      {/* Trajetoria */}
      <ExpandSection className="bg-azul text-branco">
        <section className="container-page section">
          <SectionHeader tone="light" label="Trajetória" lines={["Quatro décadas,", "obra a obra."]} />
          <ol>
            {coli.trajetoria.map((t, i) => (
              <FadeUp as="li" key={t.year} delay={(i % 4) * 0.04} className="grid gap-x-10 gap-y-2 border-b border-line-light py-7 first:border-t md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_minmax(0,1.4fr)] md:items-baseline md:py-9">
                <p className="display text-display-md font-light tabular-nums">{t.year}</p>
                <p className="text-body-lg font-medium">{t.title}</p>
                <p className="text-body-lg text-branco/85">{t.text}</p>
              </FadeUp>
            ))}
          </ol>
          <div className="mt-20">
            <Numbers items={home.solidez.numbers} />
          </div>
        </section>
      </ExpandSection>

      {/* Como construimos */}
      <section id="como-construimos" className="container-page section scroll-mt-20">
        <SectionHeader {...coli.construimos} />
        <ul className="grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
          {coli.construimos.items.map((item, i) => (
            <FadeUp as="li" key={item.title} delay={(i % 3) * 0.06} className="border-t border-line py-9">
              <Icon name={item.icon} className="size-14" />
              <h3 className="display mt-6 text-display-md text-azul">{item.title}</h3>
              <p className="mt-4 max-w-[36ch] text-body-lg text-mute">
                <Confirm text={item.text} />
              </p>
            </FadeUp>
          ))}
        </ul>
      </section>

      {/* Proposito e valores */}
      <section className="bg-branco">
        <div className="container-page section">
          <p className="label mb-8 text-azul">{coli.proposito.label}</p>
          <RevealLines lines={["Construir lugares", "onde a vida fica."]} className="display text-display-xl font-light text-azul" />
          <ul className="mt-16 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
            {coli.valores.map((v, i) => (
              <FadeUp as="li" key={v.title} delay={(i % 3) * 0.06} className="border-t border-line py-8">
                <p className="text-small tabular-nums text-bronze-texto">{String(i + 1).padStart(2, "0")}</p>
                <h3 className="display mt-3 text-display-md text-azul">{v.title}</h3>
                <p className="mt-3 max-w-[34ch] text-body-lg text-mute">{v.text}</p>
              </FadeUp>
            ))}
          </ul>
        </div>
      </section>

      {/* Responsabilidade */}
      <section className="container-page section">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-24">
          <div>
            <p className="label mb-6 text-azul">{coli.responsabilidade.label}</p>
            <RevealLines lines={coli.responsabilidade.lines} className="display text-display-lg font-light text-azul" />
            <div className="relative mt-12 hidden aspect-[16/7] overflow-hidden rounded-card bg-azul lg:block">
              <CoPattern className="text-azul-claro" />
            </div>
          </div>
          <FadeUp delay={0.1} className="max-w-[46ch] space-y-5 text-body-lg text-grafite lg:pt-12">
            {coli.responsabilidade.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </FadeUp>
        </div>
      </section>

      <ContactSection lines={["Vamos", "conversar."]} text="Quer conhecer uma obra, um empreendimento ou a equipe? Fale com a Coli." origem="/a-coli#contato" />
    </main>
  );
}
