"use client";

import { usePathname } from "next/navigation";
import { whatsappMessages } from "@/content/site";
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
      className="group fixed bottom-4 right-4 z-40 flex h-14 items-center gap-3 rounded-full bg-[#0e7a40] pl-4 pr-4 text-branco shadow-[0_14px_36px_-12px_rgb(20_28_74/0.6)] transition-transform duration-500 ease-out-expo hover:scale-[1.04] md:bottom-6 md:right-6 md:pr-6"
    >
      <svg viewBox="0 0 24 24" className="size-6 shrink-0" fill="currentColor" aria-hidden>
        <path d="M12.04 2a9.9 9.9 0 0 0-8.44 15.1L2 22l5.05-1.56A9.93 9.93 0 1 0 12.04 2Zm0 1.8a8.12 8.12 0 1 1-4.3 15.02l-.31-.19-2.83.87.9-2.74-.2-.33A8.12 8.12 0 0 1 12.04 3.8Zm-3.4 4.3c-.2 0-.5.07-.77.36-.26.29-1 .98-1 2.38 0 1.4 1.03 2.76 1.17 2.95.15.2 2 3.16 4.94 4.3 2.44.96 2.94.77 3.47.72.53-.05 1.7-.7 1.95-1.37.24-.67.24-1.25.17-1.37-.07-.12-.27-.2-.56-.34-.29-.15-1.7-.84-1.97-.94-.26-.1-.46-.14-.65.15-.2.29-.75.94-.92 1.13-.17.2-.34.22-.63.07-.29-.14-1.22-.45-2.33-1.43a8.7 8.7 0 0 1-1.61-2c-.17-.3-.02-.45.13-.6.13-.13.29-.34.43-.5.15-.18.2-.3.3-.5.1-.19.04-.36-.03-.5-.07-.15-.64-1.58-.9-2.16-.22-.52-.46-.53-.66-.54l-.53-.01Z" />
      </svg>
      <span className="hidden text-small font-medium md:block">WhatsApp</span>
    </a>
  );
}
