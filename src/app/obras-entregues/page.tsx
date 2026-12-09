import type { Metadata } from "next";
import { Acervo } from "@/components/sections/Acervo";
import { DrawLine } from "@/components/motion/DrawLine";
import { RevealLines } from "@/components/motion/RevealLines";
import { obras } from "@/content/obras";
import { JsonLd, breadcrumbLd, itemListLd, pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Obras entregues: mais de 30 empreendimentos desde 1989",
  description: "Mais de 30 empreendimentos entregues pela Coli desde 1989 em Ubatuba, Taubaté, Lorena, Cruzeiro, Caçapava, Guaratinguetá e Itajubá. Veja o acervo.",
  path: "/obras-entregues",
});

export default function ObrasEntregues() {
  return (
    <main>
      <JsonLd data={[breadcrumbLd([["Início", "/"], ["Obras entregues", "/obras-entregues"]]), itemListLd("Obras entregues pela Coli", obras.map((o) => [o.name, `/obras-entregues#${o.slug}`]))]} />
      {/* Abertura baixa, com titulo e apoio lado a lado, para a lista ja aparecer na primeira tela. */}
      <section className="container-page pt-[clamp(7rem,15svh,9.5rem)]">
        <div className="grid gap-6 md:grid-cols-[1.5fr_1fr] md:items-end md:gap-16">
          <div>
            <p className="rise label mb-5 text-azul">Obras entregues</p>
            <RevealLines as="h1" lines={["A melhor prova", "é o prédio pronto."]} className="display text-display-lg font-light text-azul" onLoad delay={0.1} />
          </div>
          <p className="rise max-w-[38ch] text-body-lg leading-[1.5] text-mute md:justify-self-end md:text-right" style={{ ["--rise-delay" as string]: "0.35s" }}>
            Desde 1989, a Coli entrega o que começa. Clique em uma obra para ver as fotos e os dados.
          </p>
        </div>
        <div className="mt-8 md:mt-10">
          <DrawLine />
        </div>
      </section>

      {/* A lista completa, da mais recente a primeira. Cada linha abre o resumo da obra. */}
      <section className="container-page pb-[var(--spacing-section)] pt-6 md:pt-8">
        <Acervo items={obras} />
      </section>
    </main>
  );
}
