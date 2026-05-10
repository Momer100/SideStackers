const fs = require('fs');
const path = require('path');

const blogDir = path.join(__dirname, 'src', 'app', 'blog');
const dirs = fs.readdirSync(blogDir).filter(f => fs.statSync(path.join(blogDir, f)).isDirectory());

let updatedCount = 0;

for (const dir of dirs) {
    const pagePath = path.join(blogDir, dir, 'page.tsx');
    if (!fs.existsSync(pagePath)) continue;

    let content = fs.readFileSync(pagePath, 'utf8');
    let original = content;
    
    // Inject image and publisher into the schema if it defines "@type": "Article" or "@type": "BlogPosting"
    // Wait, the schema comes in various formats. Some use dangerouslySetInnerHTML={ __html: JSON.stringify({...}) }.
    // Others do `const blogSchema = { ... }`.
    
    // publisher string
    const publisherStr = `
  publisher: {
    '@type': 'Organization',
    name: 'SideStackers',
    logo: {
      '@type': 'ImageObject',
      url: 'https://www.sidestackers.com/sidestackers.png',
    },
  },`;

    const publisherJsonStr = `, "publisher": { "@type": "Organization", "name": "SideStackers", "logo": { "@type": "ImageObject", "url": "https://www.sidestackers.com/sidestackers.png" } }`;
    
    const imageProp = `  image: ['https://www.sidestackers.com/blog/${dir}/opengraph-image'],`;
    const imageJsonStr = `, "image": ["https://www.sidestackers.com/blog/${dir}/opengraph-image"]`;

    // CASE 1: JS object syntax (e.g. const blogSchema = { '@context': ... })
    // Look for: '@type': ['BlogPosting', 'Article'] or '@type': 'Article'
    if (content.match(/'@type':\s*(?:\[\s*'BlogPosting',\s*'Article'\s*\]|'Article')/)) {
        // If image not present in file (heuristic: check for image: or 'image': near it... actually just check if the file literally contains 'image:' or 'image': in the JS object... wait, it's safer to just regex replace specifically in the block)
        const typeRegex = /('@type':\s*(?:\[\s*'BlogPosting',\s*'Article'\s*\]|'Article')\s*,)/;
        if (!content.match(/image:\s*\[/)) {
            content = content.replace(typeRegex, `$1\n${imageProp}`);
        }
        if (!content.match(/publisher:\s*\{/)) {
            content = content.replace(typeRegex, `$1${publisherStr}`);
        }
    }
    // CASE 2: JSON.stringify inline
    else if (content.match(/"@type":\s*(?:"Article"|\["BlogPosting",\s*"Article"\])/)) {
        const typeRegexJson = /("@type":\s*(?:"Article"|\["BlogPosting",\s*"Article"\])[^}]*?)(?=\})/;
        // For JSON stringify, we can just insert before the closing brace of the main object if it doesn't have image
        const articleJsonMatch = content.match(/"@type":\s*(?:"Article"|\["BlogPosting",\s*"Article"\])/);
        
        let inArticleBlock = false;
        // Let's use a simpler replace: find the headline or author and insert it.
        const authorRegexJson = /("author":\s*\{\s*"@type":\s*"Organization",\s*"name":\s*"SideStackers"\s*\})/;
        if (content.match(authorRegexJson)) {
            if (!content.includes('"image"')) {
                content = content.replace(authorRegexJson, `$1${imageJsonStr}`);
            }
            if (!content.includes('"publisher"')) {
                content = content.replace(authorRegexJson, `$1${publisherJsonStr}`);
            }
        }
    }

    if (content !== original) {
        fs.writeFileSync(pagePath, content);
        console.log(`Updated: ${dir}`);
        updatedCount++;
    }
}
console.log(`Total updated: ${updatedCount}`);
