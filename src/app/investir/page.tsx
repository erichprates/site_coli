import type { Metadata } from "next";
import { FadeUp } from "@/components/motion/FadeUp";
import { ContactSection } from "@/components/sections/ContactSection";
import { EmpreendimentoCard } from "@/components/sections/EmpreendimentoCard";
import { PageIntro } from "@/components/sections/PageIntro";
import { Icon } from "@/components/ui/Icon";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { empreendimentos } from "@/content/empreendimentos";
import { investir } from "@/content/paginas";
import { JsonLd, breadcrumbLd, pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({ ...investir.seo, path: "/investir" });

export default function Investir() {
  return (
    <main>
      <JsonLd data={breadcrumbLd([["Início", "/"], ["Investir", "/investir"]])} />
      <PageIntro {...investir.intro} />

      <section className="container-page pb-[var(--spacing-section)] pt-10">
        <SectionHeader label="Onde" lines={["Por que Ubatuba", "e Taubaté."]} />
        <div className="grid gap-6 lg:grid-cols-2">
          {investir.cidades.map((c, i) => (
            <FadeUp key={c.name} delay={i * 0.1} className={`rounded-frame p-8 md:p-12 ${i === 0 ? "bg-azul text-branco" : "bg-branco text-grafite"}`}>
              <p className={`label ${i === 0 ? "text-branco/80" : "text-bronze-texto"}`}>{c.region}</p>
              <h3 className={`display mt-4 text-display-xl font-light ${i === 0 ? "" : "text-azul"}`}>{c.name}</h3>
              <ul className="mt-10">
                {c.points.map((p) => (
                  <li key={p} className={`border-t py-5 text-body-lg ${i === 0 ? "border-line-light text-branco/90" : "border-line"}`}>
                    {p}
                  </li>
                ))}
              </ul>
            </FadeUp>
          ))}
        </div>
      </section>

      <section className="bg-branco">
        <div className="container-page section">
          <SectionHeader label="Modelos de uso" lines={["Um imóvel,", "vários caminhos."]} note={investir.aviso} />
          <ul className="grid gap-x-10 sm:grid-cols-2 lg:grid-cols-4">
            {investir.modelos.map((m, i) => (
              <FadeUp as="li" key={m.title} delay={i * 0.06} className="border-t border-line py-9">
                <Icon name={m.icon} className="size-14" />
                <h3 className="display mt-6 text-display-md text-azul">{m.title}</h3>
                <p className="mt-4 max-w-[32ch] text-body-lg text-mute">{m.text}</p>
              </FadeUp>
            ))}
          </ul>
        </div>
      </section>

      <section className="container-page section">
        <SectionHeader label="Empreendimentos indicados" lines={["Três momentos", "de obra."]} note="Obra retomada, em obras e pronto para morar. Cada momento atende a um perfil." />
        <div className="grid gap-x-6 gap-y-14 lg:grid-cols-3">
          {empreendimentos.map((e, i) => (
            <EmpreendimentoCard key={e.slug} item={e} index={i} />
          ))}
        </div>
      </section>

      <ContactSection {...investir.contact} origem="/investir#contato" />
    </main>
  );
}
