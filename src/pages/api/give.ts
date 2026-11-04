import type { APIRoute } from 'astro';
import { createClient } from '@sanity/client';

const fundHref = (f: { pagePath?: string; slug: string }) =>
    f.pagePath ? `/${f.pagePath.replace(/^\/+|\/+$/g, '')}/` : `/give/${encodeURIComponent(f.slug)}/`;

export const prerender = false;

const MIN = 1;
const MAX = 25_000;

const sanity = createClient({
    projectId: import.meta.env.PUBLIC_SANITY_PROJECT_ID || 's9lxrned',
    dataset: import.meta.env.PUBLIC_SANITY_DATASET || 'production',
    apiVersion: '2025-01-01',
    useCdn: true,
});

const DEFAULT_FUNDS: { name: string; slug: string; pagePath?: string }[] = [
    { name: 'Tithes', slug: 'tithes', pagePath: '/pay-my-tithes/' },
    { name: 'Offering', slug: 'offering', pagePath: '/pay-my-offering/' },
];

const json = (body: unknown, status = 200) =>
    new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json' } });

/**
 * Creates a Stripe Checkout Session for a tithe or offering and returns its URL.
 * Card data never touches this site: the giver is sent to Stripe's hosted page.
 */
export const POST: APIRoute = async ({ request, url }) => {
    const secret = import.meta.env.STRIPE_SECRET_KEY ?? process.env.STRIPE_SECRET_KEY;
    if (!secret) return json({ error: 'Online giving is not set up yet. Please call the church office.' }, 503);

    let input: any;
    try {
        input = await request.json();
    } catch {
        return json({ error: 'Invalid request.' }, 400);
    }

    const amount = Number(input?.amount);
    if (!Number.isFinite(amount) || amount < MIN || amount > MAX) {
        return json({ error: `Please enter an amount between $${MIN} and $${MAX.toLocaleString()}.` }, 400);
    }
    const monthly = input?.frequency === 'monthly';

    // Only accept funds that are active in Sanity.
    let funds: { name: string; slug: string; pagePath?: string }[] = [];
    try {
        funds = await sanity.fetch(`*[_type == "givingFund" && active != false]{ name, "slug": slug.current, pagePath }`);
    } catch {
        /* fall back below */
    }
    if (!funds?.length) funds = DEFAULT_FUNDS;
    const fund = funds.find((f) => f.slug === input?.fund);
    if (!fund) return json({ error: 'Please choose what you are giving toward.' }, 400);

    let pct = 0;
    if (input?.coverFees) {
        try {
            pct = (await sanity.fetch(`*[_type == "givePage"][0].coverFeesPercent`)) ?? 3;
        } catch {
            pct = 3;
        }
    }
    const giftCents = Math.round(amount * 100);
    const feeCents = Math.round((giftCents * pct) / 100);
    const totalCents = giftCents + feeCents;

    const origin = (import.meta.env.SITE_URL || process.env.URL || url.origin).replace(/\/$/, '');
    const p = new URLSearchParams();
    p.set('mode', monthly ? 'subscription' : 'payment');
    p.set('success_url', `${origin}/give/thank-you/?session_id={CHECKOUT_SESSION_ID}`);
    p.set('cancel_url', `${origin}${fundHref(fund)}?canceled=1`);
    p.set('line_items[0][quantity]', '1');
    p.set('line_items[0][price_data][currency]', 'usd');
    p.set('line_items[0][price_data][unit_amount]', String(totalCents));
    p.set('line_items[0][price_data][product_data][name]', monthly ? `${fund.name} (monthly)` : fund.name);
    if (monthly) p.set('line_items[0][price_data][recurring][interval]', 'month');
    p.set('billing_address_collection', 'auto');

    const meta: Record<string, string> = {
        fund: fund.slug,
        fund_name: fund.name,
        gift_cents: String(giftCents),
        fee_cover_cents: String(feeCents),
        frequency: monthly ? 'monthly' : 'once',
        source: 'website',
    };
    for (const [k, v] of Object.entries(meta)) {
        p.set(`metadata[${k}]`, v);
        p.set(`${monthly ? 'subscription_data' : 'payment_intent_data'}[metadata][${k}]`, v);
    }
    if (!monthly) {
        p.set('submit_type', 'donate');
        p.set('customer_creation', 'always');
        p.set('payment_intent_data[description]', `${fund.name} - Miracle Temple C.O.G.I.C`);
    }

    const res = await fetch('https://api.stripe.com/v1/checkout/sessions', {
        method: 'POST',
        headers: {
            Authorization: `Bearer ${secret}`,
            'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: p,
    });
    const data = await res.json();
    if (!res.ok) {
        console.error('[give] Stripe error', data?.error?.message);
        return json({ error: 'We could not start checkout. Please try again or call the church office.' }, 502);
    }
    return json({ url: data.url });
};
