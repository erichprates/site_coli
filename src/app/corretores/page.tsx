import type { Metadata } from "next";
import { SimplePage } from "@/components/sections/SimplePage";
import { corretores as page } from "@/content/paginas";

export const metadata: Metadata = { ...page.seo, alternates: { canonical: page.path } };

export default function Page() {
  return <SimplePage page={page} />;
}
