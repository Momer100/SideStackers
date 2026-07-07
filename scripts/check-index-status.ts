/**
 * Google Search Console index-status report for every site URL.
 *
 * Uses the URL Inspection API with the same service account that powers
 * scripts/submit-google-index.ts (GOOGLE_APPLICATION_CREDENTIALS_JSON).
 * The service account must be added as a user on the GSC property:
 * GSC → Settings → Users and permissions → Add user → <client_email>.
 *
 * Output: markdown report to $GITHUB_STEP_SUMMARY when present (CI),
 * otherwise plain text to stdout.
 *
 * Run: GOOGLE_APPLICATION_CREDENTIALS_JSON='...' npx tsx scripts/check-index-status.ts
 */
import fs from 'fs';
import { google } from 'googleapis';
import { getAllSiteUrls, HOST } from './site-urls';

const SITE_URL_CANDIDATES = [`sc-domain:sidestackers.com`, `https://${HOST}/`];

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

async function main() {
    const credentialsJson = process.env.GOOGLE_APPLICATION_CREDENTIALS_JSON;
    if (!credentialsJson) {
        console.error('❌ Missing GOOGLE_APPLICATION_CREDENTIALS_JSON environment variable.');
        console.error('   Locally: export the service-account JSON. In CI it comes from GitHub secrets.');
        process.exit(1);
    }

    const credentials = JSON.parse(credentialsJson);
    const auth = new google.auth.JWT({
        email: credentials.client_email,
        key: credentials.private_key,
        scopes: ['https://www.googleapis.com/auth/webmasters.readonly'],
    });
    const searchconsole = google.searchconsole({ version: 'v1', auth });

    // Find which property form (domain vs URL-prefix) this service account can access
    let siteUrl: string | null = null;
    let probeError = '';
    const probeUrl = `https://${HOST}/`;
    for (const candidate of SITE_URL_CANDIDATES) {
        try {
            await searchconsole.urlInspection.index.inspect({
                requestBody: { inspectionUrl: probeUrl, siteUrl: candidate },
            });
            siteUrl = candidate;
            break;
        } catch (err: any) {
            probeError = err?.message || String(err);
        }
    }
    if (!siteUrl) {
        console.error('❌ Could not access the GSC property with this service account.');
        console.error(`   Last error: ${probeError}`);
        console.error(`   One-time fix: GSC → Settings → Users and permissions → add ${credentials.client_email} (Full access).`);
        process.exit(1);
    }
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

    if (process.env.GITHUB_STEP_SUMMARY) {
        fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, report + '\n');
        console.log(`📄 Report written to the GitHub Actions job summary. ${indexed.length}/${rows.length} indexed.`);
    } else {
        console.log(report);
    }
}

main().catch((err) => {
    console.error('❌ Unexpected failure:', err);
    process.exit(1);
});
