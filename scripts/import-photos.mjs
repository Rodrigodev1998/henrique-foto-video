// Importa e otimiza as fotos enviadas pelo fotógrafo.
// Uso: node scripts/import-photos.mjs
// Lê as pastas em Downloads, grava JPGs leves em public/portfolio/<slug>/ e gera src/data/photos.json.
import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import sharp from "sharp";

const SRC = "C:/Users/Eng.Rodrigo/Downloads";
const folders = {
  familia: "FAMILIA",
  criancas: "CRIANÇAS",
  gestante: "GESTANTE",
  formatura: "FORMATURA",
};

rmSync("public/portfolio", { recursive: true, force: true });
const out = {};

for (const [slug, folder] of Object.entries(folders)) {
  const dir = `${SRC}/${folder}`;
  const files = readdirSync(dir)
    .filter((f) => /\.(jpe?g|png)$/i.test(f))
    .sort((a, b) => a.localeCompare(b, "pt", { numeric: true }));
  mkdirSync(`public/portfolio/${slug}`, { recursive: true });
  out[slug] = [];
  let n = 0;
  for (const f of files) {
    n++;
    const name = `${String(n).padStart(2, "0")}.jpg`;
    const info = await sharp(`${dir}/${f}`)
      .rotate() // respeita a orientação do EXIF
      .resize({ width: 2000, height: 2000, fit: "inside", withoutEnlargement: true })
      .jpeg({ quality: 80, mozjpeg: true })
      .toFile(`public/portfolio/${slug}/${name}`);
    out[slug].push({ src: `/portfolio/${slug}/${name}`, width: info.width, height: info.height });
  }
  console.log(slug, out[slug].length, "fotos");
}

writeFileSync("src/data/photos.json", JSON.stringify(out, null, 2));
