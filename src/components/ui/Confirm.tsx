import { Fragment } from "react";

/**
 * Mostra um texto destacando as marcacoes [A CONFIRMAR ...] e [A REVISAR ...].
 * Elas ficam visiveis de proposito ate o dado ser confirmado (ver PENDENCIAS.md).
 */
export function Confirm({ text }: { text: string }) {
  const parts = text.split(/(\[A (?:CONFIRMAR|REVISAR)[^\]]*\])/g);
  return (
    <>
      {parts.map((part, i) =>
        /^\[A (CONFIRMAR|REVISAR)/.test(part) ? (
          <mark key={i} className="rounded-sm bg-[#f4e3c8] px-1.5 py-0.5 text-[0.8em] font-medium not-italic tracking-normal text-[#5c4322]">
            {part}
          </mark>
        ) : (
          <Fragment key={i}>{part}</Fragment>
        ),
      )}
    </>
  );
}
