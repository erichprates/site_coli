import type { Metadata } from "next";
import { RevealLines } from "@/components/motion/RevealLines";
import { VitrineVenda } from "@/components/sections/VitrineVenda";
import { empreendimentos } from "@/content/empreendimentos";
import { JsonLd, breadcrumbLd, itemListLd, pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Apartamentos à venda em Ubatuba e Taubaté",
  description: "Diamond Residencial e Âmbar, na Praia das Toninhas, em Ubatuba. Rembrandt, pronto para morar, em Taubaté. Conheça os empreendimentos da Coli.",
  path: "/empreendimentos",
});

export default function Empreendimentos() {
  return (
    <main>
      <JsonLd data={[breadcrumbLd([["Início", "/"], ["À venda", "/empreendimentos"]]), itemListLd("Empreendimentos à venda", empreendimentos.map((e) => [e.name, `/empreendimentos/${e.slug}`]))]} />

      {/* Abertura baixa: a chamada e, logo abaixo, o primeiro card ja aparecendo na primeira tela. */}
      <section className="container-page pt-[clamp(7rem,15svh,9.5rem)]">
        <div className="grid gap-6 md:grid-cols-[1.5fr_1fr] md:items-end md:gap-16">
          <div>
            <p className="rise label mb-5 text-azul">À venda</p>
            <RevealLines as="h1" lines={["Perto do mar", "ou perto de tudo."]} className="display text-display-lg font-light text-azul" onLoad delay={0.1} />
          </div>
          <p className="rise max-w-[38ch] text-body-lg leading-[1.5] text-mute md:justify-self-end md:text-right" style={{ ["--rise-delay" as string]: "0.35s" }}>
            Diamond e Âmbar na Praia das Toninhas, em Ubatuba. Rembrandt, pronto para morar, em Taubaté.
          </p>
        </div>
      </section>

      <section className="container-page pb-[var(--spacing-section)] pt-8 md:pt-10" aria-label="Empreendimentos à venda">
        <VitrineVenda items={empreendimentos} />
      </section>
    </main>
  );
}
