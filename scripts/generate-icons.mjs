/**
 * Logo varyantları, favicon'lar, og-image ve portre yer tutucusunu üretir.
 * Çalıştır: npm run icons
 * Metinler opentype.js ile path'e çevrilir → SVG dosyaları font kurulu olmadan da aynı görünür.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import opentype from 'opentype.js';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const pub = (...p) => path.join(root, 'public', ...p);
const fontFile = (pkg, file) => path.join(root, 'node_modules', '@fontsource', pkg, 'files', file);

const load = (f) => {
  const buf = fs.readFileSync(f);
  return opentype.parse(buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.byteLength));
};

const FONTS = {
  serif: [load(fontFile('cormorant-garamond', 'cormorant-garamond-latin-600-normal.woff')), load(fontFile('cormorant-garamond', 'cormorant-garamond-latin-ext-600-normal.woff'))],
  serifItalic: [load(fontFile('cormorant-garamond', 'cormorant-garamond-latin-600-italic.woff')), load(fontFile('cormorant-garamond', 'cormorant-garamond-latin-ext-600-italic.woff'))],
  sans: [load(fontFile('manrope', 'manrope-latin-600-normal.woff')), load(fontFile('manrope', 'manrope-latin-ext-600-normal.woff'))],
};

/** Metni path'e çevirir; Türkçe karakterler için latin-ext fontuna düşer. */
function textPath(text, fonts, size, x, y, { spacing = 0, anchor = 'start' } = {}) {
  const pick = (ch) => fonts.find((f) => f.charToGlyphIndex(ch) > 0) || fonts[0];
  const glyphs = [...text].map((ch) => {
    const font = pick(ch);
    return { ch, font, glyph: font.charToGlyph(ch) };
  });
  let width = 0;
  glyphs.forEach((g, i) => {
    const scale = size / g.font.unitsPerEm;
    let adv = (g.glyph.advanceWidth || 0) * scale + spacing;
    const next = glyphs[i + 1];
    if (next && next.font === g.font) adv += (Number(g.font.getKerningValue(g.glyph, next.glyph)) || 0) * scale;
    g.adv = adv;
    width += adv;
  });
  width -= spacing;
  let cx = anchor === 'middle' ? x - width / 2 : x;
  let d = '';
  for (const g of glyphs) {
    // opentype.toPathData bazı konumlarda NaN üretiyor → komutları kendimiz yazıyoruz
    const n = (v, o) => (v + o).toFixed(2);
    for (const c of g.glyph.getPath(0, 0, size).commands) {
      if (c.type === 'M' || c.type === 'L') d += `${c.type}${n(c.x, cx)} ${n(c.y, y)}`;
      else if (c.type === 'Q') d += `Q${n(c.x1, cx)} ${n(c.y1, y)} ${n(c.x, cx)} ${n(c.y, y)}`;
      else if (c.type === 'C') d += `C${n(c.x1, cx)} ${n(c.y1, y)} ${n(c.x2, cx)} ${n(c.y2, y)} ${n(c.x, cx)} ${n(c.y, y)}`;
      else if (c.type === 'Z') d += 'Z';
    }
    cx += g.adv;
  }
  return { d, width };
}

/* ───── Monogram (100×100): rub el hizb + iç içe "AE" ───── */
const monogramInner = (color, { letters = 2.4, star = 1.3 } = {}) => `
  <g fill="none" stroke="${color}" stroke-linecap="round" stroke-linejoin="round">
    <path d="M50 4 L96 50 L50 96 L4 50 Z" stroke-width="${star}"/>
    <path d="M17.47 17.47 H82.53 V82.53 H17.47 Z" stroke-width="${star}"/>
    <circle cx="50" cy="50" r="28.5" stroke-width="${star * 0.6}" opacity=".7"/>
    <path d="M33 66 L45 34 L57 66 M37.5 54 H52.5" stroke-width="${letters}"/>
    <path d="M53 34 V66 M53 34 H67 M53 50 H64 M53 66 H67" stroke-width="${letters}"/>
  </g>`;

