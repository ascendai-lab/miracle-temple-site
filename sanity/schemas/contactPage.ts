import { defineField, defineType } from 'sanity';

export default defineType({
    name: 'contactPage',
    title: 'Contact Page',
    type: 'document',
    fields: [
        defineField({ name: 'heading', title: 'Heading', type: 'string', initialValue: 'We want to hear from you' }),
        defineField({ name: 'subheading', title: 'Subheading', type: 'string', initialValue: 'showing you the way' }),
        defineField({ name: 'mapEmbedUrl', title: 'Google Maps embed URL (optional)', type: 'url' }),
        defineField({ name: 'seo', title: 'SEO', type: 'seo' }),
    ],
    preview: { prepare: () => ({ title: 'Contact Page' }) },
});
