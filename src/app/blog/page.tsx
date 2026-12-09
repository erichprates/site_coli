import type { Metadata } from "next";
import { PageIntro } from "@/components/sections/PageIntro";
import { PostCard } from "@/components/sections/PostCard";
import { posts } from "@/content/blog";
import { JsonLd, blogLd, breadcrumbLd, pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Blog: morar e investir em Ubatuba e no Vale do Paraíba",
  description: "Guias de compra, notícias das obras e informação sobre morar e investir em Ubatuba, Taubaté e região, por quem constrói há mais de 40 anos.",
  path: "/blog",
});

export default function Blog() {
  const [first, ...rest] = posts;
  return (
    <main>
      <JsonLd data={[breadcrumbLd([["Início", "/"], ["Blog", "/blog"]]), blogLd(posts)]} />
      <PageIntro label="Blog" lines={["Para decidir", "com calma."]} lead="Guias de compra, o andamento das obras e o que vale saber sobre morar e investir no litoral e no Vale." />

      <section className="container-page pb-[var(--spacing-section)]">
        {first && <PostCard post={first} featured eager />}
        {rest.length > 0 && (
          <div className="mt-16 grid gap-x-6 gap-y-14 border-t border-line pt-16 sm:grid-cols-2 md:mt-24 md:pt-24 lg:grid-cols-3">
            {rest.map((p, i) => (
              <PostCard key={p.slug} post={p} index={i % 3} />
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
