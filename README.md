# Site Coli

**Link de teste:** https://site-coli.vercel.app (atualizado em 07/12/2026 às 19:37; cada push em `main` publica de novo)

Site institucional da Coli. Next.js (App Router), TypeScript, Tailwind CSS 4, Framer Motion e Lenis.

## Rodar localmente

```bash
npm install
npm run dev
```

## Onde mexer

- Textos e listas: `src/content/` (site, home, empreendimentos, obras entregues, páginas).
- Imagens: `npm run midias` gera as versões otimizadas em `public/media` a partir da pasta local `assets-brutos/` (que não vai para o git).
- Formulários: `src/app/api/lead/route.ts` (hoje só valida e registra no log; falta ligar o CRM).
