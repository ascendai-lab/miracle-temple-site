import type { APIRoute } from 'astro';
import { fetchSafe, getSettings, EVENT_FIELDS, fullAddress } from '@/lib/sanity';
import { buildIcs } from '@/lib/ics';

/** Subscribable calendar feed of upcoming events (replaces /events/?ical=1). */
export const GET: APIRoute = async ({ site }) => {
    const since = new Date(Date.now() - 30 * 86400e3).toISOString();
    const events = (await fetchSafe(`*[_type == "event" && start >= $since] | order(start asc){ ${EVENT_FIELDS} }`, { since })) ?? [];
    const settings = await getSettings();
    const body = buildIcs(events, {
        name: settings.churchName || 'Miracle Temple C.O.G.I.C',
        site: (site?.toString() ?? '').replace(/\/$/, ''),
        location: fullAddress(settings.address),
    });
    return new Response(body, { headers: { 'Content-Type': 'text/calendar; charset=utf-8' } });
};
