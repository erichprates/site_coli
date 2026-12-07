import type { Metadata } from "next";
import { JsonLd, breadcrumbLd, pageMeta } from "@/lib/seo";
import { SimplePage } from "@/components/sections/SimplePage";
import { corretores as page } from "@/content/paginas";

export const metadata: Metadata = pageMeta({ ...page.seo, path: page.path });

export default function Page() {
  return (
    <>
      <JsonLd data={breadcrumbLd([["Início", "/"], ["Corretores e imobiliárias", page.path]])} />
      <SimplePage page={page} />
    </>
  );
}
