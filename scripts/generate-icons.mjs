import sharp from 'sharp';
import { fileURLToPath } from 'node:url';

const icon = fileURLToPath(new URL('../public/icons/icon.svg', import.meta.url));

for (const size of [32, 192, 512]) {
  const png = fileURLToPath(new URL(`../public/favicon-${size}.png`, import.meta.url));
  await sharp(icon).resize(size, size).png().toFile(png);
}
