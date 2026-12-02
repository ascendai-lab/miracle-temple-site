import tailwindcss from "@tailwindcss/vite";
// @ts-check
import { defineConfig } from 'astro/config';
import netlify from '@astrojs/netlify';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';
import sanity from '@sanity/astro';
import { loadEnv } from 'vite';

import icon from 'astro-icon';

const {
    PUBLIC_SANITY_PROJECT_ID,
    PUBLIC_SANITY_DATASET,
    SITE_URL,
} = loadEnv(process.env.NODE_ENV ?? 'production', process.cwd(), "");

// https://astro.build/config
export default defineConfig({
    adapter: netlify(),
    // SITE_URL is optional: Netlify sets URL to the site's main address automatically.
    site: SITE_URL || process.env.URL || 'https://miracletemplecogic.org',
    integrations: [sitemap({ filter: (page) => !page.includes('/give/thank-you') }), react(), sanity({
        projectId: PUBLIC_SANITY_PROJECT_ID || 's9lxrned',
        dataset: PUBLIC_SANITY_DATASET || 'production',
        studioBasePath: '/studio',
        useCdn: true,
        apiVersion: '2025-01-01',
    }), icon()],
    vite: {
        plugins: [tailwindcss()],
    },
});
