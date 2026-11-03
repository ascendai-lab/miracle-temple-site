import { defineField, defineType } from 'sanity';

export default defineType({
    name: 'leader',
    title: 'Leader',
    type: 'document',
    fields: [
        defineField({ name: 'name', title: 'Name', type: 'string', validation: (r) => r.required() }),
        defineField({ name: 'title', title: 'Title', type: 'string', description: 'e.g. Senior Pastor & Founder' }),
        defineField({ name: 'photo', title: 'Photo', type: 'image', options: { hotspot: true }, fields: [defineField({ name: 'alt', type: 'string', title: 'Alt text' })] }),
        defineField({ name: 'bio', title: 'Bio', type: 'richText' }),
        defineField({ name: 'order', title: 'Order', type: 'number' }),
    ],
    orderings: [{ title: 'Order', name: 'order', by: [{ field: 'order', direction: 'asc' }] }],
    preview: { select: { title: 'name', subtitle: 'title', media: 'photo' } },
});
