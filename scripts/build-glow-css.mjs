// Builds the two Glowence-style stylesheets into public/assets/css/.
//   glow-home.css  -> homepage (full Tailwind + template styles)
//   glow-shell.css -> header/footer on all other pages (no preflight, Bootstrap stays the base)
// Run: npm run build:css   (also runs automatically before `npm run build`)
import fs from 'node:fs';
import path from 'node:path';
import postcss from 'postcss';
import tailwindcss from 'tailwindcss';
import homeConfig from '../tailwind.config.mjs';
import shellConfig from '../tailwind.shell.config.mjs';

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1')), '..');
const read = (f) => fs.readFileSync(path.join(root, 'src/styles', f), 'utf8');

const builds = [
  {
    out: 'public/assets/css/glow-home.css',
    config: homeConfig,
    css: ['@tailwind base;', '@tailwind components;', '@tailwind utilities;', read('_template-base.css'), read('_template.css'), read('_glow-extra.css'), read('_admin.css')].join('\n'),
  },
  {
    out: 'public/assets/css/glow-shell.css',
    config: shellConfig,
    css: ['@tailwind base;', '@tailwind components;', '@tailwind utilities;', read('_template.css'), read('_glow-extra.css'), read('_shell-reset.css')].join('\n'),
  },
];

for (const b of builds) {
  const result = await postcss([tailwindcss({ ...b.config, content: b.config.content.map((c) => path.join(root, c)) })]).process(b.css, { from: undefined });
  fs.writeFileSync(path.join(root, b.out), result.css);
  console.log(`[glow-css] ${b.out}  ${(result.css.length / 1024).toFixed(1)} kB`);
}
