import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { RevealImage } from "@/components/motion/RevealImage";
import { PostBody } from "@/components/sections/PostBody";
import { PostCard } from "@/components/sections/PostCard";
import { Picture } from "@/components/ui/Picture";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { dataPorExtenso, getPost, minutosDeLeitura, posts } from "@/content/blog";
import { largest } from "@/lib/media";
import { JsonLd, blogPostingLd, breadcrumbLd, pageMeta } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => posts.map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = getPost((await params).slug);
  if (!post) return {};
  const meta = pageMeta({ title: post.title, description: post.description, path: `/blog/${post.slug}`, image: largest(post.cover) });
  return { ...meta, openGraph: { ...meta.openGraph, type: "article", publishedTime: post.date } };
}

export default async function PostPage({ params }: Props) {
  const post = getPost((await params).slug);
  if (!post) notFound();
  const path = `/blog/${post.slug}`;
  const outros = posts.filter((p) => p.slug !== post.slug).slice(0, 3);

  return (
    <main>
      <JsonLd data={[blogPostingLd(post), breadcrumbLd([["Início", "/"], ["Blog", "/blog"], [post.title, path]])]} />

      <article>
        <header className="container-page pt-[clamp(9rem,22svh,14rem)]">
          <div className="mx-auto max-w-[60rem]">
            <p className="rise label flex flex-wrap items-center gap-x-3 gap-y-1 text-azul">
              <Link href="/blog" className="underline-offset-4 hover:underline">
                Blog
              </Link>
              <span aria-hidden className="size-1 rounded-full bg-bronze" />
              <span className="text-bronze-texto">{post.category}</span>
            </p>
            <h1 className="rise display mt-7 text-[clamp(2.25rem,5vw,4.75rem)] font-light text-azul" style={{ ["--rise-delay" as string]: "0.1s" }}>
              {post.title}
            </h1>
            <p className="rise lead mt-8 max-w-[38ch]" style={{ ["--rise-delay" as string]: "0.25s" }}>
              {post.description}
            </p>
            <p className="rise mt-8 border-t border-line pt-5 text-small text-mute" style={{ ["--rise-delay" as string]: "0.35s" }}>
              <time dateTime={post.date}>{dataPorExtenso(post.date)}</time> · {minutosDeLeitura(post)} min de leitura
            </p>
          </div>
          <RevealImage className="mx-auto mt-12 aspect-[4/3] max-w-[80rem] rounded-card bg-pedra-escura md:mt-16 md:aspect-[16/9]">
            <Picture image={post.cover} fill eager sizes="(min-width: 1280px) 80rem, 92vw" />
          </RevealImage>
        </header>

        <div className="container-page py-16 md:py-24">
          <PostBody body={post.body} />
        </div>
      </article>

      {outros.length > 0 && (
        <section className="container-page pb-[var(--spacing-section)]">
          <SectionHeader label="Blog" lines={["Continue", "lendo."]} />
          <div className="grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            {outros.map((p, i) => (
              <PostCard key={p.slug} post={p} index={i} as="h3" />
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
