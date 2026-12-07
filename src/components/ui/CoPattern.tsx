import { useId } from "react";
import { LETTER_CO } from "./logo-paths";

/**
 * Grafismo da marca: o "co" do logo.
 * - `CoPattern`: repetido em padrao half-drop, cor solida, tom sobre tom.
 * - `CoMark`: o traco entrando grande, cortado pela borda.
 * A cor vem de `className` (text-...). Sem transparencia, como pede o brandbook.
 */
export function CoPattern({ className = "", scale = 1 }: { className?: string; scale?: number }) {
  const id = useId();
  const w = 300 * scale;
  const h = 190 * scale;
  const s = 0.36 * scale;
  return (
    <svg aria-hidden className={`pointer-events-none absolute inset-0 size-full ${className}`}>
      <defs>
        <pattern id={id} width={w} height={h} patternUnits="userSpaceOnUse">
          <g fill="currentColor">
            <path d={LETTER_CO} transform={`translate(${12 * scale} ${-58 * scale}) scale(${s})`} />
            <path d={LETTER_CO} transform={`translate(${12 * scale + w / 2} ${-58 * scale + h / 2}) scale(${s})`} />
            <path d={LETTER_CO} transform={`translate(${12 * scale + w / 2} ${-58 * scale - h / 2}) scale(${s})`} />
          </g>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  );
}

export function CoMark({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="60 224 300 156" className={`pointer-events-none ${className}`} fill="currentColor">
      <path d={LETTER_CO} />
    </svg>
  );
}
