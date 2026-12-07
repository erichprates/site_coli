import { I_DOT, I_STEM, LETTER_CO, LETTER_L, LOGO_VIEWBOX, OVAL } from "./logo-paths";

/**
 * Logo Coli (rebrand): oval aberta a direita e "coli" em minusculas. Usa a cor do texto
 * (currentColor): azul sobre claro, branco sobre azul ou foto. Sem tagline.
 */
export function Logo({ className = "", title }: { className?: string; title?: string }) {
  return (
    <svg viewBox={LOGO_VIEWBOX} className={className} fill="currentColor" role={title ? "img" : undefined} aria-hidden={title ? undefined : true}>
      {title && <title>{title}</title>}
      <path d={OVAL} />
      <path d={LETTER_L} />
      <path d={LETTER_CO} />
      <polygon points={I_DOT} />
      <polygon points={I_STEM} />
    </svg>
  );
}

/** Assinatura simplificada: "coli" sem a oval, para espacos horizontais estreitos. */
export function LogoWord({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="62 196 470 182" className={className} fill="currentColor" aria-hidden>
      <path d={LETTER_L} />
      <path d={LETTER_CO} />
      <polygon points={I_DOT} />
      <polygon points={I_STEM} />
    </svg>
  );
}
