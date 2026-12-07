import type { Metadata } from "next";
import { FadeUp } from "@/components/motion/FadeUp";
import { LeadForm } from "@/components/sections/LeadForm";
import { PageIntro } from "@/components/sections/PageIntro";
import { Button } from "@/components/ui/Button";
import { Confirm } from "@/components/ui/Confirm";
import { site, whatsappMessages } from "@/content/site";
import { whatsappUrl } from "@/lib/whatsapp";
import { JsonLd, breadcrumbLd, pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Contato e WhatsApp",
  description: "Fale com a Coli pelo WhatsApp ou pelo formulário. Atendimento para compra, investimento, corretores, clientes e proprietários de terrenos.",
  path: "/contato",
});

export default function Contato() {
  return (
    <main>
      <JsonLd data={breadcrumbLd([["Início", "/"], ["Contato", "/contato"]])} />
      <PageIntro label="Contato" lines={["Vamos", "conversar."]} lead="Conte o que você procura. Um consultor da Coli responde pelo WhatsApp." />
      <section className="container-page grid gap-14 pb-[var(--spacing-section)] lg:grid-cols-[1fr_1.4fr] lg:gap-24">
        <FadeUp>
          <h2 className="label text-mute">WhatsApp</h2>
          <p className="display mt-3 text-display-md text-azul">{site.whatsapp.display}</p>
          <p className="mt-2 text-small">
            <Confirm text={site.whatsapp.confirm} />
          </p>
          <div className="mt-6">
            <Button href={whatsappUrl(whatsappMessages["/contato"] ?? whatsappMessages.default)} external variant="whatsapp" size="lg">
              Chamar no WhatsApp
            </Button>
          </div>
          <dl className="mt-12 border-t border-line">
            <div className="border-b border-line py-5">
              <dt className="label text-mute">Endereço e horário</dt>
              <dd className="mt-2 text-body-lg">
                <Confirm text="[A CONFIRMAR: endereço dos escritórios e plantões, telefone fixo, e-mail e horário de atendimento]" />
              </dd>
            </div>
            <div className="border-b border-line py-5">
              <dt className="label text-mute">Redes</dt>
              <dd className="mt-2 space-y-1 text-body-lg">
                {site.social.map((s) => (
                  <a key={s.href} href={s.href} target="_blank" rel="noopener noreferrer" className="block text-azul underline-offset-4 hover:underline">
                    {s.label} {s.handle}
                  </a>
                ))}
              </dd>
            </div>
          </dl>
        </FadeUp>
        <FadeUp delay={0.1} className="rounded-frame bg-branco p-6 md:p-12">
          <h2 className="display mb-8 text-display-md text-azul">Envie uma mensagem</h2>
          <LeadForm origem="/contato" withMessage submitLabel="Enviar" />
        </FadeUp>
      </section>
    </main>
  );
}
