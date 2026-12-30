// @ts-check
import { defineConfig } from 'astro/config';

// `site` is the address the site will live at. If the GitHub repo is named
// sameekshac8.github.io, the site is served from the root and needs no `base`.
export default defineConfig({
  site: 'https://sameekshac8.github.io',
  // Old addresses that were once live, so links to them don't hit an error page.
  redirects: {
    '/blog': '/verse/',
    '/blog/can-machines-think': '/verse/',
    '/projects/web-of-belief': '/projects/',
  },
});
