"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { Picture, RenderTag } from "@/components/ui/Picture";
import type { Obra } from "@/content/obras";
import { fichas } from "@/content/obras-ficha";

const fmt = (n: number) => n.toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

/**
 * Resumo de uma obra entregue, em janela sobre a pagina (as obras entregues nao tem pagina
 * propria). Mostra a foto de capa e os dados do portfolio.
 * Fecha no X, na tecla Esc ou clicando fora.
 */
export function ObraModal({ obra, onClose }: { obra: Obra; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const f = fichas[obra.slug] ?? {};
  const photo = obra.image;
  const year = String(obra.yearLabel ?? obra.year);
  // Foto em pe (torres): no celular o quadro fica mais alto e a foto prende no topo, para o
  // predio aparecer inteiro em vez de so os andares do meio.
  const emPe = photo ? photo.height > photo.width : false;

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (!d.open) d.showModal();
    const root = document.documentElement;
    const prev = root.style.overflow;
    root.style.overflow = "hidden";
    return () => {
      root.style.overflow = prev;
    };
  }, []);

  const rows: [string, string | undefined][] = [
    ["Entrega", year],
    ["Cidade", `${obra.city} · ${obra.region}`],
    ["Unidades", String(obra.units)],
    ["Apartamentos", f.types],
    ["Torres", f.towers],
    ["Andares", f.floors],
    ["Área construída", obra.area ? `${fmt(obra.area)} m²` : undefined],
    ["Endereço", f.address],
  ];

  return createPortal(
    <dialog
      ref={ref}
      data-lenis-prevent
      aria-labelledby="obra-modal-titulo"
      onClose={onClose}
      onClick={(e) => {
        if (e.target === e.currentTarget) e.currentTarget.close();
      }}
      className="fixed inset-0 m-0 flex size-full max-h-none max-w-none overflow-y-auto bg-transparent p-4 backdrop:bg-noite/75 backdrop:backdrop-blur-sm md:p-8"
    >
      <div className="relative m-auto grid w-full max-w-[60rem] animate-[rise_0.6s_var(--ease-out-expo)_both] overflow-hidden rounded-card bg-branco text-grafite md:grid-cols-[1fr_1.1fr]">
        {/* Uma foto so por obra: a capa. */}
        <div className={`relative min-w-0 bg-pedra-escura md:aspect-auto md:min-h-[30rem] ${emPe ? "aspect-[4/5]" : "aspect-[4/3]"}`}>
          {photo ? <Picture image={photo} fill eager sizes="(min-width: 768px) 30rem, 92vw" imgClassName={`animate-[fade_0.5s_ease-out_both] ${emPe ? "max-md:object-top" : ""}`} /> : <span aria-hidden className="absolute inset-0 grid place-items-center text-mute">Coli</span>}
          {photo?.render && <RenderTag />}
        </div>

        <div className="p-6 md:p-9">
          <p className="label text-bronze-texto">Obra entregue · {year}</p>
          <h2 id="obra-modal-titulo" className="display mt-3 pr-10 text-display-md font-light text-azul">
            {obra.name}
          </h2>
          <p className="mt-3 text-body-lg text-mute">{obra.note ?? `Residencial com ${obra.units} unidades em ${obra.city}, entregue pela Coli em ${year}.`}</p>
          <dl className="mt-6 border-t border-line">
            {rows.map(([k, v]) =>
              v ? (
                <div key={k} className="grid grid-cols-[7.5rem_1fr] gap-x-4 border-b border-line py-2.5 text-small">
                  <dt className="text-mute">{k}</dt>
                  <dd className="text-grafite">{v}</dd>
                </div>
              ) : null,
            )}
          </dl>
          {f.leisure && <p className="mt-4 text-small text-mute">Lazer: {f.leisure.join(", ").toLowerCase()}.</p>}
        </div>

        <button
          type="button"
          onClick={() => ref.current?.close()}
          aria-label="Fechar"
          className="absolute right-3 top-3 grid size-10 cursor-pointer place-items-center rounded-full bg-branco text-azul shadow-[0_4px_16px_-4px_rgb(0_0_0/0.4)] transition-colors duration-300 hover:bg-azul hover:text-branco"
        >
          <svg viewBox="0 0 16 16" fill="none" aria-hidden className="size-4">
            <path d="M3 3l10 10M13 3L3 13" stroke="currentColor" strokeWidth="1.5" />
          </svg>
        </button>
      </div>
    </dialog>,
    document.body,
  );
}

/** Botao que abre o resumo de uma obra. Usado onde antes havia link para a pagina da obra. */
export function ObraButton({ obra, className = "", children }: { obra: Obra; className?: string; children: ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button type="button" aria-haspopup="dialog" onClick={() => setOpen(true)} className={`cursor-pointer text-left ${className}`}>
        {children}
      </button>
      {open && <ObraModal obra={obra} onClose={() => setOpen(false)} />}
    </>
  );
}
