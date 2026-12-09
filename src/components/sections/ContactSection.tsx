import { FadeUp } from "@/components/motion/FadeUp";
import { RevealLines } from "@/components/motion/RevealLines";
import { Button } from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/ui/SocialIcons";
import { site, whatsappMessages } from "@/content/site";
import { whatsappUrl } from "@/lib/whatsapp";
import { LeadForm } from "./LeadForm";

/**
 * Bloco de conversa usado no fim das paginas: titulo, apoio, WhatsApp e formulario,
 * sobre o azul da marca. `tone="light"` poe o bloco sobre branco, para a pagina em que ele
 * nao deve se confundir com o rodape azul.
 */
export function ContactSection({
  id = "contato",
  label = "Contato",
  lines,
  text,
  origem,
  interesse,
  submitLabel,
  whatsappMessage,
  withMessage,
  tone = "azul",
}: {
  id?: string;
  label?: string;
  lines: string[];
  text: string;
  origem: string;
  interesse?: string;
  submitLabel?: string;
  whatsappMessage?: string;
  withMessage?: boolean;
  tone?: "azul" | "light";
}) {
  const light = tone === "light";
  return (
    <section id={id} className={`relative overflow-hidden ${light ? "bg-branco text-azul" : "bg-azul text-branco"}`}>
      <div className="container-page section relative grid gap-14 lg:grid-cols-[1fr_1.15fr] lg:gap-24">
        <div>
          <p className={`label mb-6 ${light ? "text-azul" : "text-branco/80"}`}>{label}</p>
          <RevealLines lines={lines} className="display text-display-lg font-light" />
          <FadeUp delay={0.15}>
            <p className={`mt-8 max-w-[38ch] text-body-lg ${light ? "text-grafite" : "text-branco/90"}`}>{text}</p>
            <div className="mt-8 flex flex-col items-start gap-3">
              <Button href={whatsappUrl(whatsappMessage ?? whatsappMessages.default)} external variant={light ? "outline" : "outline-light"} size="lg">
                <span className="flex items-center gap-2.5">
                  <WhatsAppIcon className="size-5 shrink-0" />
                  <span className="sr-only">WhatsApp </span>
                  {site.whatsapp.display}
                </span>
              </Button>
            </div>
          </FadeUp>
        </div>
        <FadeUp delay={0.1} className={`rounded-frame p-1 md:p-2 ${light ? "" : "bg-azul"}`}>
          <LeadForm origem={origem} interesse={interesse} tone={light ? "light" : "azul"} submitLabel={submitLabel} withMessage={withMessage} />
        </FadeUp>
      </div>
    </section>
  );
}
