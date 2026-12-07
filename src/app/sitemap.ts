import type { MetadataRoute } from "next";
import { empreendimentos } from "@/content/empreendimentos";
import { site } from "@/content/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["", "/empreendimentos", ...empreendimentos.map((e) => `/empreendimentos/${e.slug}`), "/obras-entregues", "/a-coli", "/investir", "/corretores", "/cliente", "/terrenos", "/contato", "/privacidade"];
  return paths.map((p) => ({ url: `${site.url}${p}`, changeFrequency: "monthly", priority: p === "" ? 1 : p.startsWith("/empreendimentos") ? 0.9 : 0.6 }));
}
