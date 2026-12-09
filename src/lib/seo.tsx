import type { Metadata } from "next";
import type { Post } from "@/content/blog";
import type { Empreendimento } from "@/content/empreendimentos";
import { site } from "@/content/site";
import { largest } from "@/lib/media";

/** Dados estruturados (schema.org em JSON-LD) usados pelo Google. */
export function JsonLd({ data }: { data: object | object[] }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}

const abs = (path: string) => (path.startsWith("http") ? path : `${site.url}${path}`);
const ORG_ID = `${site.url}/#organizacao`;

export const organizationLd = {
  "@context": "https://schema.org",
  "@type": ["Organization", "GeneralContractor"],
  "@id": ORG_ID,
  name: site.name,
  legalName: site.legalName,
  url: site.url,
  logo: abs("/apple-icon.png"),
  image: abs("/og.jpg"),
  description: site.description,
  slogan: site.slogan,
  foundingDate: "1984",
  areaServed: ["Ubatuba, SP", "Taubaté, SP", "Vale do Paraíba", "Litoral Norte de São Paulo"],
  sameAs: site.social.map((s) => s.href),
  address: site.offices.map((o) => ({
    "@type": "PostalAddress",
    name: o.role,
    streetAddress: [o.street, o.place, o.district].filter(Boolean).join(", "),
    addressLocality: o.city,
    addressRegion: o.uf,
    ...(o.cep ? { postalCode: o.cep } : {}),
    addressCountry: "BR",
  })),
};

export const websiteLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${site.url}/#site`,
  url: site.url,
  name: site.name,
  inLanguage: "pt-BR",
  publisher: { "@id": ORG_ID },
};

export const breadcrumbLd = (items: [string, string][]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: items.map(([name, path], i) => ({ "@type": "ListItem", position: i + 1, name, item: abs(path) })),
});

export const itemListLd = (name: string, items: [string, string][]) => ({
  "@context": "https://schema.org",
  "@type": "ItemList",
  name,
  itemListElement: items.map(([n, path], i) => ({ "@type": "ListItem", position: i + 1, name: n, url: abs(path) })),
});

const addressLd = (street: string | undefined, city: string) => ({
  "@type": "PostalAddress",
  ...(street ? { streetAddress: street.replace(new RegExp(`,?\\s*${city},?\\s*(SP|MG)\\s*$`), "") } : {}),
  addressLocality: city,
  addressRegion: city === "Itajubá" ? "MG" : "SP",
  addressCountry: "BR",
});

/** Empreendimento a venda: conjunto residencial, sem oferta de valor. */
export const empreendimentoLd = (e: Empreendimento) => ({
  "@context": "https://schema.org",
  "@type": "ApartmentComplex",
  name: e.name,
  description: e.seo.description,
  url: abs(`/empreendimentos/${e.slug}`),
  image: abs(largest(e.cover)),
  address: addressLd(e.location.address.includes("[") ? undefined : e.location.address, e.city),
  numberOfAccommodationUnits: Number(e.facts[0].value) || undefined,
  amenityFeature: e.leisure.items.map((name) => ({ "@type": "LocationFeatureSpecification", name, value: true })),
  brand: { "@id": ORG_ID },
});

/** Post do blog. */
export const blogPostingLd = (p: Post) => ({
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  headline: p.title,
  description: p.description,
  url: abs(`/blog/${p.slug}`),
  mainEntityOfPage: abs(`/blog/${p.slug}`),
  image: abs(largest(p.cover)),
  datePublished: p.date,
  dateModified: p.date,
  articleSection: p.category,
  inLanguage: "pt-BR",
  author: { "@id": ORG_ID },
  publisher: { "@id": ORG_ID },
});

/** Lista de posts do blog. */
export const blogLd = (posts: Post[]) => ({
  "@context": "https://schema.org",
  "@type": "Blog",
  "@id": `${site.url}/blog#blog`,
  url: abs("/blog"),
  name: `Blog ${site.name}`,
  inLanguage: "pt-BR",
  publisher: { "@id": ORG_ID },
  blogPost: posts.map((p) => ({ "@type": "BlogPosting", headline: p.title, url: abs(`/blog/${p.slug}`), datePublished: p.date })),
});

/**
 * Metadados completos de uma pagina: titulo, descricao, endereco canonico e os dados de
 * compartilhamento (Open Graph e Twitter) com o titulo da propria pagina.
 */
export function pageMeta({ title, description, path, image = "/og.jpg" }: { title: string; description: string; path: string; image?: string }): Metadata {
  const full = `${title} | ${site.name}`;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { type: "website", siteName: site.name, locale: "pt_BR", url: path, title: full, description, images: [{ url: image, alt: title }] },
    twitter: { card: "summary_large_image", title: full, description, images: [image] },
  };
}
