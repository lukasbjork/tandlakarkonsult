/**
 * Genererar og-bild (1200×630) och favicon-varianter (PNG + ICO) från SVG.
 * Körs med: node scripts/generate-og.mjs
 * Resultatet committas — skriptet behöver bara köras om när design/namn ändras.
 */
import sharp from 'sharp';
import { mkdir, readFile, writeFile } from 'node:fs/promises';

const PETROL = '#0f3d46';
const EMALJ = '#faf7f2';
const KOPPAR = '#b87941';
const PORSLIN = '#efe9de';

const ogSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="${PETROL}"/>

  <!-- Emaljbågar -->
  <g fill="none" stroke-linecap="round">
    <path d="M-60 700C240 460 520 400 720 450s540 90 840-140" stroke="${EMALJ}" stroke-opacity="0.07" stroke-width="2"/>
    <path d="M-60 760C260 500 540 440 740 490s520 80 800-120" stroke="${EMALJ}" stroke-opacity="0.1" stroke-width="2"/>
    <path d="M-60 820C280 540 560 480 760 530s500 70 760-100" stroke="${EMALJ}" stroke-opacity="0.13" stroke-width="2"/>
    <path d="M180 690c220-130 380-160 520-120" stroke="${KOPPAR}" stroke-opacity="0.6" stroke-width="2.5"/>
  </g>

  <!-- Bågmärke -->
  <g transform="translate(92,110)">
    <path d="M0 64a32 32 0 0 1 64 0" stroke="${EMALJ}" stroke-width="6" stroke-linecap="round" fill="none"/>
    <path d="M14.5 64a17.5 17.5 0 0 1 35 0" stroke="${EMALJ}" stroke-opacity="0.55" stroke-width="5.5" stroke-linecap="round" fill="none"/>
    <circle cx="32" cy="61" r="7" fill="${KOPPAR}"/>
  </g>

  <text x="94" y="150" font-family="Georgia, 'Times New Roman', serif" font-size="30" letter-spacing="7" fill="${KOPPAR}" transform="translate(110,0)">LEGITIMERAD TANDLÄKARE</text>

  <text x="92" y="330" font-family="Georgia, 'Times New Roman', serif" font-size="96" font-weight="600" fill="${EMALJ}">Tandläkar Konsult</text>

  <text x="94" y="410" font-family="Georgia, 'Times New Roman', serif" font-size="34" fill="${PORSLIN}" opacity="0.9">Erfaren tandläkare som förstärker din klinik</text>

  <text x="94" y="486" font-family="Georgia, 'Times New Roman', serif" font-size="26" letter-spacing="1" fill="${PORSLIN}" opacity="0.65">Bemanning · Klinikutveckling · Handledning · Utbildning</text>
</svg>`;

/** Kapslar in en 32×32-PNG i en giltig .ico-fil */
function pngToIco(png) {
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(1, 4);
  const entry = Buffer.alloc(16);
  entry.writeUInt8(32, 0);
  entry.writeUInt8(32, 1);
  entry.writeUInt16LE(1, 4);
  entry.writeUInt16LE(32, 6);
  entry.writeUInt32LE(png.length, 8);
  entry.writeUInt32LE(22, 12);
  return Buffer.concat([header, entry, png]);
}

await mkdir('public/og', { recursive: true });

await sharp(Buffer.from(ogSvg), { density: 96 }).png().toFile('public/og/og-default.png');
console.log('✓ public/og/og-default.png (1200×630)');

const faviconSvg = await readFile('public/favicon.svg');
const png32 = await sharp(faviconSvg).resize(32, 32).png().toBuffer();
await writeFile('public/favicon-32.png', png32);
console.log('✓ public/favicon-32.png');

await sharp(faviconSvg).resize(180, 180).png().toFile('public/apple-touch-icon.png');
console.log('✓ public/apple-touch-icon.png');

await writeFile('public/favicon.ico', pngToIco(png32));
console.log('✓ public/favicon.ico');
