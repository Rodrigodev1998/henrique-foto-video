import sharp from "sharp";
const D = "C:/Users/Eng.Rodrigo/Downloads";
const H = `${D}/03_Assinatura_Horizontal_Completa_Sem_Fundo`;
const V = `${D}/01_Logo_Vertical_Sem_Fundo`;
await sharp(`${H}/Assinatura_Completa_Simbolo_Amarelo_Texto_Branco.png`).trim().resize({ width: 900 }).png({ compressionLevel: 9 }).toFile("public/brand/logo-horizontal.png");
await sharp(`${V}/Logo_Vertical_Simbolo_Amarelo_Texto_Branco.png`).trim().resize({ width: 900 }).png({ compressionLevel: 9 }).toFile("public/brand/logo-vertical.png");
// símbolo: recorte da parte de cima da logo vertical (acima do texto)
await sharp(`${V}/Logo_Vertical_Simbolo_Amarelo_Texto_Branco.png`).extract({ left: 700, top: 0, width: 2200, height: 2170 }).trim().resize({ width: 700 }).png({ compressionLevel: 9 }).toFile("public/brand/simbolo.png");
for (const f of ["logo-horizontal", "logo-vertical", "simbolo"]) console.log(f, (await sharp(`public/brand/${f}.png`).metadata()).width, (await sharp(`public/brand/${f}.png`).metadata()).height);
