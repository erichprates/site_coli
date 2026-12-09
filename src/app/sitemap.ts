import type { MetadataRoute } from "next";
import { posts } from "@/content/blog";
import { empreendimentos } from "@/content/empreendimentos";
import { site } from "@/content/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  const entry = (path: string, priority: number, changeFrequency: "weekly" | "monthly" | "yearly" = "monthly") => ({ url: `${site.url}${path}`, lastModified, changeFrequency, priority });
  return [
    entry("", 1, "weekly"),
    entry("/empreendimentos", 0.9, "weekly"),
    ...empreendimentos.map((e) => entry(`/empreendimentos/${e.slug}`, 0.9, "weekly")),
    entry("/obras-entregues", 0.8),
    entry("/a-coli", 0.7),
    entry("/investir", 0.7),
    entry("/blog", 0.7, "weekly"),
    ...posts.map((p) => ({ ...entry(`/blog/${p.slug}`, 0.6), lastModified: new Date(`${p.date}T12:00:00Z`) })),
    entry("/contato", 0.6),
    entry("/corretores", 0.5),
    entry("/cliente", 0.5),
    entry("/terrenos", 0.5),
    entry("/privacidade", 0.2, "yearly"),
  ];
}
