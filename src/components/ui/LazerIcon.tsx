/** Icones de linha, simples, para os itens de lazer. Escolhidos pelo texto do item. */
const ICONS = {
  piscina: '<path d="M2.5 17c1.6 0 1.6 1.2 3.2 1.2S7.3 17 8.9 17s1.6 1.2 3.2 1.2S13.7 17 15.3 17s1.6 1.2 3.2 1.2S20 17 21.5 17"/><path d="M2.5 21c1.6 0 1.6-1.2 3.2-1.2S7.3 21 8.9 21s1.6-1.2 3.2-1.2S13.7 21 15.3 21s1.6-1.2 3.2-1.2S20 21 21.5 21"/><path d="M8.5 14V6a2 2 0 0 1 4 0M14.5 14V6a2 2 0 0 1 4 0M8.5 9h6M8.5 12h6"/>',
  spa: '<path d="M3.5 13h17v1.5a4.5 4.5 0 0 1-4.5 4.5H8a4.5 4.5 0 0 1-4.5-4.5zM7 19l-1 2M17 19l1 2"/><path d="M8.5 9.5c-1.2-1.2 1.2-2.3 0-4M12 9.5c-1.2-1.2 1.2-2.3 0-4M15.5 9.5c-1.2-1.2 1.2-2.3 0-4"/>',
  gourmet: '<path d="M6 3v6a2.5 2.5 0 0 0 5 0V3M8.5 3v18M17.5 21V3c-2.2 1.6-3.5 4.2-3.5 7.5V13h3.5"/>',
  churrasqueira: '<path d="M12 3c1 3.2 4.5 4.7 4.5 9a4.5 4.5 0 0 1-9 0c0-1.7.8-3 1.7-4 .3 1.3 1 2 1.6 2.3C11 8.3 10.5 5.5 12 3z"/><path d="M6.5 20.5h11"/>',
  academia: '<path d="M2.5 10v4M5.5 7v10M18.5 7v10M21.5 10v4M5.5 12h13"/>',
  cinema: '<rect x="3" y="5.5" width="18" height="13" rx="1.5"/><path d="M10 9.3v5.4l4.7-2.7z"/>',
  brinquedoteca: '<rect x="3.5" y="13" width="7.5" height="7.5" rx="1"/><rect x="13" y="13" width="7.5" height="7.5" rx="1"/><rect x="8.25" y="3.5" width="7.5" height="7.5" rx="1"/>',
  playground: '<path d="M4.5 21 8.5 3.5h7L19.5 21M9.5 4v9.5M14.5 4v9.5"/><rect x="8" y="13.5" width="8" height="2.2" rx="1"/>',
  jogos: '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="3.2"/><path d="M12 10.8v2.4"/>',
  lounge: '<path d="M5.5 10.5V8a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v2.5"/><path d="M3 12.5a2 2 0 0 1 4 0V15h10v-2.5a2 2 0 0 1 4 0V18.5H3zM6 18.5v2M18 18.5v2"/>',
  festas: '<path d="M8 3.5h8l-1 7a3 3 0 0 1-6 0zM12 13.5v7M8.5 20.5h7"/>',
  portaria: '<path d="M12 3l7.5 3v5.2c0 4.3-3 7.8-7.5 9.8-4.5-2-7.5-5.5-7.5-9.8V6z"/><path d="m9.2 12 2 2 3.6-4.2"/>',
  medicao: '<path d="M3.5 16.5a8.5 8.5 0 0 1 17 0M12 16.5l4-5.5M3 20.5h18"/>',
  acessibilidade: '<circle cx="12" cy="4.5" r="1.7"/><path d="M6 9h12M12 9v6.5M12 15.5 9 21M12 15.5l3 5.5"/>',
  bicicletario: '<circle cx="5.8" cy="16" r="3.6"/><circle cx="18.2" cy="16" r="3.6"/><path d="M5.8 16 9.5 8.5h5l3.7 7.5M9.5 8.5l4 7.5h-7.7M8 5.5h3M14.5 8.5V6h2"/>',
  vagas: '<rect x="3.5" y="3.5" width="17" height="17" rx="3"/><path d="M9.5 17V7.5h3.2a2.8 2.8 0 0 1 0 5.6H9.5"/>',
  elevador: '<rect x="4.5" y="3" width="15" height="18" rx="1.5"/><path d="M12 3v18M7 11l1.3-2 1.3 2M14.4 13l1.3 2 1.3-2"/>',
  padrao: '<circle cx="12" cy="12" r="8.5"/><path d="m8.5 12.2 2.4 2.4 4.6-5.2"/>',
} as const;

const REGRAS: [RegExp, keyof typeof ICONS][] = [
  [/piscina|deck molhado|raia/i, "piscina"],
  [/\bspa\b|ofur[ôo]|sauna|hidro/i, "spa"],
  [/churrasqueira/i, "churrasqueira"],
  [/gourmet/i, "gourmet"],
  [/academia|fitness/i, "academia"],
  [/cinema/i, "cinema"],
  [/brinquedoteca/i, "brinquedoteca"],
  [/playground/i, "playground"],
  [/jogos/i, "jogos"],
  [/festas/i, "festas"],
  [/lounge|terra[çc]o|estar/i, "lounge"],
  [/portaria|seguran[çc]a/i, "portaria"],
  [/medi[çc][ãa]o/i, "medicao"],
  [/acessibilidade/i, "acessibilidade"],
  [/biciclet/i, "bicicletario"],
  [/vagas|estacionamento|garagem/i, "vagas"],
  [/elevador/i, "elevador"],
];

export function LazerIcon({ item, className = "size-8" }: { item: string; className?: string }) {
  const name = REGRAS.find(([re]) => re.test(item))?.[1] ?? "padrao";
  return <svg aria-hidden viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.4} strokeLinecap="round" strokeLinejoin="round" className={className} dangerouslySetInnerHTML={{ __html: ICONS[name] }} />;
}
