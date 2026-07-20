/**
 * Google Search Console index-status report for every site URL.
 *
 * Uses the URL Inspection API via the shared service-account auth
 * (scripts/gsc-auth.ts — same credentials as the performance report and the
 * Google submitter).
 *
 * Output: markdown report to $GITHUB_STEP_SUMMARY when present (CI),
 * otherwise plain text to stdout.
 *
 * Run: GOOGLE_APPLICATION_CREDENTIALS_JSON='...' npx tsx scripts/check-index-status.ts
 */
import fs from 'fs';
import { getSearchConsoleClient } from './gsc-auth';
import { getAllSiteUrls, HOST } from './site-urls';

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

async function main() {
    const { searchconsole, siteUrl } = await getSearchConsoleClient();
    console.log(`✅ Using GSC property: ${siteUrl}`);

    const urls = getAllSiteUrls();
    console.log(`🔗 Inspecting ${urls.length} URLs...`);

    interface Row { url: string; verdict: string; coverage: string; lastCrawl: string; }
    const rows: Row[] = [];

    for (const url of urls) {
        try {
            const res = await searchconsole.urlInspection.index.inspect({
                requestBody: { inspectionUrl: url, siteUrl },
            });
            const status = res.data.inspectionResult?.indexStatusResult;
            rows.push({
                url,
                verdict: status?.verdict || 'UNKNOWN',
                coverage: status?.coverageState || '—',
                lastCrawl: status?.lastCrawlTime ? status.lastCrawlTime.split('T')[0] : 'never',
            });
        } catch (err: any) {
            rows.push({ url, verdict: 'ERROR', coverage: err?.message?.slice(0, 80) || 'request failed', lastCrawl: '—' });
        }
        await sleep(150); // stay well under the URL Inspection API rate limit
        process.stdout.write('.');
    }
    console.log('\n');

    const indexed = rows.filter((r) => r.coverage.toLowerCase().includes('indexed') && !r.coverage.toLowerCase().includes('not indexed'));
    const notIndexed = rows.filter((r) => !indexed.includes(r));

    const table = (list: Row[]) =>
        ['| URL | Verdict | Coverage | Last crawl |', '|---|---|---|---|',
            ...list.map((r) => `| ${r.url.replace(`https://${HOST}`, '')} | ${r.verdict} | ${r.coverage} | ${r.lastCrawl} |`),
        ].join('\n');

    const report = [
        `# Index Status Report — ${new Date().toISOString().split('T')[0]}`,
        '',
        `**${indexed.length} indexed / ${rows.length} total** (property: \`${siteUrl}\`)`,
        '',
        `## ❌ Not indexed (${notIndexed.length})`,
        '',
        notIndexed.length ? table(notIndexed) : '_Everything is indexed!_',
        '',
        `## ✅ Indexed (${indexed.length})`,
        '',
        table(indexed),
        '',
        '---',
        '_Common fixes: "Crawled - currently not indexed" usually means thin content or weak internal links;',
        '"Discovered - currently not indexed" means Google has not crawled yet — both improve with internal links and time._',
    ].join('\n');

    console.log(report);
    if (process.env.GITHUB_STEP_SUMMARY) {
        fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, report + '\n');
        console.log(`\n📄 Report also written to the GitHub Actions job summary. ${indexed.length}/${rows.length} indexed.`);
    }
}

main().catch((err) => {
    console.error('❌ Unexpected failure:', err);
    process.exit(1);
});
