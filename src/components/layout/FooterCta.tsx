"use client";

import { usePathname } from "next/navigation";
import { LeadForm } from "@/components/sections/LeadForm";

/** Paginas que ja tem o proprio formulario: nelas a chamada do rodape nao aparece. */
const COM_FORMULARIO = ["/contato", "/investir", "/corretores", "/cliente", "/terrenos"];

/**
 * Chamada de contato no topo do rodape, com um formulario curto (nome e WhatsApp). Faz as
 * vezes da antiga secao "Contato" do fim das paginas. O WhatsApp fica logo abaixo, no rodape.
 */
export function FooterCta() {
  const pathname = usePathname();
  if (COM_FORMULARIO.includes(pathname) || /^\/empreendimentos\/[^/]+$/.test(pathname)) return null;
  return (
    <div id="contato" className="mb-10 grid scroll-mt-28 gap-8 border-b border-line-light pb-10 md:mb-[clamp(3rem,6vw,5rem)] md:pb-[clamp(3rem,6vw,5rem)] lg:grid-cols-[1fr_1.1fr] lg:items-start lg:gap-20">
      <div>
        <p className="display text-display-lg font-light">Vamos conversar.</p>
        <p className="mt-4 max-w-[38ch] text-balance text-body-lg text-branco/85">Para morar, veranear ou investir: deixe seu contato e um consultor da Coli mostra as melhores opções para você.</p>
      </div>
      <LeadForm origem={`${pathname}#rodape`} interesse="Outro assunto" fixedInteresse mini tone="azul" submitLabel="Quero receber um contato" />
    </div>
  );
}
