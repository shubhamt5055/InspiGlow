import { defineConfig } from 'astro/config';
import cloudflare from '@astrojs/cloudflare';

// https://astro.build/config
export default defineConfig({
  output: 'server',
  adapter: cloudflare(),
  site: 'https://inspiglow.com',
  trailingSlash: 'ignore',
  redirects: {
    '/massage': '/massage-services',
    '/message': '/massage-services',
    '/message/indulge-in-luxury-the-art-of-exotic-body-massage': '/massage-services/indulge-in-luxury-the-art-of-exotic-body-massage'
  }
});
