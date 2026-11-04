import { defineField, defineType } from 'sanity';

export default defineType({
    name: 'homePage',
    title: 'Home Page',
    type: 'document',
    groups: [
        { name: 'hero', title: 'Hero', default: true },
        { name: 'sections', title: 'Sections' },
        { name: 'announcement', title: 'Featured announcement' },
        { name: 'seo', title: 'SEO' },
    ],
    fields: [
        defineField({ name: 'heroEyebrow', title: 'Small line above the quote', type: 'string', group: 'hero', initialValue: 'Miracle Temple Church of God in Christ' }),
        defineField({ name: 'heroHeading', title: 'Heading', type: 'string', group: 'hero', initialValue: 'Miracle Temple Church of God in Christ' }),
        defineField({ name: 'heroScripture', title: 'Scripture', type: 'scripture', group: 'hero' }),
        defineField({ name: 'heroText', title: 'Invitation text', type: 'text', rows: 3, group: 'hero' }),
        defineField({ name: 'heroImage', title: 'Background image', type: 'image', options: { hotspot: true }, group: 'hero' }),
        defineField({ name: 'heroButton', title: 'Button', type: 'cta', group: 'hero' }),

        defineField({ name: 'welcomeEyebrow', title: 'Welcome small line', type: 'string', group: 'sections', initialValue: 'Welcome to' }),
        defineField({ name: 'welcomeHeading', title: 'Welcome heading', type: 'string', group: 'sections', initialValue: 'MIRACLE TEMPLE C.O.G.I.C' }),
        defineField({ name: 'welcomeSubheading', title: 'Welcome subheading', type: 'string', group: 'sections', initialValue: 'Affirmation of Faith' }),
        defineField({ name: 'welcomeBody', title: 'Welcome / affirmation text', type: 'richText', group: 'sections' }),
        defineField({ name: 'welcomeImage', title: 'Welcome image', type: 'image', options: { hotspot: true }, group: 'sections' }),

        defineField({ name: 'pastorHeading', title: 'Pastor message heading', type: 'string', group: 'sections', initialValue: 'Message From The Pastor' }),
        defineField({ name: 'pastorImage', title: 'Pastor photo', type: 'image', options: { hotspot: true }, group: 'sections' }),
        defineField({ name: 'pastorMessage', title: 'Pastor message', type: 'richText', group: 'sections' }),
        defineField({ name: 'bannerScripture', title: 'Banner scripture', type: 'scripture', group: 'sections' }),
        defineField({ name: 'eventsHeading', title: 'Events box heading', type: 'string', group: 'sections', initialValue: 'Upcoming Events' }),
        defineField({ name: 'eventsText', title: 'Events box text', type: 'text', rows: 3, group: 'sections' }),
        defineField({ name: 'givingHeading', title: 'Giving heading', type: 'string', group: 'sections', initialValue: 'Donate' }),
        defineField({ name: 'givingScripture', title: 'Giving scripture', type: 'scripture', group: 'sections' }),
        defineField({ name: 'foodBankHeading', title: 'Food bank heading', type: 'string', group: 'sections', initialValue: 'Food Bank Ministry' }),
        defineField({ name: 'foodBankText', title: 'Food bank text', type: 'text', rows: 3, group: 'sections' }),

        defineField({
            name: 'announcement',
            title: 'Featured announcement',
            description: 'Use for a revival, conference or special service. It hides itself automatically after the "Show until" date.',
            type: 'object',
            group: 'announcement',
            fields: [
                defineField({ name: 'title', type: 'string', title: 'Title' }),
                defineField({ name: 'subtitle', type: 'string', title: 'Subtitle / theme' }),
                defineField({ name: 'when', type: 'string', title: 'Date & time (as shown)' }),
                defineField({ name: 'where', type: 'string', title: 'Location (as shown)' }),
                defineField({ name: 'body', type: 'text', rows: 4, title: 'Details' }),
                defineField({ name: 'image', type: 'image', title: 'Flyer', options: { hotspot: true }, fields: [defineField({ name: 'alt', type: 'string', title: 'Alt text' })] }),
                defineField({ name: 'button', type: 'cta', title: 'Button' }),
                defineField({ name: 'showUntil', type: 'date', title: 'Show until' }),
            ],
        }),
        defineField({ name: 'seo', title: 'SEO', type: 'seo', group: 'seo' }),
    ],
    preview: { prepare: () => ({ title: 'Home Page' }) },
});
