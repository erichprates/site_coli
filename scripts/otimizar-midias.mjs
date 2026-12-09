// Recorta e otimiza as imagens do site a partir de assets-brutos/ (fora do git).
// Gera AVIF + WebP em larguras responsivas em public/media e um manifesto em
// src/content/media.generated.json (largura, altura e larguras disponiveis de cada imagem).
// Uso: npm run midias            (so o que falta)
//      npm run midias -- --force (refaz tudo)
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const ROOT = path.resolve(import.meta.dirname, "..");
const RAW = path.join(ROOT, "assets-brutos");
const OUT = path.join(ROOT, "public", "media");
const MANIFEST = path.join(ROOT, "src", "content", "media.generated.json");
const FORCE = process.argv.includes("--force");
const MAX_BYTES = 400 * 1024;

sharp.cache(false);

/** Acha um arquivo pelo comeco do nome (os nomes do Drive tem acentos e simbolos). */
function find(dir, startsWith, ext) {
  const abs = path.join(RAW, dir);
  const hit = fs
    .readdirSync(abs)
    .map((f) => [f, f.normalize("NFC")])
    .find(([, n]) => n.startsWith(startsWith.normalize("NFC")) && (!ext || n.toLowerCase().endsWith(ext)));
  if (!hit) throw new Error(`Nao achei "${startsWith}" em ${dir}`);
  return path.join(abs, hit[0]);
}
function sub(parent, startsWith) {
  const hit = fs.readdirSync(path.join(RAW, parent)).find((f) => f.normalize("NFC").startsWith(startsWith.normalize("NFC")));
  if (!hit) throw new Error(`Nao achei a pasta "${startsWith}" em ${parent}`);
  return path.join(parent, hit);
}

const SC = "site-coli";
const DIAMOND = sub(SC, "02 Diamond");
const REMB = sub(SC, "04 Rembrandt");
const PORT = sub(SC, "05");
const D3D = path.join(DIAMOND, "Perspectivas 3D");
const DOBRA = path.join(DIAMOND, "Fotos da obra");
const DPLAN = path.join(DIAMOND, "Plantas");
const RREAIS = path.join(REMB, "Fotos reais");
const R3D = path.join(REMB, "Perspectivas 3D");
const RBOOK = path.join(REMB, "Book e imagens do book");
const D26 = path.join(RAW, "extraidos", "diamond-2026");
const XAMB = "extraidos/ambar";
const XPORT = "extraidos/portfolio";
const BOOK = (n) => sub(PORT, n);
/** Foto de obra ampliada por IA (mesma foto, mais nitida), quando ja foi gerada. */
const IA = (slug) => path.join(RAW, "extraidos", "portfolio-ia", `${slug}.png`);

// Recorte padrao das perspectivas do Diamond: tira a legenda de cima e o texto legal de baixo.
const D = { t: 0.065, b: 0.095 };
// Recorte padrao das fotos tiradas das paginas do portfolio: tira a legenda miuda das bordas.
const PF = { t: 0.07, l: 0.035, r: 0.02, b: 0.01 };
const W_FULL = [640, 1080, 1600, 2200];
const W_CARD = [480, 800, 1200];
const W_SMALL = [320, 640];

