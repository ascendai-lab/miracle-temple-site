import { defineField, defineType } from 'sanity';

export default defineType({
    name: 'seo',
    title: 'SEO',
    type: 'object',
    options: { collapsible: true, collapsed: true },
    fields: [
        defineField({ name: 'title', title: 'Page title (search results)', type: 'string', validation: (r) => r.max(70) }),
        defineField({ name: 'description', title: 'Meta description', type: 'text', rows: 3, validation: (r) => r.max(170) }),
        defineField({ name: 'image', title: 'Share image', type: 'image' }),
    ],
});
