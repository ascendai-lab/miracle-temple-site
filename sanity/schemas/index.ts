import richText from './objects/richText';
import scripture from './objects/scripture';
import seo from './objects/seo';
import cta from './objects/link';
import siteSettings from './siteSettings';
import homePage from './homePage';
import aboutPage from './aboutPage';
import leadershipPage from './leadershipPage';
import contactPage from './contactPage';
import givePage from './givePage';
import eventsPage from './eventsPage';
import leader from './leader';
import event from './event';
import eventCategory from './eventCategory';
import givingFund from './givingFund';
import legalPage from './legalPage';

export const singletonTypes = new Set(['siteSettings', 'homePage', 'aboutPage', 'leadershipPage', 'contactPage', 'givePage', 'eventsPage']);

export const schemaTypes = [
    richText,
    scripture,
    seo,
    cta,
    siteSettings,
    homePage,
    aboutPage,
    leadershipPage,
    contactPage,
    givePage,
    eventsPage,
    leader,
    event,
    eventCategory,
    givingFund,
    legalPage,
];
