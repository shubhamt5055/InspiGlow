import { defineMiddleware } from 'astro:middleware';

/**
 * Directory-index routes on inspiglow.com that resolve with a trailing slash
 * (matching Apache DirectorySlash behavior and public/sitemap.xml).
 */
const TRAILING_SLASH_PATHS = new Set([
  '/admin',
  '/services',
  '/services/body-services',
  '/services/gents',
  '/services/gents/beard-grooming',
  '/services/gents/hair-cut-finish',
  '/services/gents/hair-texture',
  '/services/gents/hair-treatments',
  '/services/gents/skin-care',
  '/services/groom-packages',
  '/services/hair-services',
  '/services/home-services',
  '/services/ladies',
  '/services/ladies/facials-rituals',
  '/services/ladies/hair-styling',
  '/services/ladies/hair-texture',
  '/services/ladies/hair-treatments',
  '/services/ladies/hand-feet',
  '/services/ladies/make-up',
  '/services/ladies/nail-care',
  '/services/mehandi-service-packages',
  '/services/nail-services',
  '/services/pre-wedding-shoot',
  '/services/skin-care-services',
]);

const SKIP_PREFIXES = ['/_astro/', '/assets/', '/blog-images/', '/uploads/', '/api/', '/ajax/', '/admin/ajax/'];

export const onRequest = defineMiddleware((context, next) => {
  const { method } = context.request;
  if (method !== 'GET' && method !== 'HEAD') {
    return next();
  }

  const url = context.url;
  const pathname = url.pathname;

  if (pathname === '/' || SKIP_PREFIXES.some((prefix) => pathname.startsWith(prefix))) {
    return next();
  }

  const normalized = pathname.replace(/\/+$/, '') || '/';
  const lastSegment = normalized.split('/').pop() || '';
  if (lastSegment.includes('.')) {
    return next();
  }

  const shouldHaveTrailingSlash = TRAILING_SLASH_PATHS.has(normalized);
  const targetPath = shouldHaveTrailingSlash ? `${normalized}/` : normalized;

  if (pathname !== targetPath) {
    const redirectUrl = new URL(`${targetPath}${url.search}`, url);
    return Response.redirect(redirectUrl.toString(), 301);
  }

  return next();
});
