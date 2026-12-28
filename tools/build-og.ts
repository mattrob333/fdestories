// Builds public/og-default.png (1200x630). Run with `bun run og` and commit the result.
// The image is not built on Vercel.
import { readFileSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { Resvg } from '@resvg/resvg-js';
import satori from 'satori';

const require = createRequire(import.meta.url);
// Version 5 of this package still ships .woff. Satori cannot read .woff2.
const font = (weight: 400 | 700) =>
  readFileSync(require.resolve(`@fontsource/schibsted-grotesk/files/schibsted-grotesk-latin-${weight}-normal.woff`));

const WIDTH = 1200;
const HEIGHT = 630;
const el = (type: string, style: Record<string, unknown>, children?: unknown) => ({
  type,
  props: { style, children },
});

const PAD = 72;
// The padding is a margin on an inner box with an explicit size, so the three rows
// are spaced inside the canvas and the last one cannot fall below it.
const tree = el(
  'div',
  { width: WIDTH, height: HEIGHT, display: 'flex', backgroundColor: '#0a0a0a', color: '#fafafa', fontFamily: 'Schibsted Grotesk' },
  el(
  'div',
  {
    width: WIDTH - PAD * 2, height: HEIGHT - PAD * 2, margin: PAD,
    display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
  },
  [
    el('div', { fontSize: 34, fontWeight: 700, letterSpacing: -0.5 }, 'FDE Stories'),
    el(
      'div',
      { fontSize: 76, fontWeight: 700, lineHeight: 1.05, letterSpacing: -2, maxWidth: 980, color: '#fafafa' },
      'What broke in enterprise AI deployments, and how teams responded',
    ),
    el('div', { display: 'flex', flexDirection: 'column' }, [
      el('div', { height: 1, width: '100%', backgroundColor: '#262626' }),
      el(
        'div',
        { display: 'flex', justifyContent: 'space-between', marginTop: 28, fontSize: 28, fontWeight: 400, color: '#a3a3a3' },
        [el('div', {}, 'Free and open source'), el('div', {}, 'fdestories.com')],
      ),
    ]),
  ],
  ),
);

const svg = await satori(tree as Parameters<typeof satori>[0], {
  width: WIDTH,
  height: HEIGHT,
  fonts: [
    { name: 'Schibsted Grotesk', data: font(400), weight: 400, style: 'normal' },
    { name: 'Schibsted Grotesk', data: font(700), weight: 700, style: 'normal' },
  ],
});
const png = new Resvg(svg, { fitTo: { mode: 'width', value: WIDTH } }).render().asPng();
const out = new URL('../public/og-default.png', import.meta.url);
writeFileSync(out, png);

const width = png.readUInt32BE(16);
const height = png.readUInt32BE(20);
console.log(`public/og-default.png: ${width}x${height}, ${(png.length / 1024).toFixed(1)} KB`);
if (width !== WIDTH || height !== HEIGHT) throw new Error('The share image has the wrong size.');
if (png.length > 200 * 1024) throw new Error('The share image is over 200 KB.');
