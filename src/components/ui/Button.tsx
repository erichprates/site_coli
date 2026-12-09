import Link from "next/link";
import type { ReactNode } from "react";

type Variant = "azul" | "bronze" | "branco" | "outline" | "outline-light" | "whatsapp";
type Size = "sm" | "md" | "lg";

const base =
  "group/btn relative inline-flex shrink-0 cursor-pointer items-center justify-center gap-3 overflow-hidden whitespace-nowrap rounded-control font-medium tracking-[-0.01em] transition-colors duration-500 ease-out-expo disabled:cursor-not-allowed disabled:opacity-60";

const variants: Record<Variant, string> = {
  azul: "bg-azul text-branco",
  bronze: "bg-bronze text-branco",
  branco: "bg-branco text-azul",
  outline: "border border-grafite/30 text-grafite hover:border-azul hover:text-branco",
  "outline-light": "border border-branco/50 text-branco hover:border-branco hover:text-azul",
  whatsapp: "bg-branco text-grafite border border-line hover:text-branco hover:border-azul",
};

/** Cor que sobe por dentro do botao no hover. */
const fills: Record<Variant, string> = {
  azul: "bg-noite",
  bronze: "bg-bronze-texto",
  branco: "bg-pedra",
  outline: "bg-azul",
  "outline-light": "bg-branco",
  whatsapp: "bg-azul",
};

const sizes: Record<Size, string> = {
  sm: "h-10 px-5 text-small",
  md: "h-12 px-6 text-small",
  lg: "h-14 px-5 text-small sm:px-8 sm:text-body",
};

export function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden className={`size-4 shrink-0 ${className}`}>
      <path d="M1 8h13M9 3l5 5-5 5" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  );
}

type Props = {
  children: ReactNode;
  variant?: Variant;
  size?: Size;
  arrow?: boolean;
  className?: string;
} & ({ href: string; external?: boolean; type?: never; disabled?: never; onClick?: never } | { href?: never; external?: never; type?: "button" | "submit"; disabled?: boolean; onClick?: () => void });

/** Botao da marca. No hover, a cor sobe por dentro e a seta sai pela direita e reentra pela esquerda. */
export function Button({ children, variant = "azul", size = "md", arrow = true, className = "", ...rest }: Props) {
  const inner = (
    <>
      <span aria-hidden className={`absolute inset-0 translate-y-[101%] rounded-[inherit] transition-transform duration-500 ease-out-expo group-hover/btn:translate-y-0 ${fills[variant]}`} />
      <span className="relative">{children}</span>
      {arrow && (
        <span className="relative block size-4 overflow-hidden">
          <Arrow className="absolute inset-0 transition-transform duration-500 ease-out-expo group-hover/btn:translate-x-[110%]" />
          <Arrow className="absolute inset-0 -translate-x-[110%] transition-transform duration-500 ease-out-expo group-hover/btn:translate-x-0" />
        </span>
      )}
    </>
  );
  const cls = `${base} ${variants[variant]} ${sizes[size]} ${className}`;
  if (rest.href !== undefined) {
    return rest.external ? (
      <a href={rest.href} target="_blank" rel="noopener noreferrer" className={cls}>
        {inner}
      </a>
    ) : (
      <Link href={rest.href} className={cls}>
        {inner}
      </Link>
    );
  }
  return (
    <button type={rest.type ?? "button"} disabled={rest.disabled} onClick={rest.onClick} className={cls}>
      {inner}
    </button>
  );
}

/** Link de texto com seta: sublinhado fino que se redesenha no hover. */
export function ArrowLink({ href, children, className = "" }: { href: string; children: ReactNode; className?: string }) {
  return (
    <Link href={href} className={`group/link inline-flex items-center gap-2.5 font-medium tracking-[-0.01em] ${className}`}>
      <span className="relative pb-1">
        {children}
        <span aria-hidden className="absolute inset-x-0 bottom-0 h-px origin-right scale-x-100 bg-current transition-transform duration-500 ease-out-expo group-hover/link:scale-x-0" />
        <span aria-hidden className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-current transition-transform delay-200 duration-500 ease-out-expo group-hover/link:scale-x-100" />
      </span>
      <Arrow className="transition-transform duration-500 ease-out-expo group-hover/link:translate-x-1.5" />
    </Link>
  );
}
