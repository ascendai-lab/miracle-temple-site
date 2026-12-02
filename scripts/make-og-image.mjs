// Builds public/og-image.png (1200x630) from the church logo stored in Sanity.
// Never fails the build: if Sanity or the logo can't be reached, the committed fallback image stays.
import sharp from "sharp";
import { writeFileSync } from "node:fs";

const project = process.env.PUBLIC_SANITY_PROJECT_ID || "s9lxrned";
const dataset = process.env.PUBLIC_SANITY_DATASET || "production";

try {
  const q = encodeURIComponent('*[_type=="siteSettings"][0].logo.asset->url');
  const res = await fetch(`https://${project}.apicdn.sanity.io/v2025-01-01/data/query/${dataset}?query=${q}`);
  const url = (await res.json()).result;
  if (!url) throw new Error("no logo in site settings");
  const logoBuf = Buffer.from(await (await fetch(url)).arrayBuffer());
  const logo = await sharp(logoBuf).resize({ width: 960 }).png().toBuffer();
  const { height } = await sharp(logo).metadata();
  const card = await sharp({
    create: { width: 1200, height: 630, channels: 4, background: "#f3eddf" },
  })
    .composite([
      { input: Buffer.from('<svg width="1200" height="18"><rect width="1200" height="18" fill="#071e44"/></svg>'), top: 0, left: 0 },
      { input: Buffer.from('<svg width="1200" height="18"><rect width="1200" height="18" fill="#e5bf6f"/></svg>'), top: 612, left: 0 },
      { input: logo, top: Math.round((630 - height) / 2), left: 120 },
    ])
    .png()
    .toBuffer();
  writeFileSync("public/og-image.png", card);
  console.log("og-image.png built from Sanity logo");
} catch (err) {
  console.warn("og-image: keeping committed fallback (" + err.message + ")");
}
