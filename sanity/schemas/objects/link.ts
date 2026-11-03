import { defineField, defineType } from 'sanity';

export default defineType({
    name: 'cta',
    title: 'Button',
    type: 'object',
    fields: [
        defineField({ name: 'label', title: 'Label', type: 'string' }),
        defineField({ name: 'href', title: 'Link', type: 'string', description: 'A page path like /events/ or a full URL' }),
    ],
});
