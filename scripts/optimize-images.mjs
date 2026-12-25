import fs from 'fs';
import path from 'path';
import { execFileSync } from 'child_process';

const ACTIVE_SRC_IMAGES = [
  'boldfix_carpentry_enhanced_1797455523228.jpg',
  'boldfix_hero_enhanced_1797455522375.jpg',
  'boldfix_kitchen_hood_enhanced_1797455523829.jpg',
  'boldfix_shower_cabin_enhanced_1797455525144.jpg',
  'boldfix_smartlock_enhanced_1797455524167.jpg',
  'boldfix_solar_electrical_enhanced_1797455525828.jpg',
  'curtain_track_4x3.jpg',
  'fluted_wall_finished_1797489593513.jpg',
  'fluted_wall_framing_1797489589938.jpg',
  'framed_art_4x3.jpg',
  'framed_art_square.jpg',
  'mercy_corps_paint_1797489564737.jpg',
  'office_painting_team_1797489565317.jpg',
  'office_wall_putty_1797489563603.jpg',
  'tv_bracket_clean.jpg',
  'tv_mounting_finished_1797490301860.jpg',
  'wall_putty_skimming_1797490303670.jpg',
];

const ACTIVE_PUBLIC_AISTUDIO = [
  'photo_18_2026-12-17_00-04-15_d58d800a.jpg',
  'photo_2026-08-21_01-28-30_192a66f8.jpg',
  'photo_16_2026-12-17_00-04-15_bcebe58a.jpg',
  'photo_16_2026-12-17_00-05-25_16e95dcd.jpg',
  'photo_17_2026-12-17_00-04-15_0033fd1c.jpg',
  'photo_17_2026-12-17_00-05-25_1f35fa4e.jpg',
  'photo_39_2026-12-17_00-04-15_fdb18ebd.jpg',
];

const ACTIVE_CLIENTS = [
  'ayuda-en-accion.png',
  'dr-feysel-clinic.png',
  'habitat-ethiopia.jpg',
  'irc.png',
  'mercy-corps.jpg',
  'vita.jpg',
];

function getWidth(filePath) {
  const out = execFileSync('identify', ['-format', '%w', filePath]).toString().trim();
  return Number(out) || 0;
}

function getHeight(filePath) {
  const out = execFileSync('identify', ['-format', '%h', filePath]).toString().trim();
  return Number(out) || 0;
}

function convertWebp(src, dst, maxWidth, quality = 76) {
  const args = [src, '-auto-orient', '-strip'];
  if (maxWidth) {
    args.push('-resize', `${maxWidth}x>`);
  }
  args.push('-quality', String(quality), '-define', 'webp:method=6', dst);
  execFileSync('convert', args);
}

function fmtKb(bytes) {
  return `${(bytes / 1024).toFixed(1)} KB`;
}

const report = [];
let totalBefore = 0;
let totalAfterFull = 0;
let totalAfter480 = 0;

function processGroup(dir, files, widths, quality = 76) {
  for (const file of files) {
    const src = path.join(dir, file);
    if (!fs.existsSync(src)) {
      console.warn(`SKIP missing: ${src}`);
      continue;
    }
    const base = src.replace(/\.(jpg|jpeg|png)$/i, '');
    const origSize = fs.statSync(src).size;
    const origW = getWidth(src);
    const origH = getHeight(src);
    totalBefore += origSize;

    const fullWebp = `${base}.webp`;
    convertWebp(src, fullWebp, 1200, quality);
    const fullSize = fs.statSync(fullWebp).size;
    totalAfterFull += fullSize;

    let w480Size = fullSize;
    const variants = [];
    for (const w of widths) {
      if (origW > w) {
        const variantPath = `${base}-${w}w.webp`;
        convertWebp(src, variantPath, w, quality);
        const vSize = fs.statSync(variantPath).size;
        variants.push(`${w}w:${fmtKb(vSize)}`);
        if (w === 480) w480Size = vSize;
      }
    }
    totalAfter480 += w480Size;

    report.push({
      file: path.relative(process.cwd(), src),
      dim: `${origW}x${origH}`,
      before: origSize,
      after: fullSize,
      variants: variants.join(', '),
    });
  }
}

processGroup('src/assets/images', ACTIVE_SRC_IMAGES, [480, 800], 75);
processGroup('public/assets/aistudio', ACTIVE_PUBLIC_AISTUDIO, [480], 78);
processGroup('public/assets/clients', ACTIVE_CLIENTS, [], 82);

// Also optimize oversized visionfund.webp (2560x640 -> max 640w)
const vfPath = path.join('public/assets/clients', 'visionfund.webp');
if (fs.existsSync(vfPath)) {
  const vfBefore = fs.statSync(vfPath).size;
  const vfW = getWidth(vfPath);
  if (vfW > 640) {
    const tmpPath = `${vfPath}.tmp.webp`;
    convertWebp(vfPath, tmpPath, 640, 82);
    const vfAfter = fs.statSync(tmpPath).size;
    if (vfAfter < vfBefore) {
      fs.renameSync(tmpPath, vfPath);
      totalBefore += vfBefore;
      totalAfterFull += vfAfter;
      totalAfter480 += vfAfter;
      report.push({
        file: path.relative(process.cwd(), vfPath),
        dim: `${vfW}->640w`,
        before: vfBefore,
        after: vfAfter,
        variants: '',
      });
    } else {
      fs.unlinkSync(tmpPath);
    }
  }
}

console.log('\nIMAGE OPTIMIZATION SUMMARY');
console.log('--------------------------');
for (const r of report) {
  const pct = (((r.before - r.after) / r.before) * 100).toFixed(0);
  console.log(
    `${r.file} (${r.dim}): ${fmtKb(r.before)} -> ${fmtKb(r.after)} (-${pct}%)${r.variants ? ` [${r.variants}]` : ''}`,
  );
}
console.log('--------------------------');
console.log(`TOTAL BEFORE: ${fmtKb(totalBefore)} (${(totalBefore / 1024 / 1024).toFixed(2)} MB)`);
console.log(`TOTAL AFTER (full WebP): ${fmtKb(totalAfterFull)} (${(totalAfterFull / 1024 / 1024).toFixed(2)} MB)`);
console.log(`TOTAL AFTER (480w WebP): ${fmtKb(totalAfter480)} (${(totalAfter480 / 1024 / 1024).toFixed(2)} MB)`);