/** key -> { src, crop {t,r,b,l em fracao}, widths, upscale } */
const jobs = {
  // ---------- Diamond ----------
  // Perspectivas novas do Diamond, enviadas em 09/12/2026 (sem legenda nas bordas, entram sem recorte).
  "diamond/fachada": { src: path.join(D26, "fachada.png"), widths: W_FULL },
  "diamond/fachada-rua": { src: path.join(D26, "fachada-rua.png"), widths: W_FULL },
  "diamond/fachada-detalhe": { src: path.join(D26, "fachada-detalhe.png"), widths: [640, 1080, 1600] },
  "diamond/entrada": { src: path.join(D26, "entrada.png"), widths: W_FULL },
  "diamond/living": { src: path.join(D26, "living.png"), widths: W_FULL },
  "diamond/varanda": { src: path.join(D26, "varanda.png"), widths: W_FULL },
  "diamond/piscina": { src: path.join(D26, "piscina.png"), widths: W_FULL },
  "diamond/piscina-detalhe": { src: path.join(D26, "piscina-detalhe.png"), widths: [640, 1080, 1600] },
  "diamond/piscina-aquecida": { src: find(D3D, "PISCINA_AQUECIDA", ".tif"), crop: D, widths: W_FULL },
  "diamond/spa": { src: find(D3D, "SPA", ".tif"), crop: D, widths: W_FULL },
  "diamond/gourmet-cobertura": { src: find(D3D, "GOURMET_COBERTURA", ".tif"), crop: D, widths: W_FULL },
  "diamond/gourmet-terreo": { src: find(D3D, "GOURMET_PRAIA", ".tif"), crop: D, widths: W_FULL },
  "diamond/academia": { src: find(D3D, "ACADEMIA", ".tif"), crop: D, widths: W_CARD },
  "diamond/cinema": { src: find(D3D, "CINEMA", ".tif"), crop: D, widths: W_CARD },
  "diamond/brinquedoteca": { src: find(D3D, "BRINQUEDOTECA", ".tif"), crop: D, widths: W_CARD },
  "diamond/playground": { src: find(D3D, "PLAYGROUND", ".tif"), crop: D, widths: W_CARD },
  "diamond/jogos": { src: find(D3D, "JOGOS_ADULTO", ".tif"), crop: D, widths: W_CARD },
  "diamond/obra-1": { src: find(DOBRA, "WhatsApp Image 2025-10-13 at 11.01.30"), widths: W_CARD },
  "diamond/obra-2": { src: find(DOBRA, "WhatsApp Image 2025-10-13 at 11.01.31 (2)"), widths: W_CARD },
  "diamond/obra-3": { src: find(DOBRA, "WhatsApp Image 2025-10-13 at 11.01.31."), widths: W_CARD },
  "diamond/planta-78": { src: find(DPLAN, "_APTO F 04"), widths: [800, 1400], plan: true },
  "diamond/planta-80-45": { src: find(DPLAN, "_APTO F 09"), widths: [800, 1400], plan: true },
  "diamond/planta-80-63": { src: find(DPLAN, "_APTO F 14"), widths: [800, 1400], plan: true },
  "diamond/planta-100": { src: find(DPLAN, "_APTO F 02"), widths: [800, 1400], plan: true },
  "diamond/planta-114": { src: find(DPLAN, "_APTO F 17"), widths: [800, 1400], plan: true },
  "diamond/planta-120": { src: find(DPLAN, "_APTO F 01"), widths: [800, 1400], plan: true },
  "diamond/planta-135": { src: find(DPLAN, "_APTO F 03"), widths: [800, 1400], plan: true },
  "diamond/planta-cob-134": { src: find(DPLAN, "_COB 517"), widths: [800, 1400], plan: true },
  "diamond/planta-cob-140": { src: find(DPLAN, "_COB 509"), widths: [800, 1400], plan: true },
  "diamond/planta-cob-158": { src: find(DPLAN, "_COB 505"), widths: [800, 1400], plan: true },
  "diamond/planta-cob-159": { src: find(DPLAN, "_COB 514"), widths: [800, 1400], plan: true },
  "diamond/planta-cob-163": { src: find(DPLAN, "_COB 501"), widths: [800, 1400], plan: true },
  "diamond/planta-cob-190": { src: find(DPLAN, "_COB 503"), widths: [800, 1400], plan: true },

  // ---------- Ambar ----------
  "ambar/fachada": { src: path.join(RAW, XAMB, "p01_9.png"), crop: { t: 0.555, b: 0.02, l: 0.035 }, widths: W_FULL },
  "ambar/varanda": { src: path.join(RAW, XAMB, "p02_36.png"), widths: W_FULL },
  "ambar/living": { src: path.join(RAW, XAMB, "p02_38.png"), widths: W_FULL },
  "ambar/piscina": { src: path.join(RAW, XAMB, "p04_91.png"), widths: W_FULL },
  "ambar/jogos": { src: path.join(RAW, XAMB, "p05_121.png"), widths: W_CARD },
  "ambar/planta-67": { src: path.join(RAW, XAMB, "p03_57.png"), widths: [800, 1300], plan: true },
  "ambar/planta-68": { src: path.join(RAW, XAMB, "p03_61.png"), widths: [800, 1300], plan: true },
  "ambar/planta-73": { src: path.join(RAW, XAMB, "p03_65.png"), widths: [800, 1300], plan: true },
  "ambar/planta-74": { src: path.join(RAW, XAMB, "p04_97.png"), widths: [800, 1300], plan: true },
  "ambar/planta-79": { src: path.join(RAW, XAMB, "p04_87.png"), widths: [800, 1200], plan: true },
  "ambar/implantacao-terreo": { src: path.join(RAW, XAMB, "p05_115.png"), widths: [800, 1600], plan: true },
  "ambar/implantacao-cobertura": { src: path.join(RAW, XAMB, "p05_117.png"), widths: [800, 1600], plan: true },

  // ---------- Rembrandt ----------
  "rembrandt/fachada": { src: find(RBOOK, "book_rembrandt_p003_03"), crop: { l: 0.1, r: 0.085, t: 0.02 }, widths: [640, 1000] },
  "rembrandt/fachada-ceu": { src: find(R3D, "WhatsApp Image 2025-01-29 at 08.29.20"), crop: { b: 0.1 }, widths: [500, 1000], upscale: 2 },
  "rembrandt/foto-fachada": { src: find(RREAIS, "WhatsApp Image 2025-01-29 at 08.31.11"), crop: { b: 0.28 }, widths: W_CARD },
  "rembrandt/foto-varanda": { src: find(RREAIS, "WhatsApp Image 2025-01-29 at 08.31.17 (1)"), widths: W_CARD },
  "rembrandt/foto-living": { src: find(RREAIS, "WhatsApp Image 2025-01-29 at 08.31.15."), widths: W_CARD },
  "rembrandt/foto-detalhe": { src: find(RREAIS, "WhatsApp Image 2025-01-29 at 08.31.12"), widths: W_CARD },
  "rembrandt/piscina": { src: find(R3D, "WhatsApp Image 2025-01-29 at 08.25.42"), widths: [640, 1140] },
  "rembrandt/living": { src: find(R3D, "WhatsApp Image 2025-01-29 at 08.26.20"), widths: [640, 1050] },
  "rembrandt/festas": { src: find(R3D, "WhatsApp Image 2025-01-29 at 08.26.32"), widths: [640, 1140] },
  "rembrandt/playground": { src: find(R3D, "WhatsApp Image 2025-01-29 at 08.26.43"), widths: [640, 1140] },
  "rembrandt/planta-70": { src: find(R3D, "WhatsApp Image 2025-01-29 at 08.27.26"), widths: [800, 1140], plan: true },
  "rembrandt/planta-74": { src: find(R3D, "WhatsApp Image 2025-01-29 at 08.28.06"), widths: [800, 1140], plan: true },
  "rembrandt/planta-81": { src: find(R3D, "WhatsApp Image 2025-01-29 at 08.27.46"), widths: [800, 1140], plan: true },

  // ---------- Obras entregues: vitrine ----------
  "obras/agata": fs.existsSync(IA("agata")) ? { src: IA("agata"), crop: { t: 0.09 }, widths: [640, 1080, 1600] } : { src: find(BOOK("Ágata"), "book_agata_pagina-04"), crop: { l: 0.47, t: 0.475, b: 0.045 }, widths: [640, 990], upscale: 1.5 },
  "obras/agata-piscina": { src: path.join(RAW, XPORT, "p015_2.png"), crop: PF, widths: W_SMALL, upscale: 2 },
  // Quadro do video de drone das obras entregues (extraido com ffmpeg do video do hero).
  "obras/drone-torres": { src: path.join(RAW, "extraidos", "video", "drone-torres.jpg"), widths: [640, 1080, 1600] },
  "obras/drone-ubatuba-1": { src: path.join(RAW, "extraidos", "video", "drone-ubatuba-1.jpg"), widths: [640, 1080, 1600] },
  "obras/drone-ubatuba-2": { src: path.join(RAW, "extraidos", "video", "drone-ubatuba-2.jpg"), widths: [640, 1080, 1600] },
  // Fotos atuais das obras de Ubatuba, enviadas em 08/12/2026. A do Diamond e vertical: corta parte do ceu.
  "diamond/obra-atual": { src: path.join(RAW, "extraidos", "obra", "diamond-obra-2026.png"), crop: { t: 0.27 }, widths: [640, 1080, 1500] },
  "ambar/obra-atual": { src: path.join(RAW, "extraidos", "obra", "ambar-obra-2026.png"), widths: [640, 1080, 1600] },
  "obras/drone-torres-2": { src: path.join(RAW, "extraidos", "video", "drone-torres-2.jpg"), widths: [640, 1080, 1600] },
  "obras/drone-torres-3": { src: path.join(RAW, "extraidos", "video", "drone-torres-3.jpg"), widths: [640, 1080, 1600] },
  "obras/drone-torres-4": { src: path.join(RAW, "extraidos", "video", "drone-torres-4.jpg"), widths: [640, 1080, 1600] },
  "obras/renaissance": fs.existsSync(IA("renaissance")) ? { src: IA("renaissance"), widths: [640, 1080, 1800] } : { src: find(BOOK("Renaissance"), "book_renaissance_pagina-09"), crop: { b: 0.035 }, widths: [640, 1080, 1800] },
  "obras/renaissance-torre": { src: path.join(RAW, XPORT, "p005_2.png"), crop: PF, widths: W_SMALL, upscale: 2 },
  "obras/rubi": { src: find(BOOK("Rubi"), "book_rubi_pagina-1"), widths: [640, 1280] },
  "obras/tarsila": { src: find(BOOK("Tarsila"), "book_tarsila_pagina-04"), crop: { l: 0.56, b: 0.03, r: 0.03 }, widths: [480, 740], upscale: 1.5 },
  "obras/van-gogh": fs.existsSync(IA("van-gogh")) ? { src: IA("van-gogh"), crop: PF, widths: [480, 900, 1400] } : { src: path.join(RAW, XPORT, "p004_1.png"), crop: PF, widths: W_SMALL, upscale: 2 },
  "obras/pablo-picasso": fs.existsSync(IA("pablo-picasso")) ? { src: IA("pablo-picasso"), crop: PF, widths: [480, 900, 1400] } : { src: path.join(RAW, XPORT, "p007_2.png"), crop: PF, widths: W_SMALL, upscale: 2 },
  "obras/des-arts": fs.existsSync(IA("des-arts")) ? { src: IA("des-arts"), crop: PF, widths: [480, 900, 1400] } : { src: path.join(RAW, XPORT, "p009_2.png"), crop: PF, widths: W_SMALL, upscale: 2 },
  "obras/renaissance-living": { src: path.join(RAW, XPORT, "p005_1.png"), crop: PF, widths: W_SMALL, upscale: 1.6 },
  "obras/renaissance-varanda": { src: path.join(RAW, XPORT, "p005_3.png"), crop: PF, widths: W_SMALL, upscale: 1.6 },
  "obras/renaissance-parque": { src: path.join(RAW, XPORT, "p006_1.png"), crop: { t: 0.02, l: 0.01, r: 0.01, b: 0.02 }, widths: W_SMALL, upscale: 1.6 },
  "obras/agata-spa": { src: path.join(RAW, XPORT, "p015_1.png"), crop: { t: 0.1, l: 0.03, r: 0.02, b: 0.02 }, widths: W_SMALL, upscale: 2 },
  "obras/agata-living": { src: path.join(RAW, XPORT, "p015_4.png"), crop: { t: 0.1, l: 0.03, r: 0.02, b: 0.02 }, widths: W_SMALL, upscale: 2 },
  "obras/agata-churrasqueira": { src: path.join(RAW, XPORT, "p015_5.png"), crop: { t: 0.1, l: 0.03, r: 0.02, b: 0.02 }, widths: W_SMALL, upscale: 2 },
  "obras/parati": fs.existsSync(IA("parati")) ? { src: IA("parati"), widths: [480, 900, 1400] } : { src: find(BOOK("Portfólio"), "portfolio_coli_2023_p010"), crop: { l: 0.557, r: 0.242, t: 0.153, b: 0.69 }, widths: [320, 560], upscale: 1.7 },
  "obras/angra": fs.existsSync(IA("angra")) ? { src: IA("angra"), widths: [480, 900, 1400] } : { src: find(BOOK("Portfólio"), "portfolio_coli_2023_p010"), crop: { l: 0.557, r: 0.25, t: 0.572, b: 0.284 }, widths: [320, 560], upscale: 1.7 },
  "obras/costa-esmeralda": fs.existsSync(IA("costa-esmeralda")) ? { src: IA("costa-esmeralda"), crop: PF, widths: [480, 900, 1400] } : { src: path.join(RAW, XPORT, "p018_2.png"), crop: PF, widths: W_SMALL, upscale: 2 },

  // ---------- Cidades (Wikimedia Commons, CC BY-SA 4.0, com credito; ver assets-brutos/banco/LEIA-ME.txt) ----------
  "cidades/ubatuba": { src: path.join(RAW, "banco", "praia-grande-commons.jpg"), widths: [640, 1080, 1400], upscale: 1.3 },
  "cidades/taubate": { src: path.join(RAW, "banco", "cti-taubate-commons.jpg"), widths: [640, 1080, 1200], upscale: 1.6 },

  // ---------- Obras entregues: acervo (miniaturas) ----------
  ...Object.fromEntries(
    Object.entries({
      "portinari": "p007_1", "barao-da-mantiqueira": "p008_2", "di-cavalcanti": "p008_3",
      "palmeiras-imperiais": "p009_1", "safira": "p016_3", "jequitiba-ebano-marfim": "p016_2",
      "cedro-cerejeira": "p017_1", "jeriva-jacaranda": "p017_2", "pau-brasil-jatoba": "p018_1",
      "manaca": "p018_3", "indianopolis": "p019_2", "di-monaco": "p019_1", "imola": "p019_4",
      "turmalina": "p019_3", "portal-das-bandeiras": "p020_2", "estoril": "p020_1", "aurora": "p020_5",
      "adelaide": "p020_4", "interlagos": "p021_1", "monte-carlo": "p021_2", "san-marino": "p021_3",
      "regina": "p021_4",
    }).map(([k, f]) => [
      `obras/${k}`,
      // Se existir a versao ampliada por IA (assets-brutos/extraidos/portfolio-ia), usa ela, em tamanhos maiores.
      fs.existsSync(IA(k))
        ? { src: IA(k), crop: { t: 0.03, l: 0.02, r: 0.02, b: 0.02 }, widths: [480, 900, 1400] }
        : { src: path.join(RAW, XPORT, `${f}.png`), crop: { t: 0.03, l: 0.02, r: 0.02, b: 0.02 }, widths: [320, 560], upscale: 1.7 },
    ]),
  ),
};

