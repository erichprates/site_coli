"use client";

const KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content", "gclid", "fbclid"] as const;
const STORE = "coli_utm";

export type Utm = Partial<Record<(typeof KEYS)[number], string>> & { landing?: string; referrer?: string };

/** Guarda as UTMs da primeira visita na sessao, para irem junto com o lead. */
export function captureUtm() {
  try {
    const params = new URLSearchParams(window.location.search);
    const found: Utm = {};
    for (const k of KEYS) {
      const v = params.get(k);
      if (v) found[k] = v.slice(0, 200);
    }
    const saved = sessionStorage.getItem(STORE);
    if (Object.keys(found).length || !saved) {
      sessionStorage.setItem(
        STORE,
        JSON.stringify({ ...found, landing: window.location.pathname, referrer: document.referrer.slice(0, 300) }),
      );
    }
  } catch {
    /* navegacao privada: segue sem guardar */
  }
}

export function readUtm(): Utm {
  try {
    return JSON.parse(sessionStorage.getItem(STORE) ?? "{}");
  } catch {
    return {};
  }
}
