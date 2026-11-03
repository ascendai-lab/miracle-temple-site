import { defineField, defineType } from 'sanity';

export default defineType({
    name: 'legalPage',
    title: 'Legal Page',
    type: 'document',
    fields: [
        defineField({ name: 'title', title: 'Title', type: 'string', validation: (r) => r.required() }),
        defineField({ name: 'slug', title: 'Slug', type: 'slug', options: { source: 'title' }, validation: (r) => r.required(), description: 'privacy-policy or terms' }),
        defineField({ name: 'body', title: 'Body', type: 'richText' }),
    ],
});
