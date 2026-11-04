import { defineField, defineType } from 'sanity';

export default defineType({
    name: 'givingFund',
    title: 'Giving Fund',
    type: 'document',
    fields: [
        defineField({ name: 'name', title: 'Name', type: 'string', validation: (r) => r.required(), description: 'e.g. Tithes, Offering, Building Fund' }),
        defineField({ name: 'slug', title: 'Slug', type: 'slug', options: { source: 'name' }, validation: (r) => r.required(), description: 'Used in links like /give/tithes/' }),
        defineField({ name: 'buttonLabel', title: 'Button label', type: 'string', description: 'e.g. Pay my tithes' }),
        defineField({ name: 'pagePath', title: 'Page address', type: 'string', description: 'e.g. /pay-my-tithes/. Leave empty to use /give/<slug>/' }),
        defineField({ name: 'pageTitle', title: 'Page heading', type: 'string', description: 'e.g. Pay my Tithes' }),
        defineField({ name: 'heroImage', title: 'Header background image', type: 'image', options: { hotspot: true } }),
        defineField({ name: 'cardImage', title: 'Photo in the giving card', type: 'image', options: { hotspot: true } }),
        defineField({ name: 'scripture', title: 'Scripture', type: 'scripture' }),
        defineField({ name: 'description', title: 'Short description', type: 'text', rows: 2 }),
        defineField({
            name: 'externalUrl',
            title: 'External giving link (optional)',
            type: 'url',
            description: 'Only if this fund should open PayPal, Givelify, etc. instead of the built-in card checkout. Leave empty to use Stripe on the site.',
        }),
        defineField({ name: 'active', title: 'Active', type: 'boolean', initialValue: true }),
        defineField({ name: 'order', title: 'Order', type: 'number' }),
    ],
    orderings: [{ title: 'Order', name: 'order', by: [{ field: 'order', direction: 'asc' }] }],
    preview: { select: { title: 'name', active: 'active' }, prepare: ({ title, active }) => ({ title, subtitle: active === false ? 'Hidden' : 'Active' }) },
});
