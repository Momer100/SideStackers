import { google } from 'googleapis';
import { rates } from '../src/data/rates';
import fs from 'fs';
import path from 'path';

const HOST = 'www.sidestackers.com';

// This pulls the secret JSON from the GitHub Actions environment
const credentialsJson = process.env.GOOGLE_APPLICATION_CREDENTIALS_JSON;

async function submitToGoogle() {
    console.log('🚀 Starting Google Indexing API submission...');

    if (!credentialsJson) {
        console.error("❌ Missing GOOGLE_APPLICATION_CREDENTIALS_JSON environment variable.");
        process.exit(1);
    }

    const credentials = JSON.parse(credentialsJson);

    const jwtClient = new google.auth.JWT(
        credentials.client_email,
        undefined,
        credentials.private_key,
        ['https://www.googleapis.com/auth/indexing'],
        undefined
    );

    console.log('Authenticating with Google API...');
    await jwtClient.authorize();

    const indexing = google.indexing({
        version: 'v3',
        auth: jwtClient,
    });

    // Generate URLs dynamically (identical to IndexNow logic)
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

    // Blog Posts 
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

    console.log(`🔗 Total URLs to submit to Google: ${urls.length}\n`);

    let successCount = 0;
    let failCount = 0;

    for (const url of urls) {
        try {
            await indexing.urlNotifications.publish({
                requestBody: {
                    url: url,
                    type: 'URL_UPDATED', // Tells Google to crawl/re-crawl it
                },
            });
            console.log(`✅ successfully notified Google for: ${url}`);
            successCount++;
        } catch (error: any) {
            console.error(`❌ failed to notify Google for ${url}:`, error.message);
            failCount++;
        }

        // Slight delay to avoid hammering the API too violently within a tight loop
        await new Promise(resolve => setTimeout(resolve, 100));
    }

    console.log(`\n🎉 Google Indexing Summary: ${successCount} successful, ${failCount} failed.`);
}

submitToGoogle().catch(console.error);
