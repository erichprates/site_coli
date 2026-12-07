import type { Metadata } from "next";
import { ContactSection } from "@/components/sections/ContactSection";
import { EmpreendimentoCard } from "@/components/sections/EmpreendimentoCard";
import { PageIntro } from "@/components/sections/PageIntro";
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
      <JsonLd data={[breadcrumbLd([["Início", "/"], ["Empreendimentos", "/empreendimentos"]]), itemListLd("Empreendimentos à venda", empreendimentos.map((e) => [e.name, `/empreendimentos/${e.slug}`]))]} />
      <PageIntro label="Empreendimentos" lines={["Três endereços.", "Um mesmo padrão."]} lead="Dois no Litoral Norte, um no Vale do Paraíba. Cada um em um momento: obra retomada, em obras e pronto para morar." />
      <section className="container-page grid gap-y-16 pb-[var(--spacing-section)] lg:gap-y-24">
        {empreendimentos.map((e) => (
          <EmpreendimentoCard key={e.slug} item={e} layout="wide" />
        ))}
      </section>
      <ContactSection lines={["Qual deles", "combina com você?"]} text="Conte o que você procura. Um consultor da Coli indica o empreendimento e a planta que fazem sentido." origem="/empreendimentos#contato" />
    </main>
  );
}
