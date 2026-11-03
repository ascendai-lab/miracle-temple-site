import { defineArrayMember, defineType } from 'sanity';

/** Simple rich text used across pages: paragraphs, H3/H4, lists, bold/italic, links. */
export default defineType({
    name: 'richText',
    title: 'Rich text',
    type: 'array',
    of: [
        defineArrayMember({
            type: 'block',
            styles: [
                { title: 'Normal', value: 'normal' },
                { title: 'Heading', value: 'h3' },
                { title: 'Small heading', value: 'h4' },
                { title: 'Quote', value: 'blockquote' },
            ],
            marks: {
                annotations: [
                    {
                        name: 'link',
                        type: 'object',
                        title: 'Link',
                        fields: [{ name: 'href', type: 'url', title: 'URL', validation: (r) => r.uri({ allowRelative: true, scheme: ['http', 'https', 'mailto', 'tel'] }) }],
                    },
                ],
            },
        }),
    ],
});
