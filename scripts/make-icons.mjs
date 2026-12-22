// Rasterises app/icon.svg into the formats a browser or a phone still asks for:
// app/favicon.ico (16, 32 and 48 px PNGs in one ICO) and app/apple-icon.png
// (180 px, square, because iOS rounds the corners itself).
// Run after editing the SVG: node scripts/make-icons.mjs
import { readFile, writeFile } from "node:fs/promises";
import sharp from "sharp";

const svg = await readFile(new URL("../app/icon.svg", import.meta.url));

const sizes = [16, 32, 48];
const pngs = await Promise.all(
  sizes.map((size) => sharp(svg, { density: 384 }).resize(size, size).png().toBuffer())
);

// ICO: a 6-byte header, one 16-byte entry per image, then the PNGs.
const header = Buffer.alloc(6);
header.writeUInt16LE(0, 0);
header.writeUInt16LE(1, 2);
header.writeUInt16LE(sizes.length, 4);
let offset = 6 + 16 * sizes.length;
const entries = sizes.map((size, i) => {
  const entry = Buffer.alloc(16);
  entry.writeUInt8(size === 256 ? 0 : size, 0);
  entry.writeUInt8(size === 256 ? 0 : size, 1);
  entry.writeUInt8(0, 2);
  entry.writeUInt8(0, 3);
  entry.writeUInt16LE(1, 4);
  entry.writeUInt16LE(32, 6);
  entry.writeUInt32LE(pngs[i].length, 8);
  entry.writeUInt32LE(offset, 12);
  offset += pngs[i].length;
  return entry;
});
await writeFile(new URL("../app/favicon.ico", import.meta.url), Buffer.concat([header, ...entries, ...pngs]));

const square = Buffer.from(svg.toString().replace('rx="12"', 'rx="0"'));
await writeFile(
  new URL("../app/apple-icon.png", import.meta.url),
  await sharp(square, { density: 768 }).resize(180, 180).png().toBuffer()
);
console.log("favicon.ico (16, 32, 48) and apple-icon.png (180) written");
