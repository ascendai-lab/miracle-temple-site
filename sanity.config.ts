import { defineConfig } from 'sanity';
import { structureTool } from 'sanity/structure';
import { schemaTypes, singletonTypes } from './sanity/schemas';
import { structure } from './sanity/structure';

export default defineConfig({
    title: 'Miracle Temple',
    projectId: import.meta.env.PUBLIC_SANITY_PROJECT_ID || 's9lxrned',
    dataset: import.meta.env.PUBLIC_SANITY_DATASET || 'production',
    plugins: [structureTool({ structure })],
    schema: {
        types: schemaTypes,
        // Singletons can't be created from the "new document" menu.
        templates: (templates) => templates.filter(({ schemaType }) => !singletonTypes.has(schemaType)),
    },
    document: {
        actions: (input, context) =>
            singletonTypes.has(context.schemaType)
                ? input.filter(({ action }) => action && ['publish', 'discardChanges', 'restore'].includes(action))
                : input,
    },
});
