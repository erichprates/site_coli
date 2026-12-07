"use client";

import { usePathname } from "next/navigation";
import { whatsappMessages } from "@/content/site";
import { WhatsAppIcon } from "@/components/ui/SocialIcons";
import { whatsappUrl } from "@/lib/whatsapp";

/** Botao fixo de WhatsApp, em todas as paginas, com a mensagem ja escrita conforme a pagina. */
export function WhatsAppFab() {
  const pathname = usePathname().replace(/\/$/, "") || "/";
  const message = whatsappMessages[pathname] ?? whatsappMessages.default;
  return (
    <a
      href={whatsappUrl(message)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Falar com a Coli pelo WhatsApp"
      className="group fixed bottom-[calc(1rem+env(safe-area-inset-bottom))] right-4 z-40 flex h-14 min-w-14 items-center justify-center gap-3 rounded-full bg-[#0e7a40] px-3.5 text-branco shadow-[0_14px_36px_-12px_rgb(20_28_74/0.6)] transition-transform duration-500 ease-out-expo hover:scale-[1.04] md:bottom-6 md:right-6 md:pl-4 md:pr-6"
    >
      <WhatsAppIcon className="size-7 shrink-0" />
      <span className="hidden text-small font-medium md:block">WhatsApp</span>
    </a>
  );
}
