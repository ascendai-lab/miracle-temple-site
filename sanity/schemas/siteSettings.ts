import { defineArrayMember, defineField, defineType } from 'sanity';

export default defineType({
    name: 'siteSettings',
    title: 'Site Settings',
    type: 'document',
    groups: [
        { name: 'church', title: 'Church', default: true },
        { name: 'schedule', title: 'Services & Prayer Line' },
        { name: 'seo', title: 'SEO & Analytics' },
    ],
    fields: [
        defineField({ name: 'churchName', title: 'Church name', type: 'string', group: 'church', initialValue: 'Miracle Temple C.O.G.I.C' }),
        defineField({ name: 'shortName', title: 'Short name (header)', type: 'string', group: 'church', initialValue: 'Miracle Temple' }),
        defineField({ name: 'tagline', title: 'Tagline', type: 'string', group: 'church', initialValue: 'Church of God in Christ' }),
        defineField({ name: 'logo', title: 'Logo', type: 'image', group: 'church', fields: [defineField({ name: 'alt', type: 'string', title: 'Alt text' })] }),
        defineField({ name: 'phone', title: 'Phone', type: 'string', group: 'church' }),
        defineField({ name: 'email', title: 'Email', type: 'string', group: 'church' }),
        defineField({
            name: 'address',
            title: 'Address',
            type: 'object',
            group: 'church',
            fields: [
                defineField({ name: 'street', type: 'string', title: 'Street' }),
                defineField({ name: 'city', type: 'string', title: 'City' }),
                defineField({ name: 'state', type: 'string', title: 'State' }),
                defineField({ name: 'zip', type: 'string', title: 'Zip' }),
            ],
        }),
        defineField({
            name: 'socialLinks',
            title: 'Social links',
            type: 'array',
            group: 'church',
            of: [
                defineArrayMember({
                    type: 'object',
                    fields: [
                        defineField({ name: 'platform', type: 'string', title: 'Platform', options: { list: ['facebook', 'youtube', 'instagram', 'tiktok', 'x'] } }),
                        defineField({ name: 'url', type: 'url', title: 'URL' }),
                    ],
                    preview: { select: { title: 'platform', subtitle: 'url' } },
                }),
            ],
        }),
        defineField({
            name: 'serviceSchedule',
            title: 'Schedule of services',
            description: 'One list used everywhere on the site (home, About, Contact, search results).',
            type: 'array',
            group: 'schedule',
            of: [
                defineArrayMember({
                    type: 'object',
                    name: 'serviceTime',
                    fields: [
                        defineField({ name: 'label', type: 'string', title: 'Service', description: 'e.g. Sunday Morning Worship' }),
                        defineField({ name: 'day', type: 'string', title: 'Day', options: { list: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'] } }),
                        defineField({ name: 'time', type: 'string', title: 'Start time (24h, e.g. 11:00)', validation: (r) => r.regex(/^\d{1,2}:\d{2}$/) }),
                        defineField({ name: 'displayTime', type: 'string', title: 'Time as shown', description: 'e.g. 11am' }),
                    ],
                    preview: { select: { title: 'label', day: 'day', t: 'displayTime' }, prepare: ({ title, day, t }) => ({ title, subtitle: `${day ?? ''} ${t ?? ''}` }) },
                }),
            ],
        }),
        defineField({
            name: 'prayerLine',
            title: 'Prayer / conference line',
            type: 'object',
            group: 'schedule',
            fields: [
                defineField({ name: 'show', type: 'boolean', title: 'Show on homepage', initialValue: true }),
                defineField({ name: 'heading', type: 'string', title: 'Heading', initialValue: 'Conference Call' }),
                defineField({ name: 'phone', type: 'string', title: 'Conference line phone' }),
                defineField({ name: 'accessCode', type: 'string', title: 'Access code' }),
                defineField({ name: 'zoomNote', type: 'string', title: 'Zoom note', description: 'e.g. Dial-in only (no video)' }),
                defineField({ name: 'zoomDialIns', type: 'array', title: 'Zoom dial-in numbers', of: [{ type: 'string' }] }),
                defineField({ name: 'zoomId', type: 'string', title: 'Zoom login ID' }),
            ],
        }),
        defineField({ name: 'watchUrl', title: 'Watch online link (YouTube/Facebook live)', type: 'url', group: 'schedule' }),
        defineField({ name: 'footerCredit', title: 'Footer credit text', type: 'string', group: 'seo', initialValue: 'Created by Ascend AI Marketing' }),
        defineField({ name: 'footerCreditUrl', title: 'Footer credit link', type: 'url', group: 'seo' }),
        defineField({ name: 'seo', title: 'Default SEO', type: 'seo', group: 'seo' }),
        defineField({ name: 'ga4Id', title: 'GA4 measurement ID', type: 'string', group: 'seo' }),
    ],
    preview: { prepare: () => ({ title: 'Site Settings' }) },
});
