/**
 * Weekly SEO performance + recommendations report from Google Search Console.
 *
 * Uses the Search Analytics API (same service account + webmasters.readonly
 * scope as scripts/check-index-status.ts) to compare the trailing 28 days with
 * the prior 28 days, then turns the data into a prioritized action list:
 * striking-distance keywords, low-CTR pages, movers, and invisible pages.
 *
 * Output: markdown to stdout, to $GITHUB_STEP_SUMMARY (in CI), and to
 * seo-reports/YYYY-MM-DD.md.
 *
 * Run: GOOGLE_APPLICATION_CREDENTIALS_JSON='...' npx tsx scripts/seo-report.ts
 */
import fs from 'fs';
import path from 'path';
import { getSearchConsoleClient } from './gsc-auth';
import { getAllSiteUrls, HOST } from './site-urls';

interface Row { keys: string[]; clicks: number; impressions: number; ctr: number; position: number; }

// GSC data lags ~2–3 days; end the window 3 days back so both periods are complete.
const LATENCY_DAYS = 3;
const WINDOW_DAYS = 28;

// Recommendation thresholds (tuned for a small-but-growing site).
const STRIKING_MIN_POS = 5;            // ranking just off the top...
const STRIKING_MAX_POS = 20;           // ...through the bottom of page 2
const STRIKING_MIN_IMPRESSIONS = 15;
const LOWCTR_MIN_IMPRESSIONS = 40;
const LOWCTR_MAX_POSITION = 15;
const LOWCTR_MAX_CTR = 0.02;           // < 2% clickthrough while ranking on/near page 1
const BURIED_MIN_IMPRESSIONS = 30;     // proven demand but ranking past page 2 (> STRIKING_MAX_POS)
const DECLINE_MIN_PREV_CLICKS = 3;     // ignore noise from tiny numbers
const TABLE_LIMIT = 12;

const ymd = (d: Date): string => d.toISOString().split('T')[0];
const daysAgo = (n: number): Date => {
    const d = new Date();
    d.setUTCDate(d.getUTCDate() - n);
    return d;
};
const num = (x: number): string => Math.round(x).toLocaleString('en-US');
const pct = (x: number): string => `${(x * 100).toFixed(1)}%`;
const pos = (x: number): string => x.toFixed(1);
const stripHost = (u: string): string => u.replace(`https://${HOST}`, '') || '/';

/** Estimated CTR by ranking position (rough industry curve; for click upside math). */
const ctrByPos = (p: number): number =>
    p <= 1 ? 0.28 : p <= 2 ? 0.15 : p <= 3 ? 0.10 : p <= 5 ? 0.07 : p <= 10 ? 0.03 : 0.012;

function deltaCell(cur: number, prev: number, lowerIsBetter = false): string {
    const diff = cur - prev;
    if (Math.abs(diff) < 1e-9) return '→ 0';
    const good = lowerIsBetter ? diff < 0 : diff > 0;
    const arrow = good ? '▲' : '▼';
    const sign = diff > 0 ? '+' : '−';
    const mag = Math.abs(diff) >= 1 ? num(Math.abs(diff)) : Math.abs(diff).toFixed(1);
    const pctStr = prev > 0 ? ` (${sign}${Math.abs((diff / prev) * 100).toFixed(0)}%)` : '';
    return `${arrow} ${sign}${mag}${pctStr}`;
}

function mdTable(headers: string[], rows: string[][]): string {
    if (rows.length === 0) return '_No data for this period._';
    return [
        `| ${headers.join(' | ')} |`,
        `|${headers.map(() => '---').join('|')}|`,
        ...rows.map((r) => `| ${r.join(' | ')} |`),
    ].join('\n');
}

