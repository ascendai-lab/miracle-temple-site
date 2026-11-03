import { defineField, defineType } from 'sanity';

export default defineType({
    name: 'event',
    title: 'Event',
    type: 'document',
    fields: [
        defineField({ name: 'title', title: 'Title', type: 'string', validation: (r) => r.required() }),
        defineField({ name: 'slug', title: 'Slug', type: 'slug', options: { source: 'title' }, validation: (r) => r.required(), description: 'The page address: /event/<slug>/' }),
        defineField({ name: 'start', title: 'Starts', type: 'datetime', validation: (r) => r.required() }),
        defineField({ name: 'end', title: 'Ends', type: 'datetime' }),
        defineField({ name: 'allDay', title: 'All day', type: 'boolean', initialValue: false }),
        defineField({ name: 'categories', title: 'Categories', type: 'array', of: [{ type: 'reference', to: [{ type: 'eventCategory' }] }] }),
        defineField({ name: 'image', title: 'Flyer / image', type: 'image', options: { hotspot: true }, fields: [defineField({ name: 'alt', type: 'string', title: 'Alt text' })] }),
        defineField({ name: 'description', title: 'Description', type: 'richText' }),
        defineField({ name: 'location', title: 'Location', type: 'string', description: 'Leave empty if at the church' }),
        defineField({ name: 'address', title: 'Address', type: 'string', description: 'Leave empty if at the church' }),
        defineField({ name: 'registrationUrl', title: 'Registration / tickets link', type: 'url' }),
        defineField({ name: 'featured', title: 'Feature on homepage', type: 'boolean', initialValue: false }),
    ],
    orderings: [
        { title: 'Start date (soonest)', name: 'startAsc', by: [{ field: 'start', direction: 'asc' }] },
        { title: 'Start date (latest)', name: 'startDesc', by: [{ field: 'start', direction: 'desc' }] },
    ],
    preview: {
        select: { title: 'title', start: 'start', media: 'image' },
        prepare: ({ title, start, media }) => ({
            title,
            media,
            subtitle: start ? new Date(start).toLocaleString('en-US', { dateStyle: 'medium', timeStyle: 'short', timeZone: 'America/New_York' }) : '',
        }),
    },
});
