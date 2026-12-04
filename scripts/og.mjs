// Generates Open Graph images for every exported page.
// Runs after `next build`: reads og:title from out/**/*.html and writes out/og/<page>.png,
// matching the og:image URL set in src/components/PageLayout.tsx.

import { readFile, writeFile, readdir, mkdir } from 'node:fs/promises';
import { join, dirname, relative } from 'node:path';
import { createRequire } from 'node:module';
import satori from 'satori';
import { Resvg } from '@resvg/resvg-js';

const require = createRequire(import.meta.url);
const OUT_DIR = process.argv[2] ?? 'out';
const WIDTH = 1200;
const HEIGHT = 630;
const MARGIN = 80;
const TEXT = 'rgba(0, 0, 0, 0.87)';
// Site link colour and its underline (see src/styles/globals.css)
const LINK = '#3379b6';
const LINK_UNDERLINE = 'rgba(51, 121, 182, 0.3)';

const font = async (pkg, file) => readFile(require.resolve(`@fontsource/${pkg}/files/${file}`));

// Fontsource ships each unicode subset as a separate file; satori needs a distinct name per file
const SUBSETS = ['latin', 'cyrillic'];
// Arimo: a free Arial-metric sans, close to the site's Helvetica Neue / Arial headings
const fonts = [400, 700].flatMap((weight) =>
  SUBSETS.map((subset) => ({ name: `Arimo ${subset}`, pkg: 'arimo', subset, weight }))
);
const family = (name) => SUBSETS.map((subset) => `${name} ${subset}`).join(', ');

const loadedFonts = await Promise.all(
  fonts.map(async ({ name, pkg, subset, weight }) => ({
    name,
    weight,
    style: 'normal',
    data: await font(pkg, `${pkg}-${subset}-${weight}-normal.woff`),
  }))
);

const avatar = `data:image/png;base64,${(await readFile('public/favicon.png')).toString('base64')}`;

/** Minimal hyperscript helper for satori's element objects */
const h = (type, style, ...children) => ({ type, props: { style, children: children.flat() } });

/** Bigger type for short titles, smaller for long ones */

const root = (style, ...children) =>
  h(
    'div',
    {
      // satori sizes boxes without padding (content-box), so subtract the margins explicitly
      width: WIDTH - MARGIN * 2,
      height: HEIGHT - MARGIN * 2,
      boxSizing: 'content-box',
      display: 'flex',
      flexDirection: 'column',
      padding: MARGIN,
      background: '#fff',
      color: TEXT,
      fontFamily: family('Arimo'),
      ...style,
    },
    ...children
  );

/** Photo with a hairline ring so its light-grey background doesn't bleed into the white canvas */
const photo = (size, style = {}) => ({
  type: 'img',
  props: {
    src: avatar,
    width: size,
    height: size,
    style: { borderRadius: '50%', border: '1px solid rgba(0, 0, 0, 0.08)', ...style },
  },
});

/** Domain styled like a link on the site: link colour and a thin underline */
const domain = (fontSize) =>
  h(
    'div',
    { display: 'flex', fontSize, color: LINK, borderBottom: `${Math.round(fontSize / 14)}px solid ${LINK_UNDERLINE}`, paddingBottom: 2 },
    'danakt.com'
  );

const heading = (title, size, style = {}) =>
  h('div', { display: 'flex', fontWeight: 700, fontSize: size, lineHeight: 1.1, letterSpacing: -size * 0.02, ...style }, title);

// One centered block: stays readable when messengers crop the image to a square from the centre
const template = (title) => {
  const size = title.length <= 24 ? 80 : title.length <= 48 ? 64 : 52;

  return root(
    { alignItems: 'center', justifyContent: 'center', textAlign: 'center' },
    photo(168),
    heading(title, size, { maxWidth: 940, marginTop: 40, justifyContent: 'center' }),
    h('div', { display: 'flex', marginTop: 28 }, domain(36))
  );
};

/** Glue short Russian words, dashes and numbers to their neighbours so they don't hang at line ends */
const typograph = (s) =>
  s
    .replace(/(?<=^|[\s(])([а-яё]{1,2}) /gi, '$1\u00a0')
    .replace(/ ([—&])/g, '\u00a0$1')
    .replace(/ (?=\d)/g, '\u00a0');

const decode = (s) =>
  s
    .replace(/&quot;/g, '"')
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&');

async function* htmlFiles(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) {
      if (entry.name !== '_next' && entry.name !== 'og') yield* htmlFiles(path);
    } else if (entry.name.endsWith('.html')) {
      yield path;
    }
  }
}

let count = 0;

for await (const file of htmlFiles(OUT_DIR)) {
  const html = await readFile(file, 'utf8');
  const match = html.match(/<meta property="og:title" content="([^"]*)"/);

  if (!match) continue;

  const svg = await satori(template(typograph(decode(match[1]))), { width: WIDTH, height: HEIGHT, fonts: loadedFonts });
  const png = new Resvg(svg, { fitTo: { mode: 'width', value: WIDTH } }).render().asPng();

  // misc/index.html → og/misc.png, the root index.html → og/index.png
  const page = relative(OUT_DIR, file).replace(/\.html$/, '').replace(/\/index$/, '');
  const target = join(OUT_DIR, 'og', `${page}.png`);
  await mkdir(dirname(target), { recursive: true });
  await writeFile(target, png);
  console.log(`og: ${target}`);
  count++;
}

if (count === 0) {
  throw new Error('og: no pages with og:title found');
}
