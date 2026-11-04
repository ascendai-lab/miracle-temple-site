import { defineField, defineType } from 'sanity';

export default defineType({
    name: 'eventsPage',
    title: 'Events Page',
    type: 'document',
    fields: [
        defineField({ name: 'heading', title: 'Heading', type: 'string', initialValue: 'Join Us For Worship Every Sunday' }),
        defineField({ name: 'intro', title: 'Intro', type: 'text', rows: 3 }),
        defineField({ name: 'scheduleHeading', title: 'Schedule heading', type: 'string', initialValue: 'Schedule Of Services' }),
        defineField({ name: 'outro', title: 'Text under the schedule', type: 'richText' }),
        defineField({ name: 'eventsHeading', title: 'Events list heading', type: 'string', initialValue: 'Upcoming Events' }),
        defineField({ name: 'seo', title: 'SEO', type: 'seo' }),
    ],
    preview: { prepare: () => ({ title: 'Events Page' }) },
});