const monogramSvg = (color, bg) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" role="img" aria-label="Arif Ebcim monogram">
  ${bg ? `<rect width="100" height="100" rx="22" fill="${bg}"/>` : ''}${monogramInner(color)}
</svg>
`;

const horizontalSvg = (markColor, nameColor, tagColor) => {
  const name = textPath('Arif Ebcim', FONTS.serif, 44, 88, 42);
  const tag = textPath('MANEVİ DANIŞMANLIK', FONTS.sans, 10, 89, 62, { spacing: 2.6 });
  const w = Math.ceil(88 + Math.max(name.width, tag.width) + 6);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} 76" role="img" aria-label="Arif Ebcim — Manevi Danışmanlık">
  <g transform="translate(2 2) scale(.72)">${monogramInner(markColor, { letters: 3, star: 1.6 })}</g>
  <path d="${name.d}" fill="${nameColor}"/>
  <path d="${tag.d}" fill="${tagColor}"/>
</svg>
`;
};

const C = { night: '#0E1624', night7: '#1C2A3F', gold: '#C9A24A', gold3: '#E6CC8A', gold7: '#876820', cream: '#FAF6EC', ink: '#1A1A1A', white: '#FFFFFF' };

fs.mkdirSync(pub('logo'), { recursive: true });
const files = {
  'logo/monogram-gold.svg': monogramSvg(C.gold),
  'logo/monogram-dark.svg': monogramSvg(C.night),
  'logo/monogram-white.svg': monogramSvg(C.white),
  'logo/logo-horizontal-gold-on-dark.svg': horizontalSvg(C.gold, C.cream, C.gold),
  'logo/logo-horizontal-dark-on-light.svg': horizontalSvg(C.gold7, C.ink, C.gold7),
  'logo/logo-horizontal-white.svg': horizontalSvg(C.white, C.white, C.white),
  'favicon.svg': monogramSvg(C.gold, C.night),
};
for (const [f, s] of Object.entries(files)) fs.writeFileSync(pub(f), s);

/* ───── PNG ikonlar ───── */
const iconSvg = (size, pad = 0.1) => Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 100 100">
  <rect width="100" height="100" fill="${C.night}"/>
  <g transform="translate(${pad * 100} ${pad * 100}) scale(${1 - pad * 2})">${monogramInner(C.gold, { letters: 3, star: 1.8 })}</g>