async function main() {
    const { searchconsole, siteUrl } = await getSearchConsoleClient();
    console.log(`✅ Using GSC property: ${siteUrl}`);

    const endDate = ymd(daysAgo(LATENCY_DAYS));
    const startDate = ymd(daysAgo(LATENCY_DAYS + WINDOW_DAYS - 1));
    const prevEndDate = ymd(daysAgo(LATENCY_DAYS + WINDOW_DAYS));
    const prevStartDate = ymd(daysAgo(LATENCY_DAYS + 2 * WINDOW_DAYS - 1));

    const query = async (start: string, end: string, dimensions: string[], rowLimit = 5000): Promise<Row[]> => {
        try {
            const res = await searchconsole.searchanalytics.query({
                siteUrl,
                requestBody: { startDate: start, endDate: end, dimensions, rowLimit, dataState: 'final' },
            });
            return (res.data.rows ?? []).map((r: any) => ({
                keys: r.keys ?? [],
                clicks: r.clicks ?? 0,
                impressions: r.impressions ?? 0,
                ctr: r.ctr ?? 0,
                position: r.position ?? 0,
            }));
        } catch (err: any) {
            console.error(`⚠️  Search Analytics query failed (${dimensions.join(',') || 'totals'}): ${err?.message || err}`);
            return [];
        }
    };

    console.log(`📊 Pulling Search Analytics: ${startDate} → ${endDate} (vs ${prevStartDate} → ${prevEndDate})...`);
    const [curTotals] = await query(startDate, endDate, []);
    const [prevTotals] = await query(prevStartDate, prevEndDate, []);
    const curPages = await query(startDate, endDate, ['page']);
    const prevPages = await query(prevStartDate, prevEndDate, ['page']);
    const curQueries = await query(startDate, endDate, ['query']);
    const pageQuery = await query(startDate, endDate, ['page', 'query']);

    const zero: Row = { keys: [], clicks: 0, impressions: 0, ctr: 0, position: 0 };
    const cur = curTotals ?? zero;
    const prev = prevTotals ?? zero;
    const prevPageClicks = new Map(prevPages.map((r) => [r.keys[0], r.clicks]));

    // ---- Recommendation buckets ----------------------------------------------
    const striking = pageQuery
        .filter((r) => r.position >= STRIKING_MIN_POS && r.position <= STRIKING_MAX_POS && r.impressions >= STRIKING_MIN_IMPRESSIONS)
        .map((r) => ({
            page: r.keys[0], query: r.keys[1], position: r.position, impressions: r.impressions, ctr: r.ctr,
            upside: Math.max(0, Math.round(r.impressions * ctrByPos(3)) - Math.round(r.clicks)),
        }))
        .sort((a, b) => b.impressions - a.impressions);

    // Proven demand, buried past page 2 — the highest-value signal while the site
    // ranks too deep for anything to land in the striking-distance window.
    const buried = pageQuery
        .filter((r) => r.position > STRIKING_MAX_POS && r.impressions >= BURIED_MIN_IMPRESSIONS)
        .map((r) => ({ page: r.keys[0], query: r.keys[1], position: r.position, impressions: r.impressions, ctr: r.ctr }))
        .sort((a, b) => b.impressions - a.impressions);

    const lowCtr = curPages
        .filter((r) => r.impressions >= LOWCTR_MIN_IMPRESSIONS && r.position <= LOWCTR_MAX_POSITION && r.ctr < LOWCTR_MAX_CTR)
        .sort((a, b) => b.impressions - a.impressions);

    const movers = curPages
        .map((r) => ({ page: r.keys[0], clicks: r.clicks, impressions: r.impressions, delta: r.clicks - (prevPageClicks.get(r.keys[0]) ?? 0) }))
        .filter((m) => m.delta !== 0);
    const gainers = [...movers].filter((m) => m.delta > 0).sort((a, b) => b.delta - a.delta);
    const decliners = [...movers]
        .filter((m) => m.delta < 0 && (prevPageClicks.get(m.page) ?? 0) >= DECLINE_MIN_PREV_CLICKS)
        .sort((a, b) => a.delta - b.delta);

    const seenPages = new Map(curPages.map((r) => [r.keys[0], r]));
    const invisible = getAllSiteUrls().filter((u) => (seenPages.get(u)?.impressions ?? 0) === 0);

    // ---- Top 5 prioritized actions -------------------------------------------
    type Action = { score: number; text: string };
    const actions: Action[] = [];
    striking.slice(0, 6).forEach((s) =>
        actions.push({
            score: s.impressions * 1.0,
            text: `**Optimize [${stripHost(s.page)}](${s.page})** for “${s.query}” — ranking **#${pos(s.position)}** with **${num(s.impressions)}** impressions. Add/strengthen this phrase in the title, H2s, and body; a push toward the top could add **≈ +${s.upside} clicks/mo**.`,
        }),
    );
    lowCtr.slice(0, 4).forEach((r) =>
        actions.push({
            score: r.impressions * 0.6,
            text: `**Rewrite the title + meta description for [${stripHost(r.keys[0])}](${r.keys[0]})** — ranks **#${pos(r.position)}** with **${num(r.impressions)}** impressions but only **${pct(r.ctr)}** CTR. The snippet isn’t earning the click.`,
        }),
    );
    const seenBuriedPages = new Set<string>();
    buried.forEach((b) => {
        if (seenBuriedPages.has(b.page) || seenBuriedPages.size >= 5) return;
        seenBuriedPages.add(b.page);
        actions.push({
            score: b.impressions * 0.4,
            text: `**Lift [${stripHost(b.page)}](${b.page})** for “${b.query}” — **${num(b.impressions)}** impressions but ranking **#${pos(b.position)}** (page ${Math.ceil(b.position / 10)}). Demand exists; deepen the content and earn links to climb.`,
        });
    });
    decliners.slice(0, 3).forEach((m) =>
        actions.push({
            score: Math.abs(m.delta) * 8,
            text: `**Refresh [${stripHost(m.page)}](${m.page})** — down **${m.delta}** clicks vs. the prior 28 days. Check for lost rankings, update the content, and re-submit.`,
        }),
    );
    if (invisible.length > 0) {
        actions.push({
            score: 5,
            text: `**Fix visibility on ${invisible.length} page(s) with zero impressions** (see the list below) — most overlap with “not indexed” status: strengthen internal links, add unique data, then re-submit.`,
        });
    }
    const topActions = actions.sort((a, b) => b.score - a.score).slice(0, 5);

    // ---- Assemble the report -------------------------------------------------
    const report = [
        `# SEO Performance Report — ${ymd(new Date())}`,
        '',
        `**Property:** \`${siteUrl}\`  |  **Window:** ${startDate} → ${endDate} (last ${WINDOW_DAYS}d) vs. ${prevStartDate} → ${prevEndDate}`,
        '',
        '## 📈 KPIs (last 28 days vs. prior 28 days)',
        '',
        mdTable(
            ['Metric', 'Last 28d', 'Prior 28d', 'Change'],
            [
                ['Clicks', num(cur.clicks), num(prev.clicks), deltaCell(cur.clicks, prev.clicks)],
                ['Impressions', num(cur.impressions), num(prev.impressions), deltaCell(cur.impressions, prev.impressions)],
                ['Avg CTR', pct(cur.ctr), pct(prev.ctr), deltaCell(cur.ctr, prev.ctr)],
                ['Avg position', pos(cur.position), pos(prev.position), deltaCell(cur.position, prev.position, true)],
            ],
        ),
        '',
        '## ✅ This week’s top 5 actions',
        '',
        topActions.length
            ? topActions.map((a, i) => `${i + 1}. ${a.text}`).join('\n')
            : '_Not enough search data yet to generate recommendations. Keep publishing and re-submitting; this fills in as impressions accumulate._',
        '',
        '## 🎯 Striking distance (position 5–20 — cheapest wins)',
        '',
        mdTable(
            ['Page', 'Query', 'Pos', 'Impr.', 'CTR', '≈ upside'],
            striking.slice(0, TABLE_LIMIT).map((s) => [stripHost(s.page), s.query, pos(s.position), num(s.impressions), pct(s.ctr), `+${s.upside}`]),
        ),
        '',
        '## ⛏️ High demand, buried rankings (position >20 — lift these)',
        '',
        mdTable(
            ['Page', 'Query', 'Pos', 'Impr.', 'CTR'],
            buried.slice(0, TABLE_LIMIT).map((b) => [stripHost(b.page), b.query, pos(b.position), num(b.impressions), pct(b.ctr)]),
        ),
        '',
        '## 🔺 Low CTR while ranking (rewrite title/meta)',
        '',
        mdTable(
            ['Page', 'Pos', 'Impr.', 'CTR'],
            lowCtr.slice(0, TABLE_LIMIT).map((r) => [stripHost(r.keys[0]), pos(r.position), num(r.impressions), pct(r.ctr)]),
        ),
        '',
        '## 🏆 Top pages (by clicks)',
        '',
        mdTable(
            ['Page', 'Clicks', 'Impr.', 'CTR', 'Pos', 'Δ clicks'],
            [...curPages].sort((a, b) => b.clicks - a.clicks).slice(0, TABLE_LIMIT).map((r) => [
                stripHost(r.keys[0]), num(r.clicks), num(r.impressions), pct(r.ctr), pos(r.position),
                deltaCell(r.clicks, prevPageClicks.get(r.keys[0]) ?? 0),
            ]),
        ),
        '',
        '## 🔎 Top queries (by clicks)',
        '',
        mdTable(
            ['Query', 'Clicks', 'Impr.', 'CTR', 'Pos'],
            [...curQueries].sort((a, b) => b.clicks - a.clicks).slice(0, TABLE_LIMIT).map((r) => [r.keys[0], num(r.clicks), num(r.impressions), pct(r.ctr), pos(r.position)]),
        ),
        '',
        '## 📉 Movers vs. prior 28 days',
        '',
        `**Gainers**`,
        '',
        mdTable(['Page', 'Clicks', 'Δ'], gainers.slice(0, 6).map((m) => [stripHost(m.page), num(m.clicks), `+${m.delta}`])),
        '',
        `**Decliners**`,
        '',
        mdTable(['Page', 'Clicks', 'Δ'], decliners.slice(0, 6).map((m) => [stripHost(m.page), num(m.clicks), `${m.delta}`])),
        '',
        `## 👻 Pages with zero impressions (${invisible.length})`,
        '',
        invisible.length
            ? invisible.map((u) => `- ${stripHost(u)}`).join('\n')
            : '_Every published URL earned at least one impression. Nice._',
        '',
        '---',
        '_Striking distance = small ranking gains have outsized click payoff. Low-CTR pages usually need a sharper title/meta, not more content._',
        `_Data via Google Search Console Search Analytics API. Generated ${new Date().toISOString()}._`,
    ].join('\n');

    console.log('\n' + report + '\n');

    const outDir = path.join(process.cwd(), 'seo-reports');
    fs.mkdirSync(outDir, { recursive: true });
    const outFile = path.join(outDir, `${ymd(new Date())}.md`);
    fs.writeFileSync(outFile, report + '\n');
    console.log(`📄 Written to ${outFile}`);

    if (process.env.GITHUB_STEP_SUMMARY) {
        fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, report + '\n');
        console.log('📄 Also written to the GitHub Actions job summary.');
    }
}

main().catch((err) => {
    console.error('❌ Unexpected failure:', err);
    process.exit(1);
});
