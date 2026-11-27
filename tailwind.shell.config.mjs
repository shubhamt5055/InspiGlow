// Inner pages build: only header + footer classes, no preflight (Bootstrap is the base there).
import { theme } from './tailwind.config.mjs';
export default {
  content: [
    './src/components/**/*.astro',
    './src/layouts/*.astro',
    './src/pages/**/*.astro',
    './src/data/**/*.ts',
    './src/scripts/glow/**/*.ts',
  ],
  theme,
  important: true,
  corePlugins: { preflight: false, container: false },
  plugins: [],
};
