import Link from "next/link";
import { FadeUp } from "@/components/motion/FadeUp";
import { RevealImage } from "@/components/motion/RevealImage";
import { Arrow } from "@/components/ui/Button";
import { Picture } from "@/components/ui/Picture";
import { dataPorExtenso, minutosDeLeitura, type Post } from "@/content/blog";

/**
 * Chamada de um post do blog. `featured` e o post mais recente, no topo da lista: foto ao lado
 * do texto no computador. O card inteiro e clicavel (o link do titulo cobre a area toda).
 */
export function PostCard({ post, featured = false, index = 0, eager = false, as: Title = "h2" }: { post: Post; featured?: boolean; index?: number; eager?: boolean; as?: "h2" | "h3" }) {
  return (
    <article className={`group relative ${featured ? "grid gap-8 lg:grid-cols-[1.35fr_1fr] lg:items-end lg:gap-16" : "flex flex-col"}`}>
      <RevealImage delay={index * 0.08} className={`rounded-card bg-pedra-escura ${featured ? "aspect-[4/3] lg:aspect-[16/10]" : "aspect-[4/3]"}`}>
        <Picture
          image={post.cover}
          fill
          eager={eager}
          sizes={featured ? "(min-width: 1024px) 55vw, 92vw" : "(min-width: 1024px) 30vw, (min-width: 640px) 46vw, 92vw"}
          imgClassName="transition-transform duration-[1600ms] ease-out-expo group-hover:scale-[1.05]"
        />
      </RevealImage>
      <FadeUp delay={index * 0.08 + 0.1} className={featured ? "lg:pb-2" : "mt-6 flex flex-1 flex-col"}>
        <p className="label text-bronze-texto">{post.category}</p>
        <Title className={`display mt-4 text-azul ${featured ? "text-display-md lg:text-[clamp(2rem,3.2vw,3.5rem)]" : "text-[1.5rem] leading-[1.1] md:text-[1.75rem]"}`}>
          <Link href={`/blog/${post.slug}`} className="after:absolute after:inset-0">
            {post.title}
          </Link>
        </Title>
        <p className={`mt-4 text-mute ${featured ? "max-w-[46ch] text-body-lg" : "max-w-[42ch] pb-6 text-body"}`}>{post.description}</p>
        <p className={`flex items-center justify-between gap-6 border-t border-line pt-4 text-small text-mute ${featured ? "mt-8" : "mt-auto"}`}>
          <span>
            <time dateTime={post.date}>{dataPorExtenso(post.date)}</time> · {minutosDeLeitura(post)} min de leitura
          </span>
          <Arrow className="text-azul transition-transform duration-500 ease-out-expo group-hover:translate-x-1.5" />
        </p>
      </FadeUp>
    </article>
  );
}
