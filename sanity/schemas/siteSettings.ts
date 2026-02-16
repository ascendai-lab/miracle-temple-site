import { defineField, defineType } from 'sanity';

export default defineType({
    name: 'siteSettings',
    title: 'Site Settings',
    type: 'document',
    fields: [
        defineField({
            name: 'businessName',
            title: 'Business Name',
            type: 'string',
        }),
        defineField({
            name: 'tagline',
            title: 'Tagline',
            type: 'string',
        }),
        defineField({
            name: 'description',
            title: 'Site Description',
            type: 'text',
        }),
        defineField({
            name: 'logo',
            title: 'Logo',
            type: 'image',
            options: {
                hotspot: true,
            },
            fields: [
                defineField({
                    name: 'alt',
                    type: 'string',
                    title: 'Alternative Text',
                }),
            ],
        }),
        defineField({
            name: 'favicon',
            title: 'Favicon',
            type: 'image',
        }),
        defineField({
            name: 'ogImage',
            title: 'Open Graph Image',
            type: 'image',
            description: 'Default image for social sharing',
        }),
        defineField({
            name: 'primaryColor',
            title: 'Primary Color',
            type: 'string',
            description: 'Hex code (e.g., #1B3A5C)',
        }),
        defineField({
            name: 'accentColor',
            title: 'Accent Color',
            type: 'string',
            description: 'Hex code (e.g., #F59E0B)',
        }),
        defineField({
            name: 'phone',
            title: 'Phone Number',
            type: 'string',
        }),
        defineField({
            name: 'email',
            title: 'Email Address',
            type: 'string',
        }),
        defineField({
            name: 'address',
            title: 'Address',
            type: 'object',
            fields: [
                defineField({ name: 'street', type: 'string', title: 'Street' }),
                defineField({ name: 'city', type: 'string', title: 'City' }),
                defineField({ name: 'state', type: 'string', title: 'State' }),
                defineField({ name: 'zip', type: 'string', title: 'Zip Code' }),
            ],
        }),
        defineField({
            name: 'hours',
            title: 'Business Hours',
            type: 'text',
        }),
        defineField({
            name: 'socialLinks',
            title: 'Social Links',
            type: 'array',
            of: [
                {
                    type: 'object',
                    fields: [
                        defineField({ name: 'platform', type: 'string', title: 'Platform' }),
                        defineField({ name: 'url', type: 'url', title: 'URL' }),
                    ],
                },
            ],
        }),
        defineField({
            name: 'bookingUrl',
            title: 'Booking URL',
            type: 'url',
        }),
        defineField({
            name: 'bookingEmbedCode',
            title: 'Booking Embed Code',
            type: 'text',
        }),
        defineField({
            name: 'ga4Id',
            title: 'GA4 ID',
            type: 'string',
        }),
        defineField({
            name: 'gtmId',
            title: 'GTM ID',
            type: 'string',
        }),
        defineField({
            name: 'footerText',
            title: 'Footer Text',
            type: 'text',
        }),
        defineField({
            name: 'privacyPolicyContent',
            title: 'Privacy Policy Content',
            type: 'array',
            of: [{ type: 'block' }],
        }),
        defineField({
            name: 'termsContent',
            title: 'Terms & Conditions Content',
            type: 'array',
            of: [{ type: 'block' }],
        }),
    ],
});
