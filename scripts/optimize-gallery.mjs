// Batch-compress public/gallery JPEGs (keep original filenames, in-place).
// Usage: npm run optimize:images
import fs from 'fs';
import path from 'path';
import sharp from 'sharp';

const dir = path.join(process.cwd(), 'public', 'gallery');
const files = fs.readdirSync(dir).filter((f) => f.toLowerCase().endsWith('.jpg'));

const MAX_EDGE = 1600; // longest edge in px
const QUALITY = 80;

let beforeBytes = 0;
let afterBytes = 0;

for (const file of files) {
  const src = path.join(dir, file);
  const stat = fs.statSync(src);
  beforeBytes += stat.size;

  const meta = await sharp(src).metadata();
  const longest = Math.max(meta.width || 0, meta.height || 0);
  const needsResize = longest > MAX_EDGE;

  let pipeline = sharp(src).rotate(); // honor EXIF orientation
  if (needsResize) {
    pipeline = pipeline.resize({
      width: meta.orientation && meta.orientation >= 5 ? undefined : MAX_EDGE,
      height: meta.orientation && meta.orientation >= 5 ? MAX_EDGE : undefined,
      fit: 'inside',
      withoutEnlargement: true,
    });
  }

  const outBuf = await pipeline
    .jpeg({ quality: QUALITY, mozjpeg: true, progressive: true })
    .toBuffer();

  const tmp = path.join(dir, `.${file}.opt.tmp`);
  fs.writeFileSync(tmp, outBuf);
  fs.rmSync(src, { force: true });
  fs.renameSync(tmp, src);

  const afterStat = fs.statSync(src);
  afterBytes += afterStat.size;
  console.log(
    `${file}  ${(stat.size / 1024).toFixed(0)}KB -> ${(afterStat.size / 1024).toFixed(0)}KB  ${needsResize ? `resized to <=${MAX_EDGE}px` : 'no resize'}`
  );
}

console.log(
  `\nTotal: ${(beforeBytes / 1048576).toFixed(2)}MB -> ${(afterBytes / 1048576).toFixed(2)}MB  (-${((1 - afterBytes / beforeBytes) * 100).toFixed(1)}%)`
);
