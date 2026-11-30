import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import sitemap from '@astrojs/sitemap';

// Update `site` to the live domain before deploying so canonical tags,
// sitemap.xml and JSON-LD all resolve to real absolute URLs.
export default defineConfig({
  site: 'https://www.tmgplumbing.ie',
  // One address per page, without a trailing slash (matches the internal links
  // and the old Squarespace URLs). vercel.json redirects /page/ -> /page.
  trailingSlash: 'never',
  integrations: [
    tailwind(),
    sitemap({
      // The thank-you page is noindex, so keep it out of the sitemap.
      filter: (page) => !page.includes('/thanks-for-your-enquiry'),
    }),
  ],
});
