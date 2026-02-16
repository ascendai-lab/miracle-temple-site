import tailwindcss from "@tailwindcss/vite";
// @ts-check
import { defineConfig } from 'astro/config';
import cloudflare from '@astrojs/cloudflare';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';
import sanity from '@sanity/astro';
import { loadEnv } from 'vite';

import icon from 'astro-icon';

const { SANITY_PROJECT_ID, SANITY_DATASET, SITE_URL } = loadEnv(process.env.NODE_ENV, process.cwd(), "");

// https://astro.build/config
export default defineConfig({
    adapter: cloudflare(),
    site: SITE_URL || 'https://example.com',
    integrations: [sitemap(), react(), sanity({
        projectId: SANITY_PROJECT_ID,
        dataset: SANITY_DATASET,
        studioBasePath: '/studio',
		}), icon()],
    vite: {
        plugins: [tailwindcss()],
    },
});