import Link from "next/link";
import { Fragment, type ReactNode } from "react";
import { Picture } from "@/components/ui/Picture";
import type { Bloco } from "@/content/blog";

/** Transforma [texto](/caminho) em link e **texto** em negrito. */
function inline(text: string): ReactNode[] {
  return text.split(/(\[[^\]]+\]\([^)]+\)|\*\*[^*]+\*\*)/g).map((part, i) => {
    const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (link) {
      const cls = "font-medium text-azul underline decoration-azul/35 underline-offset-4 transition-colors hover:decoration-azul";
      return link[2].startsWith("/") ? (
        <Link key={i} href={link[2]} className={cls}>
          {link[1]}
        </Link>
      ) : (
        <a key={i} href={link[2]} target="_blank" rel="noopener noreferrer" className={cls}>
          {link[1]}
        </a>
      );
    }
    const bold = part.match(/^\*\*([^*]+)\*\*$/);
    if (bold) return <strong key={i}>{bold[1]}</strong>;
    return <Fragment key={i}>{part}</Fragment>;
  });
}

/** Corpo do post: coluna de leitura estreita, com as fotos um pouco mais largas que o texto. */
export function PostBody({ body }: { body: Bloco[] }) {
  return (
    <div className="mx-auto max-w-[44rem] text-[1.125rem] leading-[1.7] text-grafite md:text-[1.1875rem]">
      {body.map((b, i) => {
        if (typeof b === "string")
          return (
            <p key={i} className="mt-6 first:mt-0">
              {inline(b)}
            </p>
          );
        if ("h2" in b)
          return (
            <h2 key={i} className="display mt-14 text-[1.75rem] leading-[1.1] text-azul md:mt-16 md:text-[2.25rem]">
              {b.h2}
            </h2>
          );
        if ("lista" in b)
          return (
            <ul key={i} className="mt-6 border-t border-line">
              {b.lista.map((item) => (
                <li key={item} className="flex gap-4 border-b border-line py-4">
                  <span aria-hidden className="mt-[0.7em] size-1.5 shrink-0 rounded-full bg-bronze" />
                  <span>{inline(item)}</span>
                </li>
              ))}
            </ul>
          );
        if ("destaque" in b)
          return (
            <blockquote key={i} className="lead my-12 border-l-2 border-bronze pl-6 text-azul md:my-14 md:pl-8">
              {inline(b.destaque)}
            </blockquote>
          );
        return (
          <figure key={i} className="my-12 md:-mx-12 md:my-14">
            <Picture image={b.imagem} sizes="(min-width: 768px) 50rem, 92vw" className="overflow-hidden rounded-card bg-pedra-escura" />
            <figcaption className="mt-3 text-small text-mute">{b.imagem.caption ?? b.imagem.alt}</figcaption>
          </figure>
        );
      })}
    </div>
  );
}
