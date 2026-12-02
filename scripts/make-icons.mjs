// Regenerates the favicon set in /public from a simple gold cross on navy.
// Run with: node scripts/make-icons.mjs
import sharp from "sharp";
import { writeFileSync } from "node:fs";

const NAVY = "#071e44";
const GOLD = "#e5bf6f";

const cross = (s = 1, ox = 0, oy = 0) => `
  <rect x="${ox + 28 * s}" y="${oy + 10 * s}" width="${8 * s}" height="${44 * s}" fill="${GOLD}"/>
  <rect x="${ox + 16 * s}" y="${oy + 22 * s}" width="${32 * s}" height="${8 * s}" fill="${GOLD}"/>`;

const svg = (inner, rounded) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64"${rounded ? ' rx="12"' : ""} fill="${NAVY}"/>${inner}</svg>`;

const rounded = svg(cross(), true);
const square = svg(cross(), false);
// Maskable: keep the artwork inside the central 60% safe zone.
const maskable = svg(cross(0.7, 9.6, 9.6), false);

writeFileSync("public/favicon.svg", rounded);
const png = (s, size) => sharp(Buffer.from(s)).resize(size, size).png().toBuffer();
writeFileSync("public/apple-touch-icon.png", await png(square, 180));
writeFileSync("public/icon-192.png", await png(rounded, 192));
writeFileSync("public/icon-512.png", await png(rounded, 512));
writeFileSync("public/icon-maskable-512.png", await png(maskable, 512));

// favicon.ico: PNG-compressed 16/32/48 entries.
const sizes = [16, 32, 48];
const imgs = await Promise.all(sizes.map((n) => png(rounded, n)));
const head = Buffer.alloc(6 + 16 * sizes.length);
head.writeUInt16LE(1, 2);
head.writeUInt16LE(sizes.length, 4);
let offset = head.length;
sizes.forEach((n, i) => {
  const o = 6 + i * 16;
  head[o] = n; head[o + 1] = n;
  head.writeUInt16LE(1, o + 4);
  head.writeUInt16LE(32, o + 6);
  head.writeUInt32LE(imgs[i].length, o + 8);
  head.writeUInt32LE(offset, o + 12);
  offset += imgs[i].length;
});
writeFileSync("public/favicon.ico", Buffer.concat([head, ...imgs]));

// Fallback share image (cross on navy). The build replaces it with the real logo when it can reach Sanity.
const og = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630"><rect width="1200" height="630" fill="${NAVY}"/><g transform="translate(450 105) scale(5)">${cross()}</g></svg>`;
writeFileSync("public/og-image.png", await sharp(Buffer.from(og)).png().toBuffer());
