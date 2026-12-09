"use client";

import { useEffect, useRef, useState } from "react";
import { CoPattern } from "@/components/ui/CoPattern";

/**
 * Mapa do Google. Carrega sozinho quando a secao chega perto da tela, para nao pesar a abertura
 * da pagina; ate la (e se o navegador bloquear) ficam o botao e o link para o Google Maps.
 */
export function MapEmbed({ query, title }: { query: string; title: string }) {
  const [on, setOn] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const q = encodeURIComponent(query);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setOn(true);
        io.disconnect();
      },
      { rootMargin: "600px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={box} className="relative aspect-[4/5] overflow-hidden rounded-card bg-azul sm:aspect-[16/10]">
      {on ? (
        <iframe title={title} src={`https://www.google.com/maps?q=${q}&z=15&output=embed`} referrerPolicy="no-referrer-when-downgrade" className="absolute inset-0 size-full border-0" />
      ) : (
        <>
          <CoPattern className="text-azul-claro" />
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 p-6 text-center text-branco">
            <button type="button" onClick={() => setOn(true)} className="h-13 cursor-pointer rounded-full bg-branco px-7 py-4 text-small font-medium text-azul transition-transform duration-500 ease-out-expo hover:scale-[1.04]">
              Ver no mapa
            </button>
            <a href={`https://www.google.com/maps/search/?api=1&query=${q}`} target="_blank" rel="noopener noreferrer" className="text-small text-branco underline underline-offset-4">
              Abrir no Google Maps
            </a>
          </div>
        </>
      )}
    </div>
  );
}
