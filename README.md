# Site Coli

**No ar:** https://www.coliimoveis.com.br

## Publicação

- **Código:** GitHub, `erichprates/site_coli`. Cada push em `main` publica o site; as outras branches geram só uma prévia.
- **Hospedagem:** Vercel, na conta da Coli (cliente). O projeto saiu da conta pessoal do Erich em 14/12/2026. Variáveis de ambiente, domínios e logs ficam no painel dessa conta.
- **Domínio e DNS:** `coliimoveis.com.br`, com a zona de DNS na KingHost. O endereço sem `www` redireciona para `www.coliimoveis.com.br`. Qualquer registro novo (verificação do Search Console, e-mail, subdomínio) é criado no painel da KingHost, não na Vercel.
- **Endereço antigo:** `site-coli.vercel.app` era o link de teste. Não divulgar nem usar em material novo.
- **Pasta `.vercel/` local:** foi criada quando o projeto estava na conta pessoal. Antes de usar a CLI da Vercel nesta pasta (`vercel`, `vercel env pull`), vincule de novo com `vercel link` na conta da Coli. Para publicar não precisa da CLI: basta o push em `main`.
- **URL do site no código:** o padrão em `src/content/site.ts` é `https://www.coliimoveis.com.br` e vale para canônicos, sitemap, `robots.txt` e dados estruturados. A variável `NEXT_PUBLIC_SITE_URL` na Vercel só é necessária para usar outro endereço; hoje ela não precisa existir. Mantemos o `www` porque é o endereço que responde direto. Para inverter (sem `www` como principal), troque primeiro em Domains na Vercel e só depois o padrão no código.

## Google e indexação

Situação em 14/12/2026, conferida no site no ar:

- O site está liberado para indexar: páginas com `index, follow`, `robots.txt` liberando tudo menos `/api/`, sitemap em `https://www.coliimoveis.com.br/sitemap.xml` com 17 endereços no domínio definitivo.
- **Falta o Search Console**, que depende de uma conta Google com acesso da Coli:
  1. Criar a propriedade de domínio `coliimoveis.com.br`.
  2. Criar no DNS da KingHost o registro TXT que o Google fornecer (cobre o endereço com e sem `www`).
  3. Depois de verificado, enviar o sitemap.
- Alternativa à verificação por DNS: meta tag, definindo `GOOGLE_SITE_VERIFICATION` na Vercel da Coli (o código já lê essa variável em `src/app/layout.tsx`).
- Sem o Search Console o Google encontra o site sozinho, só demora mais e não dá para acompanhar a indexação.

## O que falta na Vercel

Nada obrigatório. Limpeza e opcionais:

- Apagar o projeto `site-coli` da conta pessoal do Erich, se ainda existir. O endereço `site-coli.vercel.app` ainda responde, mas o canônico dele aponta para o domínio definitivo e não compete nas buscas.
- `vercel link` na conta da Coli, só se formos usar a CLI.
- Variáveis do CRM, quando os formulários forem ligados (ver `src/app/api/lead/route.ts`).

Site institucional da Coli. Next.js (App Router), TypeScript, Tailwind CSS 4, Framer Motion e Lenis.

## Rodar localmente

```bash
npm install
npm run dev
```

Se o navegador mostrar **erro 431** em `localhost:3000` (cookies demais de outros projetos locais), suba assim:

```bash
NODE_OPTIONS='--max-http-header-size=131072' npm run dev
```

## Onde mexer

- Textos e listas: `src/content/` (site, home, empreendimentos, obras entregues, páginas, blog).
- Menu do topo e rodapé: `src/content/site.ts` (`mainNav`, `secondaryNav`, telefone, horário, redes).
- Blog: cada post é um item em `src/content/blog.ts` (título, resumo, data, capa e corpo em blocos). O endereço do post vem do `slug`.
- Empreendimentos à venda: `src/content/empreendimentos.ts`. O campo `video` liga o vídeo de fundo do card na página "À venda"; sem ele, o card usa a imagem de capa.
- Vídeos: ficam em `public/media/video`, sem som, em 1600 a 1920 px de largura. Para otimizar um vídeo novo:
  `ffmpeg -i original.mp4 -an -vf "scale=1920:-2,fps=30" -c:v libx264 -preset slow -crf 27 -pix_fmt yuv420p -movflags +faststart public/media/video/nome.mp4`
- Página Investir (cidades, gráfico de população, pilares): `investir` em `src/content/paginas.ts`.
- Obras entregues: lista em `src/content/obras.ts`, ficha de cada obra em `src/content/obras-ficha.ts`. Não há página por obra; os dados abrem em um card sobre a lista.
- Imagens: `npm run midias` gera as versões otimizadas em `public/media` a partir da pasta local `assets-brutos/` (que não vai para o git).
  - Foto nova: coloque o arquivo em `assets-brutos/`, acrescente uma linha em `scripts/otimizar-midias.mjs` (chave, arquivo, recorte e larguras) e rode `npm run midias`. O script pula o que já existe; para refazer uma imagem, apague os arquivos dela em `public/media` e a chave em `src/content/media.generated.json`.
  - Capas de obras ampliadas por IA ficam em `assets-brutos/extraidos/portfolio-ia/<obra>.png`; quando o arquivo existe, o script usa ele no lugar do recorte pequeno do portfólio.
  - Fotos de terceiros (Wikimedia) ficam em `assets-brutos/banco`, com a origem e a licença em `LEIA-ME.txt`.
- Pendências e pontos a confirmar com a Coli: `PENDENCIAS.md`.
- Formulários: `src/app/api/lead/route.ts` (hoje só valida e registra no log; falta ligar o CRM).
