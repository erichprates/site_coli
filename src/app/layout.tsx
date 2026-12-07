import type { Metadata, Viewport } from "next";
import { DM_Sans } from "next/font/google";
import type { ReactNode } from "react";
import { CookieBanner } from "@/components/layout/CookieBanner";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { WhatsAppFab } from "@/components/layout/WhatsAppFab";
import { SmoothScroll } from "@/components/motion/SmoothScroll";
import { site } from "@/content/site";
import { JsonLd, organizationLd, websiteLd } from "@/lib/seo";
import "./globals.css";

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const title = `${site.name} | Construtora e incorporadora em Ubatuba e Taubaté`;
const social = `${site.name}. ${site.slogan}`;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: title, template: `%s | ${site.name}` },
  description: site.description,
  applicationName: site.name,
  alternates: { canonical: "/" },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 } },
  // Search Console: defina GOOGLE_SITE_VERIFICATION na Vercel com o codigo de verificacao.
  verification: process.env.GOOGLE_SITE_VERIFICATION ? { google: process.env.GOOGLE_SITE_VERIFICATION } : undefined,
  formatDetection: { telephone: false },
  openGraph: {
    type: "website",
    siteName: site.name,
    locale: "pt_BR",
    url: "/",
    title: social,
    description: site.description,
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "Coli. Construímos o que permanece." }],
  },
  twitter: { card: "summary_large_image", title: social, description: site.description, images: ["/og.jpg"] },
};

export const viewport: Viewport = { themeColor: "#273a93" };


export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR" className={`${dmSans.variable} antialiased`}>
      <body className="min-h-dvh">
        <a
          href="#conteudo"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-full focus:bg-azul focus:px-5 focus:py-3 focus:text-branco"
        >
          Pular para o conteúdo
        </a>
        <SmoothScroll>
          <Header />
          <div id="conteudo">{children}</div>
          <Footer />
          <WhatsAppFab />
          <CookieBanner />
        </SmoothScroll>
        <JsonLd data={[organizationLd, websiteLd]} />
      </body>
    </html>
  );
}
