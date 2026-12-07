import type { NextConfig } from "next";

// Publicacao estatica (GitHub Pages) quando STATIC_EXPORT=1: sem /api, com basePath.
// Na Vercel o site roda completo, com a rota /api/lead.
const isStatic = process.env.STATIC_EXPORT === "1";
const basePath = isStatic ? "/site_coli" : "";

const nextConfig: NextConfig = {
  ...(isStatic ? { output: "export" as const, basePath, assetPrefix: basePath, trailingSlash: true } : {}),
  // As imagens ja saem otimizadas do `npm run midias` (AVIF e WebP em varias larguras).
  images: { unoptimized: true },
  env: { NEXT_PUBLIC_BASE_PATH: basePath, NEXT_PUBLIC_STATIC: isStatic ? "1" : "" },
};

export default nextConfig;
