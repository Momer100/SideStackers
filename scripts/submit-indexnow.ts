
import fs from 'fs';
import path from 'path';
import https from 'https';
import { getAllSiteUrls, HOST } from './site-urls';

const INDEXNOW_ENDPOINT = 'api.indexnow.org';

async function main() {
    console.log('🚀 Starting IndexNow submission...');

    // 1. Get the Key
    let key = process.env.INDEXNOW_KEY;

    if (!key) {
        console.log('⚠️ INDEXNOW_KEY env var not found. Looking for key file in public/...');
        const publicDir = path.join(process.cwd(), 'public');
        const files = fs.readdirSync(publicDir);
        const keyFile = files.find(f => /^[a-f0-9]{32}\.txt$/.test(f));

        if (keyFile) {
            key = keyFile.replace('.txt', '');
            console.log(`✅ Found key file: ${keyFile}`);
        } else {
            console.error('❌ No IndexNow key found in env or public folder.');
            process.exit(1);
        }
    }

    // 2. Generate URLs (shared with check-index-status.ts so the lists never drift)
    const urls = getAllSiteUrls();
    console.log(`🔗 Total URLs to submit: ${urls.length}`);

    // 3. Submit to Bing
    const payload = {
        host: HOST,
        key: key,
        keyLocation: `https://${HOST}/${key}.txt`,
        urlList: urls,
    };

    const data = JSON.stringify(payload);

    const options = {
        hostname: INDEXNOW_ENDPOINT,
        port: 443,
        path: '/indexnow',
        method: 'POST',
        headers: {
            'Content-Type': 'application/json; charset=utf-8',
            'Content-Length': data.length,
        },
    };

    const req = https.request(options, (res) => {
        console.log(`📡 Response Status: ${res.statusCode}`);

        res.on('data', (d) => {
            process.stdout.write(d);
        });

        if (res.statusCode === 200 || res.statusCode === 202) {
            console.log('✅ Successfully submitted to IndexNow!');
        } else {
            console.error('❌ Submission failed.');
            process.exit(1);
        }
    });

    req.on('error', (error) => {
        console.error('❌ Error submitting to IndexNow:', error);
        process.exit(1);
    });

    req.write(data);
    req.end();
}

main().catch(console.error);
