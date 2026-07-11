/**
 * Flip a draft blog post live.
 *
 * Usage: npx tsx scripts/publish-post.ts <slug>
 *
 * Edits src/lib/blog.ts: removes the `status: 'draft',` line from the
 * post's registry entry and sets publishedAt/updatedAt to today. That one
 * change un-hides the post everywhere at the next build: /blog listing,
 * sitemap, llms.txt, RelatedPosts, search-engine submissions, and the
 * page route's notFound() gate.
 *
 * After running: review the diff, commit, and push. Vercel rebuilds and
 * the IndexNow workflow submits the new URL automatically.
 */
import fs from 'fs';
import path from 'path';

const slug = process.argv[2];
if (!slug) {
    console.error('Usage: npx tsx scripts/publish-post.ts <slug>');
    process.exit(1);
}

const registryPath = path.join(process.cwd(), 'src/lib/blog.ts');
const src = fs.readFileSync(registryPath, 'utf8');

// Locate the entry block for this slug: from the `{` that precedes
// `slug: '<slug>'` to its matching closing `}`.
const slugRe = new RegExp(`slug: ['"]${slug}['"]`);
const slugMatch = src.match(slugRe);
if (!slugMatch || slugMatch.index === undefined) {
    console.error(`❌ No registry entry found for slug "${slug}" in src/lib/blog.ts`);
    process.exit(1);
}

const openBrace = src.lastIndexOf('{', slugMatch.index);
let i = openBrace + 1;
let depth = 1;
while (i < src.length && depth > 0) {
    if (src[i] === '{') depth++;
    else if (src[i] === '}') depth--;
    i++;
}
const entry = src.slice(openBrace, i);

if (!/status:\s*['"]draft['"]/.test(entry)) {
    console.error(`❌ "${slug}" is not a draft (no status: 'draft' in its entry) — nothing to publish.`);
    process.exit(1);
}

const today = new Date().toISOString().split('T')[0];
const updatedEntry = entry
    .replace(/^\s*status:\s*['"]draft['"],?\s*\n/m, '')
    .replace(/(publishedAt:\s*)['"][^'"]*['"]/, `$1'${today}'`)
    .replace(/(updatedAt:\s*)['"][^'"]*['"]/, `$1'${today}'`);

fs.writeFileSync(registryPath, src.slice(0, openBrace) + updatedEntry + src.slice(i));

console.log(`✅ "${slug}" is now live in the registry (publishedAt/updatedAt set to ${today}).`);
console.log('Next: review the diff, then commit and push to deploy:');
console.log(`  git add src/lib/blog.ts && git commit -m "feat(blog): publish ${slug}" && git push`);
