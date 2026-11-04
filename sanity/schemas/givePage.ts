import { defineField, defineType } from 'sanity';

export default defineType({
    name: 'givePage',
    title: 'Give Page',
    type: 'document',
    fields: [
        defineField({ name: 'heading', title: 'Heading', type: 'string', initialValue: 'Pay Tithes or Offering' }),
        defineField({ name: 'heroImage', title: 'Header background image', type: 'image', options: { hotspot: true } }),
        defineField({ name: 'scripture', title: 'Scripture', type: 'scripture' }),
        defineField({ name: 'intro', title: 'Intro', type: 'string', initialValue: 'What do you want to pay today?' }),
        defineField({ name: 'suggestedAmounts', title: 'Suggested amounts ($)', type: 'array', of: [{ type: 'number' }], initialValue: [25, 50, 100, 250] }),
        defineField({ name: 'allowMonthly', title: 'Offer monthly giving', type: 'boolean', initialValue: true }),
        defineField({ name: 'coverFeesPercent', title: 'Cover-the-fees percent', type: 'number', initialValue: 3, description: 'Set 0 to hide the "cover the fees" checkbox' }),
        defineField({ name: 'otherWays', title: 'Other ways to give', type: 'richText', description: 'e.g. in person during service, mail-in address' }),
        defineField({ name: 'thankYouHeading', title: 'Thank-you heading', type: 'string', initialValue: 'Thank you for your gift' }),
        defineField({ name: 'thankYouText', title: 'Thank-you text', type: 'richText' }),
        defineField({ name: 'manageUrl', title: 'Manage recurring gifts link', type: 'url', description: 'Stripe Customer Portal login link (Stripe dashboard → Settings → Customer portal)' }),
        defineField({ name: 'seo', title: 'SEO', type: 'seo' }),
    ],
    preview: { prepare: () => ({ title: 'Give Page' }) },
});
