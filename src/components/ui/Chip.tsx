import type { ReactNode } from "react";

/** Etiqueta do momento da obra ("Em obras", "Obra retomada", "Pronto para morar") e afins. */
export function Chip({ children, tone = "light" }: { children: ReactNode; tone?: "light" | "azul" | "pedra" }) {
  const tones = {
    light: "bg-branco text-azul",
    azul: "bg-azul text-branco",
    pedra: "bg-pedra text-grafite",
  };
  return (
    <span className={`inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-[0.8125rem] font-medium tracking-[-0.005em] ${tones[tone]}`}>
      <span aria-hidden className="size-1.5 rounded-full bg-bronze" />
      {children}
    </span>
  );
}
