"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const KEY = "coli_cookies";

/**
 * Banner de cookies simples (LGPD). Guarda a escolha no navegador.
 * TODO: quando entrarem ferramentas de medicao (Analytics, pixel), so carregar depois do
 * "Aceitar" (ler localStorage.coli_cookies === "aceito").
 */
export function CookieBanner() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const id = window.setTimeout(() => {
      try {
        if (!localStorage.getItem(KEY)) setShow(true);
      } catch {
        /* sem armazenamento: nao mostra */
      }
    }, 2600);
    return () => window.clearTimeout(id);
  }, []);

  const choose = (value: "aceito" | "recusado") => {
    try {
      localStorage.setItem(KEY, value);
    } catch {
      /* segue */
    }
    setShow(false);
  };

  if (!show) return null;
  return (
    <div role="region" aria-label="Aviso de cookies" className="fixed inset-x-3 bottom-3 z-[45] mx-auto max-w-[44rem] rounded-2xl bg-branco p-5 text-grafite shadow-[0_18px_60px_-18px_rgb(20_28_74/0.5)] md:bottom-6 md:p-6">
      <p className="text-small leading-relaxed">
        Usamos cookies para o site funcionar e para entender como ele é usado. Você pode aceitar ou recusar os que não são essenciais. Saiba mais em{" "}
        <Link href="/privacidade" className="font-medium text-azul underline underline-offset-4">
          Privacidade e cookies
        </Link>
        .
      </p>
      <div className="mt-4 flex flex-wrap gap-2">
        <button type="button" onClick={() => choose("aceito")} className="h-10 cursor-pointer rounded-full bg-azul px-5 text-small font-medium text-branco transition-colors hover:bg-noite">
          Aceitar
        </button>
        <button type="button" onClick={() => choose("recusado")} className="h-10 cursor-pointer rounded-full border border-grafite/30 px-5 text-small font-medium transition-colors hover:border-azul hover:text-azul">
          Recusar
        </button>
      </div>
    </div>
  );
}
