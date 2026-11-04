import type { StructureResolver } from 'sanity/structure';

const singleton = (S: any, type: string, title: string) =>
    S.listItem().title(title).id(type).child(S.document().schemaType(type).documentId(type).title(title));

export const structure: StructureResolver = (S) =>
    S.list()
        .title('Miracle Temple')
        .items([
            S.documentTypeListItem('event').title('Events').child(
                S.documentTypeList('event').title('Events').defaultOrdering([{ field: 'start', direction: 'desc' }]),
            ),
            S.documentTypeListItem('eventCategory').title('Event Categories'),
            singleton(S, 'eventsPage', 'Events Page'),
            S.divider(),
            singleton(S, 'givePage', 'Give Page'),
            S.documentTypeListItem('givingFund').title('Giving Funds'),
            S.divider(),
            singleton(S, 'homePage', 'Home Page'),
            singleton(S, 'aboutPage', 'About Page'),
            singleton(S, 'leadershipPage', 'Leadership Page'),
            S.documentTypeListItem('leader').title('Leaders'),
            singleton(S, 'contactPage', 'Contact Page'),
            S.documentTypeListItem('legalPage').title('Legal Pages'),
            S.divider(),
            singleton(S, 'siteSettings', 'Site Settings'),
        ]);
