/**
 * Download assigned Unsplash images for PAI ENTERPRISES homepage, lifestyle, and category slots.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const PUBLIC = path.join(ROOT, "public");

const TARGETS = [
  { file: "hero/hero-1.jpg", id: "photo-1600607687939-ce8a6c25118c", width: 2000 },
  { file: "lifestyle/home.jpg", id: "photo-1616486338812-3dadae4b4ace", width: 1400 },
  { file: "lifestyle/entertain.jpg", id: "photo-1617806118233-18e1de3ddd13", width: 1400 },
  { file: "lifestyle/everyday.jpg", id: "photo-1495474472287-4d71bcdd2085", width: 1400 },
  { file: "lifestyle/outdoor.jpg", id: "photo-1600585152915-d208bec867a1", width: 1400 },
  { file: "lifestyle/travel.jpg", id: "photo-1469854523086-cc02fe5d8800", width: 1400 },
  { file: "lifestyle/personal.jpg", id: "photo-1507652313519-d4e9174996ca", width: 1400 },
  { file: "lifestyle/workspace.jpg", id: "photo-1486312338219-ce68d2c6f44d", width: 1400 },
  { file: "banners/editorial.jpg", id: "photo-1600585154526-990dced4db0d", width: 1800 },
  { file: "banners/editorial-2.jpg", id: "photo-1556912173-46c336c7fd55", width: 1600 },
  { file: "banners/carolina-edit.jpg", id: "photo-1600210492486-724fe5c67fb0", width: 1800 },
  { file: "banners/entertaining.jpg", id: "photo-1600566753086-00f18fb6b3ea", width: 1800 },
  { file: "banners/outdoor.jpg", id: "photo-1600566753190-17fedebaa088", width: 1800 },
  { file: "banners/secondary.jpg", id: "photo-1600047509807-ba8f99d0cd85", width: 1800 },
  { file: "banners/about.jpg", id: "photo-1600585154340-be6161a56a0c", width: 1600 },
  { file: "banners/featured.jpg", id: "photo-1600607687644-c7171b42498b", width: 1600 },
  { file: "categories/home.jpg", id: "photo-1583847260160-a63b3f677b9a", width: 1200 },
  { file: "categories/kitchen-dining.jpg", id: "photo-1556909114-f6e7ad7d3136", width: 1200 },
  { file: "categories/outdoor-living.jpg", id: "photo-1600210492499-87d1b3558b95", width: 1200 },
  { file: "categories/travel.jpg", id: "photo-1488646953014-85cb44e25828", width: 1200 },
  { file: "categories/apparel.jpg", id: "photo-1441984904996-e0b6ba687e04", width: 1200 },
  { file: "categories/accessories.jpg", id: "photo-1523275335684-37898b6baf30", width: 1200 },
  { file: "categories/personal.jpg", id: "photo-1600857065566-98014b9e2c8b", width: 1200 },
  { file: "categories/workspace.jpg", id: "photo-1497215728101-856f4ea42174", width: 1200 },
  { file: "categories/fitness-wellness.jpg", id: "photo-1544367567-0f2fcb009e0b", width: 1200 },
  { file: "categories/technology.jpg", id: "photo-1519558260268-cde7e03a0152", width: 1200 },
  { file: "categories/gifts.jpg", id: "photo-1513885535751-8b9238bd345a", width: 1200 },
];

function url(id, width) {
  return `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=80`;
}

async function download(target) {
  const dest = path.join(PUBLIC, target.file);
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  const res = await fetch(url(target.id, target.width), {
    headers: { "User-Agent": "PAI-Enterprises-Store/1.0" },
    redirect: "follow",
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const buf = Buffer.from(await res.arrayBuffer());
  if (buf.length < 8000) throw new Error("too small");
  fs.writeFileSync(dest, buf);
  console.log(`✓ ${target.file}  ${Math.round(buf.length / 1024)}kb`);
}

async function main() {
  let ok = 0;
  let fail = 0;
  for (const target of TARGETS) {
    try {
      await download(target);
      ok++;
    } catch (err) {
      fail++;
      console.error(`✗ ${target.file}: ${err.message}`);
    }
  }
  console.log(`\nDone: ${ok} downloaded, ${fail} failed`);
  if (fail > 0) process.exit(1);
}

main();
