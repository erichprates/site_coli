import type { IconName } from "./icon-data";

/** Versao simples, de traco fino, de alguns icones da marca. Para listas compactas. */
const PATHS: Partial<Record<IconName, string>> = {
  edificio: "M5 21V4h9v17M14 9h5v12M3 21h18M8 8h3M8 12h3M8 16h3",
  contrato: "M7 3h8l4 4v14H7zM15 3v4h4M10 12h6M10 16h4",
  localizacao: "M12 21s-6-5.6-6-10.5a6 6 0 1 1 12 0C18 15.4 12 21 12 21zM12 8.5a2 2 0 1 0 0 4 2 2 0 0 0 0-4z",
  crescimento: "M4 20h16M5 15l4-4 3 3 6-7M14 7h4v4",
};

export function SimpleIcon({ name, className = "size-7" }: { name: IconName; className?: string }) {
  const d = PATHS[name];
  if (!d) return null;
  return (
    <svg aria-hidden viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d={d} />
    </svg>
  );
}
