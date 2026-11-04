import { defineField, defineType } from 'sanity';

export default defineType({
    name: 'aboutPage',
    title: 'About Page (Who We Are)',
    type: 'document',
    fields: [
        defineField({ name: 'heading', title: 'Heading', type: 'string', initialValue: 'Who We Are' }),
        defineField({ name: 'heroImage', title: 'Header background image', type: 'image', options: { hotspot: true } }),
        defineField({ name: 'scripture', title: 'Opening scripture', type: 'scripture' }),
        defineField({ name: 'affirmationHeading', title: 'Affirmation heading', type: 'string', initialValue: 'Affirmation Of Faith' }),
        defineField({ name: 'affirmationImage', title: 'Photo beside the affirmation', type: 'image', options: { hotspot: true } }),
        defineField({ name: 'affirmation', title: 'Affirmation of Faith', type: 'richText' }),
        defineField({ name: 'scheduleScripture', title: 'Scripture under service schedule', type: 'scripture' }),
        defineField({ name: 'ministriesHeading', title: 'Ministries heading', type: 'string', initialValue: 'Auxiliary Ministries' }),
        defineField({ name: 'ministries', title: 'Auxiliary ministries', type: 'array', of: [{ type: 'string' }] }),
        defineField({ name: 'foodBankHeading', title: 'Food bank heading', type: 'string', initialValue: 'Miracle Temple C.O.G.I.C Food Bank' }),
        defineField({ name: 'foodBank', title: 'Food bank text', type: 'richText' }),
        defineField({ name: 'youthHeading', title: 'Youth heading', type: 'string', initialValue: 'Youth Ministries' }),
        defineField({ name: 'youth', title: 'Youth ministries', type: 'richText' }),
        defineField({ name: 'seo', title: 'SEO', type: 'seo' }),
    ],
    preview: { prepare: () => ({ title: 'About Page' }) },
});