function ensureDir(p) {
  fs.mkdirSync(path.dirname(p), { recursive: true });
}

async function encode(pipeline, file, format, plan) {
  // Baixa a qualidade ate caber no teto de peso.
  const steps = format === "avif" ? [58, 50, 42, 36] : plan ? [84, 76, 68, 60] : [78, 70, 62, 54];
  let buf;
  for (const q of steps) {
    buf = format === "avif" ? await pipeline.clone().avif({ quality: q, effort: 5 }).toBuffer() : await pipeline.clone().webp({ quality: q, effort: 5 }).toBuffer();
    if (buf.length <= MAX_BYTES) break;
  }
  fs.writeFileSync(file, buf);
  return buf.length;
}

const manifest = fs.existsSync(MANIFEST) && !FORCE ? JSON.parse(fs.readFileSync(MANIFEST, "utf8")) : {};
let made = 0;
let biggest = 0;

for (const [key, job] of Object.entries(jobs)) {
  const base = path.join(OUT, key);
  if (!FORCE && manifest[key] && manifest[key].widths.every((w) => fs.existsSync(`${base}-${w}.webp`))) continue;
  if (!fs.existsSync(job.src)) {
    console.warn(`FALTA: ${key} (${job.src})`);
    continue;
  }
  const meta = await sharp(job.src, { limitInputPixels: false, unlimited: true }).metadata();
  const c = { t: 0, r: 0, b: 0, l: 0, ...(job.crop ?? {}) };
  const left = Math.round(meta.width * c.l);
  const top = Math.round(meta.height * c.t);
  const cw = Math.round(meta.width * (1 - c.l - c.r));
  const ch = Math.round(meta.height * (1 - c.t - c.b));
  // Recorta uma vez para a memoria (os TIF tem dezenas de MB).
  const cropped = await sharp(job.src, { limitInputPixels: false, unlimited: true })
    .extract({ left, top, width: cw, height: ch })
    .flatten({ background: "#ffffff" })
    .toColourspace("srgb")
    .png({ compressionLevel: 1 })
    .toBuffer();
  const maxW = Math.round(cw * (job.upscale ?? 1));
  const widths = [...new Set(job.widths.map((w) => Math.min(w, maxW)))].sort((a, b) => a - b);
  ensureDir(base);
  for (const w of widths) {
    let p = sharp(cropped).resize({ width: w, kernel: "lanczos3", withoutEnlargement: false });
    if (w > cw) p = p.sharpen({ sigma: 0.6 });
    for (const fmt of ["avif", "webp"]) {
      const size = await encode(p, `${base}-${w}.${fmt}`, fmt, job.plan);
      biggest = Math.max(biggest, size);
      if (size > MAX_BYTES) console.warn(`ACIMA DO TETO: ${key}-${w}.${fmt} ${(size / 1024) | 0} KB`);
    }
  }
  manifest[key] = { width: cw, height: ch, widths };
  ensureDir(MANIFEST);
  fs.writeFileSync(MANIFEST, JSON.stringify(manifest, null, 2) + "\n");
  made++;
  console.log(`ok ${key} ${cw}x${ch} -> ${widths.join(", ")}`);
}

// Tira do manifesto o que nao existe mais na lista.
for (const k of Object.keys(manifest)) if (!jobs[k]) delete manifest[k];
ensureDir(MANIFEST);
fs.writeFileSync(MANIFEST, JSON.stringify(manifest, null, 2) + "\n");
console.log(`\n${made} imagens geradas, ${Object.keys(manifest).length} no manifesto. Maior arquivo: ${(biggest / 1024) | 0} KB`);
