import { defineField, defineType } from 'sanity';

export default defineType({
    name: 'leadershipPage',
    title: 'Leadership Page',
    type: 'document',
    fields: [
        defineField({ name: 'eyebrow', title: 'Small line above heading', type: 'string', initialValue: 'Meet Miracle Temple Leadership' }),
        defineField({ name: 'heading', title: 'Heading', type: 'string', initialValue: 'Leaders of Miracle Temple Church of God in Christ' }),
        defineField({ name: 'heroImage', title: 'Header background image', type: 'image', options: { hotspot: true } }),
        defineField({ name: 'scripture', title: 'Scripture', type: 'scripture' }),
        defineField({ name: 'closingHeading', title: 'Closing heading', type: 'string', initialValue: 'Join Us' }),
        defineField({ name: 'closingScripture', title: 'Closing scripture', type: 'scripture' }),
        defineField({ name: 'seo', title: 'SEO', type: 'seo' }),
    ],
    preview: { prepare: () => ({ title: 'Leadership Page' }) },
});
