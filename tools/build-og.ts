// Builds public/og-default.png (1200x630). Run with `bun run og` and commit the result.
// The image is not built on Vercel.
import { readFileSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { Resvg } from '@resvg/resvg-js';
import satori from 'satori';

const require = createRequire(import.meta.url);
// Version 5 of these packages ships .woff. Satori cannot read .woff2.
const monoFont = (weight: 400 | 700) =>
  readFileSync(require.resolve(`@fontsource/jetbrains-mono/files/jetbrains-mono-latin-${weight}-normal.woff`));
const interFont = (weight: 400) =>
  readFileSync(require.resolve(`@fontsource/inter/files/inter-latin-${weight}-normal.woff`));

const WIDTH = 1200;
const HEIGHT = 630;
const el = (type: string, style: Record<string, unknown>, children?: unknown) => ({
  type,
  props: { style, children },
});

const PAD = 72;
const brandMarkSvg = {
  type: 'svg',
  props: {
    width: 60,
    height: 60,
    viewBox: '0 0 32 32',
    fill: 'none',
    children: [
      { type: 'rect', props: { width: 32, height: 32, rx: 7, fill: '#ff5a1f' } },
      { type: 'path', props: { d: 'M8.2 9.2L16.8 16L8.2 22.8L6.3 20.5L12.1 16L6.3 11.5L8.2 9.2Z', fill: '#0a0a0a' } },
      { type: 'rect', props: { x: 17.2, y: 19.8, width: 8.2, height: 3.1, fill: '#0a0a0a' } },
    ],
  },
};

const tree = el(
  'div',
  {
    width: WIDTH,
    height: HEIGHT,
    display: 'flex',
    backgroundColor: '#0a0a0a',
    color: '#f4f2ee',
    fontFamily: 'JetBrains Mono',
  },
  el(
    'div',
    {
      width: WIDTH - PAD * 2,
      height: HEIGHT - PAD * 2,
      margin: PAD,
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between',
    },
    [
      el(
        'div',
        { display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%' },
        [
          el(
            'div',
            { display: 'flex', alignItems: 'center', gap: 20 },
            [
              brandMarkSvg,
              el(
                'div',
                { display: 'flex', alignItems: 'baseline', fontSize: 42, letterSpacing: -1 },
                [
                  el('span', { fontWeight: 700, color: '#f4f2ee' }, 'fde'),
                  el('span', { fontWeight: 700, color: '#ff5a1f' }, '/'),
                  el('span', { fontWeight: 400, color: '#f4f2ee' }, 'stories'),
                ],
              ),
            ],
          ),
          el('div', { fontSize: 20, fontWeight: 400, letterSpacing: 3, color: '#a3a39d' }, 'FIELD LOG'),
        ],
      ),
      el(
        'div',
        { fontSize: 56, fontWeight: 700, lineHeight: 1.18, letterSpacing: -1.5, maxWidth: 1020, color: '#f4f2ee' },
        'What broke in enterprise AI deployments, and how teams responded.',
      ),
      el('div', { display: 'flex', flexDirection: 'column' }, [
        el('div', { height: 1, width: '100%', backgroundColor: '#2e2e2b' }),
        el(
          'div',
          { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 28, fontSize: 24 },
          [
            el('div', { fontFamily: 'Inter', fontWeight: 400, color: '#a3a39d' }, 'Free and open source · Source-linked · Evidence-graded'),
            el('div', { fontFamily: 'JetBrains Mono', fontWeight: 700, color: '#ff5a1f' }, 'fdestories.com'),
          ],
        ),
      ]),
    ],
  ),
);

const svg = await satori(tree as Parameters<typeof satori>[0], {
  width: WIDTH,
  height: HEIGHT,
  fonts: [
    { name: 'JetBrains Mono', data: monoFont(400), weight: 400, style: 'normal' },
    { name: 'JetBrains Mono', data: monoFont(700), weight: 700, style: 'normal' },
    { name: 'Inter', data: interFont(400), weight: 400, style: 'normal' },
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
