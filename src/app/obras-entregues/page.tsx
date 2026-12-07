import type { Metadata } from "next";
import Link from "next/link";
import { ExpandSection } from "@/components/motion/ExpandSection";
import { FadeUp } from "@/components/motion/FadeUp";
import { RevealImage } from "@/components/motion/RevealImage";
import { Acervo } from "@/components/sections/Acervo";
import { ContactSection } from "@/components/sections/ContactSection";
import { Numbers } from "@/components/sections/Numbers";
import { PageIntro } from "@/components/sections/PageIntro";
import { Picture } from "@/components/ui/Picture";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { home } from "@/content/home";
import { obras, vitrine } from "@/content/obras";
import { JsonLd, breadcrumbLd, itemListLd, pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Obras entregues: mais de 30 empreendimentos desde 1989",
  description: "Mais de 30 empreendimentos entregues pela Coli desde 1989 em Ubatuba, Taubaté, Lorena, Cruzeiro, Caçapava, Guaratinguetá e Itajubá. Veja o acervo.",
  path: "/obras-entregues",
});

export default function ObrasEntregues() {
  return (
    <main>
      <JsonLd data={[breadcrumbLd([["Início", "/"], ["Obras entregues", "/obras-entregues"]]), itemListLd("Obras entregues pela Coli", obras.map((o) => [o.name, `/obras-entregues/${o.slug}`]))]} />
      <PageIntro label="Obras entregues" lines={["A melhor prova", "é o prédio pronto."]} lead="Desde 1989, a Coli entrega o que começa. Estes são os endereços, as datas e os números." />

      <section className="container-page pb-[var(--spacing-section)]">
        <div className="grid gap-x-6 gap-y-14 md:grid-cols-2 lg:gap-y-20">
          {vitrine.map((o, i) => (
            <article key={o.slug} className={`relative ${i % 2 === 1 ? "md:mt-24" : ""}`}>
              <RevealImage delay={(i % 2) * 0.08} className="aspect-[4/5] rounded-card bg-pedra-escura">
                {o.image && <Picture image={o.image} fill eager={i < 2} sizes="(min-width: 768px) 46vw, 92vw" />}
              </RevealImage>
              <FadeUp delay={0.1}>
                <div className="mt-6 flex items-baseline justify-between gap-6 border-b border-line pb-4">
                  <h2 className="display text-display-md text-azul">
                    <Link href={`/obras-entregues/${o.slug}`} className="underline-offset-4 after:absolute after:inset-0 hover:underline">
                      {o.name}
                    </Link>
                  </h2>
                  <p className="shrink-0 text-small tabular-nums text-mute">{o.yearLabel ?? o.year}</p>
                </div>
                <p className="label mt-4 text-bronze-texto">
                  {o.city} · {o.units} unidades
                </p>
                {o.note && <p className="mt-3 max-w-[40ch] text-body-lg text-mute">{o.note}</p>}
              </FadeUp>
            </article>
          ))}
        </div>
      </section>

      <ExpandSection className="bg-azul text-branco">
        <section className="container-page section">
          <SectionHeader tone="light" label="Em números" lines={["Sete cidades.", "Quatro décadas."]} />
          <Numbers items={home.solidez.numbers} />
        </section>
      </ExpandSection>

      <section className="container-page section">
        <SectionHeader label="Acervo completo" lines={["Obra por obra,", "década por década."]} note="Todos os empreendimentos entregues pela Coli, do mais recente ao primeiro." />
        <Acervo items={obras} />
      </section>

      <ContactSection lines={["Conheça o que", "estamos construindo."]} text="O mesmo padrão das obras entregues está nos empreendimentos à venda. Fale com um consultor." origem="/obras-entregues#contato" />
    </main>
  );
}
