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

    const publisherJsonStr = `, "publisher": { "@type": "Organization", "name": "SideStackers", "logo": { "@type": "ImageObject", "url": "https://www.sidestackers.com/sidestackers.png" } }`;
    const imageJsonStr = `, "image": ["https://www.sidestackers.com/blog/${dir}/opengraph-image"]`;

    // CASE 2 extended: JSON.stringify inline - check for "@type": "Article" or "@type": "BlogPosting"
    if (content.match(/"@type":\s*"Article"/) || content.match(/"@type":\s*"BlogPosting"/)) {
       // A common pattern is inserting right before the closing brace of the main object 
       // or right after "author": {...}
       
       const authorPattern1 = /("author":\s*\{\s*"@type":\s*"Organization",\s*"name":\s*"SideStackers"\s*\})/;
       const authorPattern2 = /("author":\s*\{\s*"@type":\s*"Person",\s*"name":\s*"Momer"\s*\})/;
       const authorPattern3 = /("author":\s*\{\s*"@type":\s*"Organization",\s*"name":\s*"SideStackers Team"\s*\})/;
       
       let matchedAuthor = content.match(authorPattern1) || content.match(authorPattern2) || content.match(authorPattern3);
       
       if (matchedAuthor) {
          if (!content.includes('"image"')) {
                content = content.replace(matchedAuthor[1], `${matchedAuthor[1]}${imageJsonStr}`);
          }
          if (!content.includes('"publisher"')) {
                content = content.replace(matchedAuthor[1], `${matchedAuthor[1]}${publisherJsonStr}`);
          }
       } else {
           // fallback: if author not matched but we find "Article", replace right before "datePublished"
           const datePubPattern = /("datePublished":\s*"[^"]+")/;
           if (content.match(datePubPattern)) {
               let replacement = "$1";
               if (!content.includes('"image"')) {
                   replacement = `${imageJsonStr.slice(2)}, ` + replacement; // remove leading `, ` from image
               }
               // Wait slice 2 means `"image": ...`
               content = content.replace(datePubPattern, replacement);
               
               // and publisher after dateModified or author
               const endBlock = /(\}\s*\)\s*\}\s*\}\s*\/>)/;
               // ... actually let's just log what we couldn't match easily
           }
       }
    }

    if (content !== original) {
        fs.writeFileSync(pagePath, content);
        console.log(`Updated 2: ${dir}`);
        updatedCount++;
    }
}
console.log(`Total updated in pass 2: ${updatedCount}`);
