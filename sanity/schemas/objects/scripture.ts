import { defineField, defineType } from 'sanity';

export default defineType({
    name: 'scripture',
    title: 'Scripture',
    type: 'object',
    fields: [
        defineField({ name: 'text', title: 'Verse text', type: 'text', rows: 3 }),
        defineField({ name: 'reference', title: 'Reference', type: 'string', description: 'e.g. Romans 15:7' }),
    ],
    preview: { select: { title: 'reference', subtitle: 'text' } },
});
