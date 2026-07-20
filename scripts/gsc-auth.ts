/**
 * Shared Google Search Console auth for the SEO scripts.
 *
 * One service account (GOOGLE_APPLICATION_CREDENTIALS_JSON) powers both the
 * index-status checker and the performance report. The `webmasters.readonly`
 * scope covers URL Inspection *and* Search Analytics, so no extra credentials
 * are needed. The service account must be a user on the GSC property:
 * GSC → Settings → Users and permissions → Add user → <client_email>.
 */
import { google } from 'googleapis';
import { HOST } from './site-urls';

/** Parse the service-account JSON from the environment, or exit with guidance. */
export function loadServiceAccountCredentials(): { client_email: string; private_key: string } {
    const raw = process.env.GOOGLE_APPLICATION_CREDENTIALS_JSON;
    if (!raw) {
        console.error('❌ Missing GOOGLE_APPLICATION_CREDENTIALS_JSON environment variable.');
        console.error('   Locally: export the service-account JSON. In CI it comes from GitHub secrets.');
        process.exit(1);
    }
    try {
        return JSON.parse(raw);
    } catch {
        console.error('❌ GOOGLE_APPLICATION_CREDENTIALS_JSON is not valid JSON.');
        process.exit(1);
    }
}

// Property forms to try, most-specific first: domain property, then www URL-prefix.
const PROPERTY_CANDIDATES = ['sc-domain:sidestackers.com', `https://${HOST}/`];

/**
 * Authenticate and resolve which GSC property this service account can read.
 * Returns the authenticated Search Console client plus the resolved siteUrl,
 * discovered via sites.list() (quota-friendly, no URL-inspection calls).
 */
export async function getSearchConsoleClient() {
    const credentials = loadServiceAccountCredentials();
    const auth = new google.auth.JWT({
        email: credentials.client_email,
        key: credentials.private_key,
        scopes: ['https://www.googleapis.com/auth/webmasters.readonly'],
    });
    const searchconsole = google.searchconsole({ version: 'v1', auth });

    let accessible: string[] = [];
    try {
        const res = await searchconsole.sites.list();
        accessible = (res.data.siteEntry ?? [])
            .map((e) => e.siteUrl)
            .filter((s): s is string => Boolean(s));
    } catch (err: any) {
        console.error('❌ Could not list GSC properties for this service account.');
        console.error(`   ${err?.message || err}`);
        console.error(`   Fix: GSC → Settings → Users and permissions → add ${credentials.client_email}.`);
        process.exit(1);
    }

    const siteUrl =
        PROPERTY_CANDIDATES.find((c) => accessible.includes(c)) ??
        accessible.find((s) => s.includes('sidestackers')) ??
        null;

    if (!siteUrl) {
        console.error('❌ This service account cannot access any sidestackers GSC property.');
        console.error(`   Accessible properties: ${accessible.length ? accessible.join(', ') : '(none)'}`);
        console.error(`   Fix: GSC → Settings → Users and permissions → add ${credentials.client_email} (Full access).`);
        process.exit(1);
    }

    return { searchconsole, siteUrl };
}
