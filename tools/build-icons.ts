import { writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { Resvg } from '@resvg/resvg-js';

const ROOT = process.cwd();
const PUBLIC = join(ROOT, 'public');

// Exact geometry from src/components/BrandMark.astro
const FAVICON_SVG =
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32">' +
  '<rect width="32" height="32" rx="7" fill="#ff5a1f"/>' +
  '<path fill="#0a0a0a" d="M8.2 9.2L16.8 16L8.2 22.8L6.3 20.5L12.1 16L6.3 11.5L8.2 9.2Z"/>' +
  '<rect x="17.2" y="19.8" width="8.2" height="3.1" fill="#0a0a0a"/>' +
  '</svg>';

function renderPng(size: number): Buffer {
  const resvg = new Resvg(FAVICON_SVG, {
    fitTo: { mode: 'width', value: size },
  });
  return Buffer.from(resvg.render().asPng());
}

function packIcoFromPng(png: Buffer, size: number): Buffer {
  // Standard 22-byte single-entry ICO container wrapping a PNG image.
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0); // reserved
  header.writeUInt16LE(1, 2); // type: ICO
  header.writeUInt16LE(1, 4); // count: 1 image

  const entry = Buffer.alloc(16);
  entry.writeUInt8(size >= 256 ? 0 : size, 0);
  entry.writeUInt8(size >= 256 ? 0 : size, 1);
  entry.writeUInt8(0, 2); // palette
  entry.writeUInt8(0, 3); // reserved
  entry.writeUInt16LE(1, 4); // color planes
  entry.writeUInt16LE(32, 6); // bits per pixel
  entry.writeUInt32LE(png.length, 8);
  entry.writeUInt32LE(22, 12); // image data offset

  return Buffer.concat([header, entry, png]);
}

writeFileSync(join(PUBLIC, 'favicon.svg'), FAVICON_SVG, 'utf8');

const png32 = renderPng(32);
const png48 = renderPng(48);
const png180 = renderPng(180);
const png192 = renderPng(192);

writeFileSync(join(PUBLIC, 'favicon-32x32.png'), png32);
writeFileSync(join(PUBLIC, 'favicon-48x48.png'), png48);
writeFileSync(join(PUBLIC, 'apple-touch-icon.png'), png180);
writeFileSync(join(PUBLIC, 'icon-192.png'), png192);
writeFileSync(join(PUBLIC, 'favicon.ico'), packIcoFromPng(png32, 32));

console.log('build-icons: wrote favicon.svg, favicon.ico, favicon-32x32.png, favicon-48x48.png, apple-touch-icon.png, icon-192.png');
