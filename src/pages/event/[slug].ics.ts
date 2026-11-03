import type { APIRoute, GetStaticPaths } from 'astro';
import { fetchSafe, getSettings, EVENT_FIELDS, fullAddress } from '@/lib/sanity';
import { buildIcs } from '@/lib/ics';

export const getStaticPaths: GetStaticPaths = async () => {
    const events = (await fetchSafe(`*[_type == "event" && defined(slug.current)]{ ${EVENT_FIELDS} }`)) ?? [];
    return events.map((ev: any) => ({ params: { slug: ev.slug }, props: { event: ev } }));
};

export const GET: APIRoute = async ({ props, site }) => {
    const settings = await getSettings();
    const body = buildIcs([props.event], {
        name: settings.churchName || 'Miracle Temple C.O.G.I.C',
        site: (site?.toString() ?? '').replace(/\/$/, ''),
        location: fullAddress(settings.address),
    });
    return new Response(body, {
        headers: { 'Content-Type': 'text/calendar; charset=utf-8', 'Content-Disposition': `attachment; filename="${props.event.slug}.ics"` },
    });
};
