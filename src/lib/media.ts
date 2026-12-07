import generated from "@/content/media.generated.json";

/** Caminho publico considerando o basePath (GitHub Pages). */
export const asset = (p: string) => `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${p}`;

export type MediaImage = {
  /** Chave em public/media, sem extensao nem largura. Ex.: "diamond/fachada". */
  key: string;
  alt: string;
  width: number;
  height: number;
  widths: number[];
  /** Perspectiva 3D: a legenda "Perspectiva artistica" aparece junto da imagem. */
  render?: boolean;
  caption?: string;
};

const manifest = generated as Record<string, { width: number; height: number; widths: number[] }>;

/** Monta uma imagem a partir do manifesto gerado por `npm run midias`. */
export function img(key: string, alt: string, opts: { render?: boolean; caption?: string } = {}): MediaImage {
  const m = manifest[key];
  if (!m) throw new Error(`Imagem "${key}" nao esta no manifesto. Rode npm run midias.`);
  return { key, alt, ...m, ...opts };
}

export const srcSet = (image: MediaImage, ext: "avif" | "webp") =>
  image.widths.map((w) => `${asset(`/media/${image.key}-${w}.${ext}`)} ${w}w`).join(", ");

export const largest = (image: MediaImage, ext: "avif" | "webp" = "webp") =>
  asset(`/media/${image.key}-${image.widths[image.widths.length - 1]}.${ext}`);
