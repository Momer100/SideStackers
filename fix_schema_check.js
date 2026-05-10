const fs = require('fs');
const path = require('path');

const blogDir = path.join(__dirname, 'src', 'app', 'blog');
const dirs = fs.readdirSync(blogDir).filter(f => fs.statSync(path.join(blogDir, f)).isDirectory());

for (const dir of dirs) {
    const pagePath = path.join(blogDir, dir, 'page.tsx');
    if (!fs.existsSync(pagePath)) continue;

    let content = fs.readFileSync(pagePath, 'utf8');
    const hasImage = content.includes('"image"') || content.includes("'image'");
    
    // We only care about ones without image since originally only 4 had it
    if (!hasImage) {
        console.log(`STILL MISSING: ${dir}`);
    }
}