</svg>`);

await sharp(iconSvg(180)).png().toFile(pub('apple-touch-icon.png'));
await sharp(iconSvg(192)).png().toFile(pub('icon-192.png'));
await sharp(iconSvg(512)).png().toFile(pub('icon-512.png'));
await sharp(iconSvg(512, 0.2)).png().toFile(pub('icon-maskable-512.png'));

// favicon.ico (PNG gömülü ICO, 32×32 + 16×16)
const icoPngs = await Promise.all([32, 16].map((s) => sharp(iconSvg(s, 0.02)).png().toBuffer()));
const header = Buffer.alloc(6);
header.writeUInt16LE(0, 0); header.writeUInt16LE(1, 2); header.writeUInt16LE(icoPngs.length, 4);
let offset = 6 + 16 * icoPngs.length;
const entries = icoPngs.map((png, i) => {
  const s = [32, 16][i];
  const e = Buffer.alloc(16);
  e.writeUInt8(s, 0); e.writeUInt8(s, 1); e.writeUInt8(0, 2); e.writeUInt8(0, 3);
  e.writeUInt16LE(1, 4); e.writeUInt16LE(32, 6); e.writeUInt32LE(png.length, 8); e.writeUInt32LE(offset, 12);
  offset += png.length;
  return e;
});
fs.writeFileSync(pub('favicon.ico'), Buffer.concat([header, ...entries, ...icoPngs]));

/* ───── Desen (8 köşeli yıldız ızgarası) ───── */
const patternDef = (id, color, opacity, cell = 80) => `
  <pattern id="${id}" width="${cell}" height="${cell}" patternUnits="userSpaceOnUse">
    <g fill="none" stroke="${color}" stroke-width="1" opacity="${opacity}" transform="scale(${cell / 80})">
      <path d="M40 12 L68 40 L40 68 L12 40 Z"/><path d="M20.2 20.2 H59.8 V59.8 H20.2 Z"/>
      <path d="M0 0 L12 12 M80 0 L68 12 M0 80 L12 68 M80 80 L68 68"/>
      <circle cx="40" cy="40" r="8"/>
    </g>
  </pattern>`;

/* ───── OG görseli 1200×630 ───── */
{
  const W = 1200, H = 630;
  const name = textPath('Arif Ebcim', FONTS.serif, 120, W / 2, 400, { anchor: 'middle' });
  const tag = textPath('MANEVİ DANIŞMANLIK', FONTS.sans, 22, W / 2, 458, { spacing: 7, anchor: 'middle' });
  const slogan = textPath('Tıkanıklıkların manevi ve atasal köklerini buluyoruz', FONTS.serifItalic, 36, W / 2, 545, { anchor: 'middle' });
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <defs>
    ${patternDef('p', C.gold, 0.07)}
    <radialGradient id="glow" cx="50%" cy="42%" r="55%"><stop offset="0" stop-color="${C.gold}" stop-opacity=".22"/><stop offset="1" stop-color="${C.night}" stop-opacity="0"/></radialGradient>
    <linearGradient id="g" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stop-color="${C.gold}"/><stop offset=".5" stop-color="${C.gold3}"/><stop offset="1" stop-color="${C.gold}"/></linearGradient>
  </defs>
  <rect width="${W}" height="${H}" fill="${C.night}"/>
  <rect width="${W}" height="${H}" fill="url(#p)"/>
  <rect width="${W}" height="${H}" fill="url(#glow)"/>
  <rect x="28" y="28" width="${W - 56}" height="${H - 56}" rx="18" fill="none" stroke="${C.gold}" stroke-opacity=".35"/>
  <g transform="translate(${W / 2 - 75} 70) scale(1.5)">${monogramInner('url(#g)', { letters: 2.4, star: 1.2 })}</g>
  <path d="${name.d}" fill="${C.cream}"/>
  <path d="${tag.d}" fill="${C.gold}"/>
  <path d="M${W / 2 - 60} 494 H${W / 2 + 60}" stroke="${C.gold}" stroke-opacity=".6"/>
  <path d="${slogan.d}" fill="${C.cream}" fill-opacity=".85"/>
</svg>`;
  await sharp(Buffer.from(svg)).jpeg({ quality: 88, mozjpeg: true }).toFile(pub('og-image.jpg'));
}

/* ───── Portre yer tutucusu (gerçek fotoğrafla değiştirin: src/assets/arif-ebcim.jpg) ───── */
{
  const portraitPath = path.join(root, 'src', 'assets', 'arif-ebcim.jpg');
  if (!fs.existsSync(portraitPath) || process.argv.includes('--force-portrait')) {
    const W = 900, H = 1125;
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
    <defs>
      ${patternDef('p', C.gold, 0.08, 90)}
      <linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${C.night7}"/><stop offset="1" stop-color="${C.night}"/></linearGradient>
      <radialGradient id="glow" cx="50%" cy="40%" r="60%"><stop offset="0" stop-color="${C.gold}" stop-opacity=".28"/><stop offset="1" stop-color="${C.night}" stop-opacity="0"/></radialGradient>
    </defs>
    <rect width="${W}" height="${H}" fill="url(#bg)"/>
    <rect width="${W}" height="${H}" fill="url(#p)"/>
    <rect width="${W}" height="${H}" fill="url(#glow)"/>
    <g transform="translate(${W / 2 - 170} ${H / 2 - 230}) scale(3.4)">${monogramInner(C.gold, { letters: 2, star: 1 })}</g>
  </svg>`;
    await sharp(Buffer.from(svg)).jpeg({ quality: 85, mozjpeg: true }).toFile(portraitPath);
  }
}

console.log('✓ Logo, ikonlar, og-image ve portre yer tutucusu üretildi.');
