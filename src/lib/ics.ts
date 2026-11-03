const esc = (s = '') => s.replace(/\\/g, '\\\\').replace(/;/g, '\;').replace(/,/g, '\\,').replace(/\r?\n/g, '\\n');
const stamp = (iso: string) => new Date(iso).toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');

export function buildIcs(events: any[], opts: { name: string; site: string; location: string }) {
    const lines = [
        'BEGIN:VCALENDAR',
        'VERSION:2.0',
        'PRODID:-//Miracle Temple COGIC//Events//EN',
        'CALSCALE:GREGORIAN',
        'METHOD:PUBLISH',
        `X-WR-CALNAME:${esc(opts.name)}`,
        'X-WR-TIMEZONE:America/New_York',
    ];
    const now = stamp(new Date().toISOString());
    for (const ev of events) {
        const end = ev.end ?? new Date(new Date(ev.start).getTime() + 2 * 3600e3).toISOString();
        lines.push(
            'BEGIN:VEVENT',
            `UID:${ev._id}@miracletemplecogic.org`,
            `DTSTAMP:${now}`,
            `DTSTART:${stamp(ev.start)}`,
            `DTEND:${stamp(end)}`,
            `SUMMARY:${esc(ev.title)}`,
            `LOCATION:${esc(ev.address || opts.location)}`,
            `URL:${opts.site}/event/${ev.slug}/`,
            'END:VEVENT',
        );
    }
    lines.push('END:VCALENDAR');
    return lines.join('\r\n');
}
