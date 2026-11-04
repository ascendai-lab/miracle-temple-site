import { sanityClient } from 'sanity:client';
import { createImageUrlBuilder } from '@sanity/image-url';

const builder = createImageUrlBuilder(sanityClient);
export const urlFor = (source: any) => builder.image(source).auto('format');

export const TZ = 'America/New_York';

export async function fetchSafe<T = any>(query: string, params: Record<string, unknown> = {}): Promise<T | null> {
    // SANITY_OFFLINE=1 lets the site build with no network (CI checks, sandboxes).
    if (process.env.SANITY_OFFLINE === '1') return null;
    try {
        return await sanityClient.fetch<T>(query, params);
    } catch (err) {
        console.warn('[sanity] query failed', err);
        return null;
    }
}

export const SETTINGS_QUERY = `*[_type == "siteSettings"][0]{
  churchName, shortName, tagline, logo, phone, email, address, socialLinks,
  serviceSchedule, prayerLine, watchUrl, footerCredit, footerCreditUrl, seo, ga4Id
}`;

let settingsPromise: Promise<any> | null = null;
/** Site settings are used by every page; fetch once per build. */
export function getSettings() {
    settingsPromise ??= fetchSafe(SETTINGS_QUERY).then((s) => s ?? {});
    return settingsPromise;
}

export const EVENT_FIELDS = `_id, title, "slug": slug.current, start, end, allDay, location, address, registrationUrl, image, description, featured,
  "categories": categories[]->{title, "slug": slug.current}`;

export function formatEventDate(start: string, end?: string, allDay?: boolean) {
    const s = new Date(start);
    const date = s.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric', timeZone: TZ });
    if (allDay) return date;
    const t = (d: Date) => d.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', timeZone: TZ }).toLowerCase();
    if (!end) return `${date} · ${t(s)}`;
    const e = new Date(end);
    const sameDay = s.toLocaleDateString('en-US', { timeZone: TZ }) === e.toLocaleDateString('en-US', { timeZone: TZ });
    if (sameDay) return `${date} · ${t(s)} – ${t(e)}`;
    const endDate = e.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: TZ });
    return `${date} ${t(s)} – ${endDate} ${t(e)}`;
}

export function monthKey(iso: string) {
    return new Date(iso).toLocaleDateString('en-US', { month: 'long', year: 'numeric', timeZone: TZ });
}

export function dayParts(iso: string) {
    const d = new Date(iso);
    return {
        weekday: d.toLocaleDateString('en-US', { weekday: 'short', timeZone: TZ }),
        day: d.toLocaleDateString('en-US', { day: 'numeric', timeZone: TZ }),
        month: d.toLocaleDateString('en-US', { month: 'short', timeZone: TZ }),
    };
}

/** Google Calendar "add event" link. */
export function googleCalendarUrl(ev: { title: string; start: string; end?: string; location?: string }, fallbackLocation = '') {
    const fmt = (iso: string) => new Date(iso).toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
    const end = ev.end ?? new Date(new Date(ev.start).getTime() + 2 * 3600e3).toISOString();
    const p = new URLSearchParams({
        action: 'TEMPLATE',
        text: ev.title,
        dates: `${fmt(ev.start)}/${fmt(end)}`,
        location: ev.location || fallbackLocation,
    });
    return `https://calendar.google.com/calendar/render?${p}`;
}

export function fullAddress(a?: { street?: string; city?: string; state?: string; zip?: string }) {
    if (!a) return '';
    return [a.street, [a.city, [a.state, a.zip].filter(Boolean).join(' ')].filter(Boolean).join(', ')].filter(Boolean).join(', ');
}

export function telHref(phone?: string) {
    return phone ? `tel:${phone.replace(/[^\d+]/g, '')}` : undefined;
}

/** Where a giving fund's page lives: its own path (e.g. /pay-my-tithes/) or /give/<slug>/. */
export function fundHref(f: { pagePath?: string; slug?: string }) {
    if (f.pagePath) return `/${f.pagePath.replace(/^\/+|\/+$/g, '')}/`;
    return `/give/${f.slug}/`;
}

export const FUND_FIELDS = `name, "slug": slug.current, pagePath, pageTitle, buttonLabel, heroImage, cardImage, scripture, description, externalUrl`;
