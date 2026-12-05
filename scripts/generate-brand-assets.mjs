import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = new URL("../", import.meta.url);
const brandImagePath = fileURLToPath(new URL("src/assets/brand.jpg", root));
for (const [filename, size] of [
  ["favicon.png", 32],
  ["brand-icon.png", 192],
  ["apple-touch-icon.png", 180],
]) {
  await sharp(brandImagePath)
    .resize(size, size)
    .png()
    .toFile(fileURLToPath(new URL(`public/${filename}`, root)));
}

const portrait = await sharp(fileURLToPath(new URL("1630520899860.jpeg", root)))
  .resize(350, 470, { fit: "cover", position: "centre" })
  .toBuffer();
const background = Buffer.from(
  `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
    <rect width="1200" height="630" fill="#f6f5f0"/>
    <rect x="780" y="0" width="420" height="630" fill="#172d45"/>
    <path d="M64 125h74" stroke="#345c88" stroke-width="5"/>
    <text x="64" y="250" font-family="Georgia,serif" font-size="92" fill="#172d45">polski</text>
    <text x="64" y="345" font-family="Georgia,serif" font-size="76" fill="#172d45">z Andrzejem</text>
    <text x="68" y="430" font-family="sans-serif" font-size="30" fill="#506174">Indywidualne lekcje online</text>
    <text x="68" y="535" font-family="sans-serif" font-size="24" fill="#345c88">polskizandrzejem.com</text>
  </svg>`,
);
await sharp(background)
  .composite([{ input: portrait, left: 815, top: 80 }])
  .jpeg({ quality: 88, mozjpeg: true })
  .toFile(fileURLToPath(new URL("public/social-card.jpg", root)));

console.log("Generated matching browser icons and 1200x630 social preview.");
