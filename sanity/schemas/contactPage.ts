import { defineField, defineType } from 'sanity';

export default defineType({
    name: 'contactPage',
    title: 'Contact Page',
    type: 'document',
    fields: [
        defineField({ name: 'heading', title: 'Heading', type: 'string', initialValue: 'We Want To Hear From You' }),
        defineField({ name: 'subheading', title: 'Subheading', type: 'string', initialValue: 'Showing You The Way' }),
        defineField({ name: 'mapEmbedUrl', title: 'Google Maps embed URL (optional)', type: 'url' }),
        defineField({ name: 'closingHeading', title: 'Closing heading', type: 'string', initialValue: 'Come Out and Join Us' }),
        defineField({ name: 'closingScripture', title: 'Closing scripture', type: 'scripture' }),
        defineField({ name: 'seo', title: 'SEO', type: 'seo' }),
    ],
    preview: { prepare: () => ({ title: 'Contact Page' }) },
});
