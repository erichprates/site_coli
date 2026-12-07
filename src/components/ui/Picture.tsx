import { largest, srcSet, type MediaImage } from "@/lib/media";

/**
 * Imagem responsiva (AVIF + WebP em varias larguras, geradas por `npm run midias`).
 * `fill` faz a imagem cobrir o container (que precisa de tamanho e position relative).
 * `sizes` precisa dizer a largura real que a imagem ocupa na tela.
 */
export function Picture({
  image,
  sizes,
  fill = false,
  eager = false,
  className = "",
  imgClassName = "",
}: {
  image: MediaImage;
  sizes: string;
  fill?: boolean;
  eager?: boolean;
  className?: string;
  imgClassName?: string;
}) {
  return (
    <picture className={`${fill ? "absolute inset-0 block" : "block"} ${className}`}>
      <source type="image/avif" srcSet={srcSet(image, "avif")} sizes={sizes} />
      <source type="image/webp" srcSet={srcSet(image, "webp")} sizes={sizes} />
      <img
        src={largest(image)}
        alt={image.alt}
        width={image.width}
        height={image.height}
        loading={eager ? "eager" : "lazy"}
        fetchPriority={eager ? "high" : undefined}
        decoding="async"
        className={`${fill ? "size-full object-cover" : "h-auto w-full"} ${imgClassName}`}
      />
    </picture>
  );
}

/** Legenda obrigatoria das perspectivas 3D. */
export function RenderTag({ className = "" }: { className?: string }) {
  return (
    <span className={`pointer-events-none absolute bottom-3 right-3 z-10 rounded-full bg-grafite/75 px-2.5 py-1 text-[0.6875rem] font-medium tracking-wide text-branco backdrop-blur-sm ${className}`}>
      Perspectiva artística
    </span>
  );
}
