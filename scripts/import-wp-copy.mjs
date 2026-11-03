#!/usr/bin/env node
/**
 * One-time import of page copy from the old WordPress site into Sanity.
 *
 * Fills: Affirmation of Faith (home + About), pastor message, ministries list,
 * food bank and youth text (About), leader bios. Events, settings and giving
 * were already seeded. Run from your machine (needs access to the live site):
 *
 *   SANITY_WRITE_TOKEN=... node scripts/import-wp-copy.mjs          # dry run, prints what it found
 *   SANITY_WRITE_TOKEN=... node scripts/import-wp-copy.mjs --write  # saves as drafts in Sanity
 *
 * Everything is saved as DRAFTS so you can review in /studio and press Publish.
 */
import { parse } from 'node-html-parser';
import { createClient } from '@sanity/client';
import { randomUUID } from 'node:crypto';

const WP = 'https://miracletemplecogic.org';
const WRITE = process.argv.includes('--write');
const projectId = process.env.PUBLIC_SANITY_PROJECT_ID || 's9lxrned';
const token = process.env.SANITY_WRITE_TOKEN;
if (WRITE && !token) throw new Error('Set SANITY_WRITE_TOKEN to write.');

const sanity = createClient({ projectId, dataset: process.env.PUBLIC_SANITY_DATASET || 'production', apiVersion: '2025-01-01', token, useCdn: false });
const key = () => randomUUID().slice(0, 12);
const clean = (s) => s.replace(/ /g, ' ').replace(/\s+/g, ' ').trim();

async function page(slug) {
    const res = await fetch(`${WP}/wp-json/wp/v2/pages?slug=${slug}&_fields=content`);
    const [p] = await res.json();
    if (!p) throw new Error(`No WordPress page "${slug}"`);
    return parse(p.content.rendered);
}

/** Flatten Elementor markup into an ordered list of headings, paragraphs and list items. */
function flatten(root) {
    const out = [];
    root.querySelectorAll('h1,h2,h3,h4,h5,h6,p,li').forEach((el) => {
        if (el.tagName === 'P' && el.closest('li')) return;
        const text = clean(el.text);
        if (!text) return;
        out.push({ tag: el.tagName.toLowerCase(), text, el });
    });
    return out;
}

/** Items after the heading matching `start`, up to the next heading. */
function section(items, start, { untilAny = /^h[1-6]$/ } = {}) {
    const i = items.findIndex((x) => /^h[1-6]$/.test(x.tag) && start.test(x.text));
    if (i < 0) return [];
    const rest = items.slice(i + 1);
    const j = rest.findIndex((x) => untilAny.test(x.tag));
    return j < 0 ? rest : rest.slice(0, j);
}

/** Convert paragraph/list items to Portable Text, keeping bold, italics and links. */
function toBlocks(items) {
    return items.map((x) => {
        const markDefs = [];
        const children = [];
        const walk = (node, marks) => {
            if (node.nodeType === 3) {
                const text = node.rawText.replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&#8217;|&rsquo;/g, '’').replace(/&#8220;|&ldquo;/g, '“').replace(/&#8221;|&rdquo;/g, '”').replace(/&#8211;/g, '–');
                if (text) children.push({ _type: 'span', _key: key(), text, marks });
                return;
            }
            const tag = node.tagName?.toLowerCase();
            let next = marks;
            if (tag === 'strong' || tag === 'b') next = [...marks, 'strong'];
            if (tag === 'em' || tag === 'i') next = [...marks, 'em'];
            if (tag === 'a' && node.getAttribute('href')) {
                const k = key();
                markDefs.push({ _type: 'link', _key: k, href: node.getAttribute('href') });
                next = [...marks, k];
            }
            if (tag === 'br') children.push({ _type: 'span', _key: key(), text: '\n', marks });
            node.childNodes.forEach((c) => walk(c, next));
        };
        x.el.childNodes.forEach((c) => walk(c, []));
        const block = { _type: 'block', _key: key(), style: 'normal', markDefs, children: children.length ? children : [{ _type: 'span', _key: key(), text: x.text, marks: [] }] };
        if (x.tag === 'li') Object.assign(block, { listItem: x.el.closest('ol') ? 'number' : 'bullet', level: 1 });
        if (/^h[3-6]$/.test(x.tag)) block.style = 'h4';
        return block;
    });
}

const report = (label, items) => console.log(`\n=== ${label} (${items.length} items)\n` + items.map((x) => `  [${x.tag}] ${x.text.slice(0, 110)}`).join('\n'));

const home = flatten(await page('home').catch(() => page('miracle-temple')));
const about = flatten(await page('who-we-are'));
const leaders = flatten(await page('miracle-temple-leadership'));

const affirmation = section(about, /affirmation of faith/i);
const ministries = section(about, /auxiliary ministries/i).filter((x) => x.tag === 'li' || x.tag === 'p');
const foodBank = section(about, /food bank/i);
const youth = [...section(about, /^youth ministries/i, { untilAny: /^h[12]$/ })].filter((x) => !/^contact us$/i.test(x.text));
const homeAffirmation = section(home, /affirmation of faith/i);
const pastor = section(home, /message from the pastor|pastor/i);
const emily = section(leaders, /emily myrick/i);
const pauline = section(leaders, /paul(i|e)ne green/i);

report('About: Affirmation of Faith', affirmation);
report('About: Auxiliary ministries', ministries);
report('About: Food bank', foodBank);
report('About: Youth', youth);
report('Home: Affirmation', homeAffirmation);
report('Home: Pastor message', pastor);
report('Leader: Emily Myrick', emily);
report('Leader: Paulene Green', pauline);

if (!WRITE) {
    console.log('\nDry run only. Check the sections above, then re-run with --write.');
    process.exit(0);
}

const tx = sanity.transaction();
const draft = async (id, fields) => {
    const existing = (await sanity.getDocument(`drafts.${id}`)) || (await sanity.getDocument(id));
    if (!existing) return console.warn(`skip ${id}: not found`);
    tx.createOrReplace({ ...existing, ...fields, _id: `drafts.${id}` });
};
const set = (obj, k, items) => items.length && (obj[k] = toBlocks(items));

const aboutFields = {};
set(aboutFields, 'affirmation', affirmation);
set(aboutFields, 'foodBank', foodBank);
set(aboutFields, 'youth', youth);
if (ministries.length) {
    // The list is often one paragraph separated by line breaks or commas.
    const names = ministries.flatMap((x) => (x.tag === 'li' ? [x.text] : x.el.innerHTML.split(/<br\s*\/?>|\n/).map((s) => clean(parse(s).text)))).filter(Boolean);
    aboutFields.ministries = names;
}
await draft('aboutPage', aboutFields);

const homeFields = {};
set(homeFields, 'welcomeBody', homeAffirmation);
set(homeFields, 'pastorMessage', pastor);
await draft('homePage', homeFields);

const b1 = {}; set(b1, 'bio', emily); await draft('leader-emily-myrick', b1);
const b2 = {}; set(b2, 'bio', pauline); await draft('leader-pauline-green', b2);

await tx.commit();
console.log('\nSaved as drafts. Open /studio, review each page and press Publish.');
