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
    site: SITE_URL || 'https://example.com',
    integrations: [sitemap(), react(), sanity({
        projectId: PUBLIC_SANITY_PROJECT_ID,
        dataset: PUBLIC_SANITY_DATASET || 'production',
        studioBasePath: '/studio',
        useCdn: true,
        apiVersion: '2025-01-01',
    }), icon()],
    vite: {
        plugins: [tailwindcss()],
    },
});
