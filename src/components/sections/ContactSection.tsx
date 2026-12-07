import { FadeUp } from "@/components/motion/FadeUp";
import { RevealLines } from "@/components/motion/RevealLines";
import { Button } from "@/components/ui/Button";
import { CoPattern } from "@/components/ui/CoPattern";
import { Confirm } from "@/components/ui/Confirm";
import { WhatsAppIcon } from "@/components/ui/SocialIcons";
import { site, whatsappMessages } from "@/content/site";
import { whatsappUrl } from "@/lib/whatsapp";
import { LeadForm } from "./LeadForm";

/**
 * Bloco de conversa usado no fim das paginas: titulo, apoio, WhatsApp e formulario,
 * sobre o azul da marca com o grafismo do "co".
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
}) {
  return (
    <section id={id} className="relative overflow-hidden bg-azul text-branco">
      <CoPattern className="text-azul-claro" scale={1.15} />
      <div className="container-page section relative grid gap-14 lg:grid-cols-[1fr_1.15fr] lg:gap-24">
        <div>
          <p className="label mb-6 text-branco/80">{label}</p>
          <RevealLines lines={lines} className="display text-display-lg font-light" />
          <FadeUp delay={0.15}>
            <p className="mt-8 max-w-[38ch] text-body-lg text-branco/90">{text}</p>
            <div className="mt-8 flex flex-col items-start gap-3">
              <Button href={whatsappUrl(whatsappMessage ?? whatsappMessages.default)} external variant="outline-light" size="lg">
                <span className="flex items-center gap-2.5">
                  <WhatsAppIcon className="size-5 shrink-0" />
                  <span className="sr-only">WhatsApp </span>
                  {site.whatsapp.display}
                </span>
              </Button>
              <p className="text-small text-branco/85">
                <Confirm text={site.whatsapp.confirm} />
              </p>
            </div>
          </FadeUp>
        </div>
        <FadeUp delay={0.1} className="rounded-frame bg-azul p-1 md:p-2">
          <LeadForm origem={origem} interesse={interesse} tone="azul" submitLabel={submitLabel} withMessage={withMessage} />
        </FadeUp>
      </div>
    </section>
  );
}
