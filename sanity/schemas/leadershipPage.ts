import { defineField, defineType } from 'sanity';

export default defineType({
    name: 'leadershipPage',
    title: 'Leadership Page',
    type: 'document',
    fields: [
        defineField({ name: 'heading', title: 'Heading', type: 'string', initialValue: 'Meet Miracle Temple Leadership' }),
        defineField({ name: 'subheading', title: 'Subheading', type: 'string', initialValue: 'Leaders of Miracle Temple Church of God in Christ' }),
        defineField({ name: 'scripture', title: 'Scripture', type: 'scripture' }),
        defineField({ name: 'closingScripture', title: 'Closing scripture', type: 'scripture' }),
        defineField({ name: 'seo', title: 'SEO', type: 'seo' }),
    ],
    preview: { prepare: () => ({ title: 'Leadership Page' }) },
});
