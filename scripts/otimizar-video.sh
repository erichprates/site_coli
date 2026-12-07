#!/bin/zsh
# Gera o video de fundo do hero a partir do trecho de drone do mar (sem texto) do video
# "COLI EMPREENDIMENTOS.mp4". O original e vertical e tem logo antigo e letreiros; aqui
# so entra a faixa de baixo do quadro, limpa, em camera lenta e com emenda suave para o loop.
# Saidas em public/media/video: hero.mp4 / hero.webm (paisagem), hero-m.mp4 (retrato) e capas.
set -e
cd "$(dirname "$0")/.."
SRC=$(find assets-brutos/site-coli -name "COLI EMPREENDIMENTOS.mp4" | head -1)
OUT=public/media/video
TMP=$(mktemp -d)
SS=3.25; DUR=4.2; SLOW=2.6; FADE=1.2
TOTAL=$(( DUR * SLOW ))
OFF=$(( TOTAL - 2 * FADE ))

make() { # nome crop escala
  ffmpeg -v error -y -ss $SS -t $DUR -i "$SRC" -an -vf "crop=${2},setpts=${SLOW}*PTS,minterpolate=fps=30:mi_mode=mci:mc_mode=aobmc:vsbmc=1,scale=${3}:flags=lanczos,eq=saturation=0.92:contrast=1.03" -c:v libx264 -crf 12 -pix_fmt yuv420p "$TMP/$1-slow.mp4"
  # Emenda: o fim do clipe se dissolve no comeco, para o loop nao dar salto.
  ffmpeg -v error -y -i "$TMP/$1-slow.mp4" -filter_complex "[0:v]split[a][b];[a]trim=start=${FADE},setpts=PTS-STARTPTS[main];[b]trim=end=${FADE},setpts=PTS-STARTPTS[head];[main][head]xfade=transition=fade:duration=${FADE}:offset=${OFF}[v]" -map "[v]" -c:v libx264 -crf 12 -pix_fmt yuv420p "$TMP/$1-loop.mp4"
}

make land "1080:608:0:1282" "1600:900"
make port "450:800:315:1092" "720:1280"

ffmpeg -v error -y -i "$TMP/land-loop.mp4" -an -c:v libx264 -preset slow -crf 27 -maxrate 2600k -bufsize 5200k -pix_fmt yuv420p -movflags +faststart "$OUT/hero.mp4"
ffmpeg -v error -y -i "$TMP/land-loop.mp4" -an -c:v libvpx-vp9 -b:v 0 -crf 38 -row-mt 1 -deadline good -cpu-used 2 "$OUT/hero.webm"
ffmpeg -v error -y -i "$TMP/port-loop.mp4" -an -c:v libx264 -preset slow -crf 28 -maxrate 1800k -bufsize 3600k -pix_fmt yuv420p -movflags +faststart "$OUT/hero-m.mp4"
ffmpeg -v error -y -i "$TMP/land-loop.mp4" -frames:v 1 "$TMP/poster.png"
ffmpeg -v error -y -i "$TMP/port-loop.mp4" -frames:v 1 "$TMP/poster-m.png"
node -e '
const sharp=require("sharp");const [t,o]=process.argv.slice(1);
(async()=>{for(const [n,w] of [["poster",1600],["poster-m",720]]){
  await sharp(`${t}/${n}.png`).resize({width:w}).webp({quality:68}).toFile(`${o}/hero-${n}.webp`);
  await sharp(`${t}/${n}.png`).resize({width:w}).avif({quality:48}).toFile(`${o}/hero-${n}.avif`);
  await sharp(`${t}/${n}.png`).resize({width:w}).jpeg({quality:74,mozjpeg:true}).toFile(`${o}/hero-${n}.jpg`);
}})()' "$TMP" "$OUT"
rm -rf "$TMP"
ls -la "$OUT"
