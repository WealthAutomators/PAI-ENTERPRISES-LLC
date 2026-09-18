/**
 * Retry failed homepage/category slots with known-good Unsplash IDs.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const PUBLIC = path.join(ROOT, "public");

const TARGETS = [
  { file: "lifestyle/entertain.jpg", id: "photo-1414235077428-338989a2e8c0", width: 1400 },
  { file: "lifestyle/personal.jpg", id: "photo-1552321554-5fefe8c9ef88", width: 1400 },
  { file: "banners/outdoor.jpg", id: "photo-1416879595882-3373a0480b5b", width: 1800 },
  { file: "banners/secondary.jpg", id: "photo-1600585154363-67eb9e2e2099", width: 1800 },
  { file: "banners/featured.jpg", id: "photo-1618220179428-22790b461013", width: 1600 },
  { file: "categories/home.jpg", id: "photo-1586023492125-27b2c045efd7", width: 1200 },
  { file: "categories/outdoor-living.jpg", id: "photo-1600047509358-9dc75520df82", width: 1200 },
  { file: "categories/personal.jpg", id: "photo-1600566752229-250ed79470f8", width: 1200 },
];

function url(id, width) {
  return `https://images.unsplash.com/${id}?fm=jpg&q=85&w=${width}&auto=format&fit=crop`;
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
