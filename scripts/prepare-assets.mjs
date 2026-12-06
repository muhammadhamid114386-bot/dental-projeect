import sharp from 'sharp';
import fs from 'node:fs/promises';
const names = [
  'hero-tooth',
  'clinic-about',
  'clinic-featured',
  'teeth-cleaning',
  'cavity-treatment',
  'dental-implants',
  'orthodontics',
];
const report = [];
for (const name of names) {
  const path = `source-assets/${name}.png`;
  const meta = await sharp(path).metadata();
  const width = name === 'hero-tooth' ? 1000 : name.startsWith('clinic') ? 1440 : 360;
  let pipeline = sharp(path);
  if (!name.startsWith('clinic') && name !== 'hero-tooth')
    pipeline = pipeline.trim({ background: '#00000000', threshold: 5 });
  await pipeline
    .resize({ width, withoutEnlargement: true })
    .webp({ quality: 88, alphaQuality: 100 })
    .toFile(`public/assets/lumora/${name}.webp`);
  report.push({
    name,
    width: meta.width,
    height: meta.height,
    alpha: meta.hasAlpha,
    originalBytes: (await fs.stat(path)).size,
    webpBytes: (await fs.stat(`public/assets/lumora/${name}.webp`)).size,
  });
}
await fs.writeFile('docs/asset-audit.json', JSON.stringify(report, null, 2));
console.log(report);
