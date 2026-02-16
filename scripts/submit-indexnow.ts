
import { rates } from '../src/data/rates';
import fs from 'fs';
import path from 'path';
import https from 'https';

const HOST = 'www.sidestackers.com';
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

    // 2. Generate URLs
    const urls: string[] = [];

    // Static Routes
    urls.push(`https://${HOST}/`);
    urls.push(`https://${HOST}/rates`);
    urls.push(`https://${HOST}/freelance-rate-calculator`);
    urls.push(`https://${HOST}/blog`);

    // Rate Pages
    rates.forEach(rate => {
        urls.push(`https://${HOST}/rates/${rate.slug}`);
    });
    console.log(`📊 Found ${rates.length} rate pages.`);

    // Blog Posts (Read from src/app/blog/[slug]/page.tsx dirs or just hardcode checking)
    // For simplicity and robustness in CI without Next.js build context, 
    // let's scan the src/app/blog directory for folders with page.tsx
    const blogDir = path.join(process.cwd(), 'src/app/blog');
    if (fs.existsSync(blogDir)) {
        const blogSlugs = fs.readdirSync(blogDir).filter(f => {
            return fs.statSync(path.join(blogDir, f)).isDirectory() &&
                fs.existsSync(path.join(blogDir, f, 'page.tsx'));
        });

        blogSlugs.forEach(slug => {
            urls.push(`https://${HOST}/blog/${slug}`);
        });
        console.log(`📝 Found ${blogSlugs.length} blog posts.`);
    }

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
