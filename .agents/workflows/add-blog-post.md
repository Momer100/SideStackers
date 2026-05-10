---
description: How to manually add a new blog post to the SideStackers site
---

# Adding a New Blog Post to SideStackers

This guide walks you through creating a blog post **without AI**. Every post on the site follows the exact same 3-file pattern. If you can copy-paste and edit text, you can do this.

---

## Overview: What You Need to Create

Every blog post is exactly **3 things**:

| # | File | Purpose |
|---|------|---------|
| 1 | `src/app/blog/YOUR-SLUG/page.tsx` | The actual blog post content |
| 2 | `src/app/blog/YOUR-SLUG/opengraph-image.tsx` | The social sharing image (auto-generated) |
| 3 | One new entry in `src/lib/blog.ts` | Registers the post in the blog system |

That's it. No database, no CMS, no config files.

---

## Step 1: Create the Post Folder

Create a new folder under `src/app/blog/` with your URL slug:

```bash
mkdir src/app/blog/your-post-slug
```

**Slug rules:**
- All lowercase
- Words separated by hyphens
- No spaces, no special characters
- Example: `freelance-invoice-template`, `best-crm-tools`

---

## Step 2: Create `page.tsx` (The Blog Post)

Create `src/app/blog/your-post-slug/page.tsx`. Here's the **minimal working template** — copy this and fill in your content:

```tsx
import { Metadata } from 'next';
import Link from 'next/link';
import { PostShell } from '@/components/blog/post-shell';
import { Shield, ArrowRight } from 'lucide-react';

// SEO metadata — this controls Google results and browser tab title
export const metadata: Metadata = {
    title: 'Your Post Title Here (Include Year)',
    description: 'A 150-160 character description for Google search results.',
    alternates: {
        canonical: 'https://www.sidestackers.com/blog/your-post-slug',
    }
};

export default function YourPostName() {

    // FAQ data — used for both the FAQ section AND Google FAQ schema
    const faqs = [
        { question: "First FAQ question?", answer: "Answer here." },
        { question: "Second FAQ question?", answer: "Answer here." },
        // Add 8-12 FAQs for best SEO results
    ];

    // Article schema — helps Google understand the post
    const articleSchema = {
        "@context": "https://schema.org", "@type": "Article",
        "headline": "Your Post Title Here",
        "description": "Short description of the post.",
        "image": ["https://www.sidestackers.com/blog/your-post-slug/opengraph-image"],
        "author": { "@type": "Organization", "name": "SideStackers" },
        "publisher": { "@type": "Organization", "name": "SideStackers", "logo": { "@type": "ImageObject", "url": "https://www.sidestackers.com/sidestackers.png" } },
        "datePublished": "2026-04-25", "dateModified": "2026-04-25"
    };

    // FAQ schema — gives Google the FAQ rich snippet
    const faqSchema = {
        "@context": "https://schema.org", "@type": "FAQPage",
        "mainEntity": faqs.map(f => ({ "@type": "Question", "name": f.question, "acceptedAnswer": { "@type": "Answer", "text": f.answer } }))
    };

    return (
        <>
            {/* Schema markup — invisible to users, visible to Google */}
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

            {/* PostShell wraps your content with the standard blog layout */}
            <PostShell
                title="Your Post Title Here"
                description="A short subtitle/description shown under the title."
                category="Freelance Guides"
                readTime="15 min read"
                updatedAt="2026-04-25"
            >
                {/* ===== YOUR CONTENT STARTS HERE ===== */}

                <p>Opening paragraph — hook the reader immediately.</p>

                <p>Second paragraph with more context.</p>

                {/* --- QUICK ANSWER BOX --- */}
                <h2>Quick Answer</h2>
                <div className="bg-slate-50 border border-slate-200 rounded-xl p-6 my-6">
                    <ul className="space-y-1.5 text-sm text-slate-700 mb-0">
                        <li>✅ <strong>Key point one</strong></li>
                        <li>✅ <strong>Key point two</strong></li>
                        <li>✅ <strong>Key point three</strong></li>
                    </ul>
                </div>

                {/* --- E-E-A-T TRUST BLOCK --- */}
                <div className="bg-slate-900 text-slate-100 rounded-2xl p-6 border border-slate-700 my-8">
                    <div className="flex items-start gap-4">
                        <div className="bg-emerald-500/20 p-2.5 rounded-xl shrink-0"><Shield className="w-6 h-6 text-emerald-400" /></div>
                        <div>
                            <h2 className="text-lg font-bold text-white !mt-0 !mb-2">How We Researched This Guide</h2>
                            <p className="text-sm text-slate-300 !mt-0 !mb-0">Explain your research methodology here. Example: "Based on analysis of X sources, Y data points, over Z time period."</p>
                        </div>
                    </div>
                </div>

                <hr className="my-12 border-slate-200" />

                {/* --- MAIN CONTENT SECTIONS --- */}
                <h2>Your First Main Section</h2>
                <p>Content here. Use standard HTML: &lt;p&gt;, &lt;strong&gt;, &lt;ul&gt;, &lt;ol&gt;, etc.</p>

                {/* --- CALLOUT BOX (green) --- */}
                <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-4 text-sm my-3">
                    <strong>Pro tip:</strong> Use these green boxes for tips and key takeaways.
                </div>

                {/* --- COMPARISON TABLE --- */}
                <div className="overflow-x-auto my-6">
                    <table className="w-full text-sm border-collapse">
                        <thead>
                            <tr className="bg-slate-100">
                                <th className="text-left p-3 border border-slate-200">Feature</th>
                                <th className="text-left p-3 border border-slate-200">Option A</th>
                                <th className="text-left p-3 border border-slate-200">Option B</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td className="p-3 border border-slate-200">Price</td>
                                <td className="p-3 border border-slate-200">$10/mo</td>
                                <td className="p-3 border border-slate-200">$20/mo</td>
                            </tr>
                        </tbody>
                    </table>
                </div>

                <hr className="my-12 border-slate-200" />

                {/* --- CONTRA CTA (use on every post) --- */}
                <div className="bg-gradient-to-br from-slate-900 to-slate-800 text-white rounded-2xl p-8 my-8 text-center border border-slate-700">
                    <h3 className="text-2xl font-bold text-white mt-0 mb-4">CTA Headline Here</h3>
                    <p className="text-slate-300 md:px-12 text-lg">Description of the CTA. <a href="https://on.contra.com/hwtMcj" className="text-emerald-400 hover:text-emerald-300 underline underline-offset-4 font-semibold" target="_blank" rel="noopener noreferrer">Join Contra</a> &mdash; commission-free freelancing.</p>
                    <a href="https://on.contra.com/hwtMcj" className="inline-flex items-center gap-2 mt-4 bg-emerald-500 hover:bg-emerald-400 text-white font-semibold px-6 py-3 rounded-xl transition-colors" target="_blank" rel="noopener noreferrer">Join Contra Free (0% Fees) <ArrowRight className="w-4 h-4" /></a>
                </div>

                {/* --- FAQ SECTION --- */}
                <h2>Frequently Asked Questions</h2>
                <div className="space-y-4 my-8">
                    {faqs.map((faq, index) => (
                        <div key={index} className="bg-white border text-left border-slate-200 rounded-xl p-6 shadow-sm">
                            <h3 className="font-bold text-slate-900 mt-0 mb-2 text-lg">{faq.question}</h3>
                            <p className="text-sm text-slate-700 mb-0">{faq.answer}</p>
                        </div>
                    ))}
                </div>

                <hr className="my-12 border-slate-200" />

                {/* --- CLOSING --- */}
                <h2>Conclusion / Final Thoughts</h2>
                <div className="bg-slate-50 border border-slate-200 rounded-xl p-6 my-6">
                    <p className="text-slate-700 mt-0">Wrap-up paragraph summarizing key points.</p>
                    <ul className="space-y-1.5 text-sm text-slate-700 mb-0">
                        <li>✅ <strong>Takeaway 1</strong></li>
                        <li>✅ <strong>Takeaway 2</strong></li>
                        <li>✅ <strong>Takeaway 3</strong></li>
                    </ul>
                </div>

                {/* --- RELATED RESOURCES --- */}
                <h2>Related Resources</h2>
                <ul className="space-y-2 mb-8">
                    <li><Link href="/blog/graphic-design-rates" className="text-sky-600 hover:underline">Graphic Design Rates 2026</Link></li>
                    <li><Link href="/freelance-rate-calculator" className="text-sky-600 hover:underline">Freelance Rate Calculator</Link></li>
                </ul>

                {/* --- DISCLOSURE (required on every post with affiliate links) --- */}
                <p className="text-xs text-slate-500 italic mt-12 bg-slate-50 p-4 border border-slate-200 rounded-lg"><strong>Editorial Disclosure:</strong> This post contains affiliate links. If you sign up through our links, we may earn a commission at no extra cost to you. No platform paid for placement.</p>

                {/* ===== YOUR CONTENT ENDS HERE ===== */}
            </PostShell>
        </>
    );
}
```

### Key Rules for Content
- **No first-person claims** (Zero Lies policy): Don't write "I tested this" or "My experience shows." Use "Industry data shows" or "Research indicates."
- **Use `&apos;` for apostrophes** in JSX text (not `'`).
- **Use `&mdash;` for em dashes**, `&rarr;` for arrows, `&middot;` for dots.
- **Internal links**: Use `<Link href="/blog/slug">Text</Link>` (not `<a>`).
- **External links**: Use `<a href="..." target="_blank" rel="noopener noreferrer">`.

---

## Step 3: Create `opengraph-image.tsx` (Social Image)

Create `src/app/blog/your-post-slug/opengraph-image.tsx`. This auto-generates the image shown when the post is shared on social media.

```tsx
import { ImageResponse } from 'next/og';

export const runtime = 'edge';
export const alt = 'Your Post Title Here';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default async function Image() {
    return new ImageResponse(
        (
            <div style={{ height: '100%', width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', backgroundColor: '#0f172a', padding: '60px' }}>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center' }}>
                    <div style={{ fontSize: 28, color: '#34d399', fontWeight: 700, marginBottom: 16, letterSpacing: '0.05em' }}>
                        SIDESTACKERS.COM
                    </div>
                    <div style={{ fontSize: 52, fontWeight: 800, color: 'white', lineHeight: 1.2, marginBottom: 20, maxWidth: 900 }}>
                        Your Post Title Here
                    </div>
                    <div style={{ fontSize: 26, color: '#94a3b8', lineHeight: 1.4, maxWidth: 750 }}>
                        Subtitle or key selling point
                    </div>
                </div>
            </div>
        ),
        { ...size }
    );
}
```

**Only change:** The title text, subtitle text, and `alt` text at the top.

---

## Step 4: Register in `blog.ts`

Open `src/lib/blog.ts` and add a new entry at the **top** of the `blogPosts` array (line ~22):

```typescript
export const blogPosts: BlogPost[] = [
  {
    slug: 'your-post-slug',                    // Must match your folder name exactly
    title: 'Your Post Title Here',             // Same as in page.tsx metadata
    excerpt: 'A 1-2 sentence summary.',        // Shown on blog listing page
    category: 'Freelance Guides',              // Pick from existing categories
    readTime: '15 min read',                   // Estimate: ~250 words per minute
    publishedAt: '2026-04-25',                 // Today's date (YYYY-MM-DD)
    updatedAt: '2026-04-25',                   // Same as publishedAt initially
    author: 'SideStackers Editorial Team',     // Always use this
    status: 'draft',                           // Start as draft, remove when ready to publish
  },
  // ... existing posts below
```

### Available Categories
Use one of these existing categories (or add a new string):
`Design Tools`, `Copywriting`, `Freelance Rates`, `Marketing Platforms`, `Freelance Platforms`, `Email Marketing`, `Freelance Pricing`, `Web Development`, `Freelance Guides`, `Tools`, `SaaS`, `Design`, `Finance`

### Draft vs Published
- **`status: 'draft'`** → Post exists but is invisible on the site (blog listing, homepage, sitemap)
- **Remove `status: 'draft'`** (or set to `'published'`) → Post goes live everywhere
- **To publish later:** Just delete the `status: 'draft',` line and push

---

## Step 5: Test Locally

```bash
npm run build
```

If it says `Exit code: 0` — you're good. If there are errors, they'll tell you the exact line number.

**Common errors and fixes:**
| Error | Fix |
|-------|-----|
| `'` in text | Replace with `&apos;` |
| `"` in JSX attributes | Use `&quot;` or template literals |
| `<` or `>` in text | Use `&lt;` or `&gt;` |
| Missing closing tag | Every `<div>` needs `</div>`, every `<p>` needs `</p>` |
| Import not found | Check the import path at the top of the file |

---

## Step 6: Commit & Push

```bash
git add src/app/blog/your-post-slug/ src/lib/blog.ts
git commit -m "feat(blog): add your-post-slug post"
git push origin HEAD
```

---

## Quick Reference: UI Components You Can Copy-Paste

### Stat cards (dark)
```tsx
<div className="bg-slate-900 text-white rounded-xl p-5 text-center">
    <div className="text-3xl font-bold text-emerald-400">$5,000</div>
    <div className="text-sm text-slate-400 mt-1">Average Monthly Rate</div>
</div>
```

### Warning/caution box
```tsx
<div className="bg-amber-50 border border-amber-200 rounded-lg p-4 text-sm my-3">
    <strong>⚠️ Warning:</strong> Important caveat here.
</div>
```

### Info box (grey)
```tsx
<div className="text-xs text-slate-500 bg-slate-50 border border-slate-200 rounded-lg p-3 mb-3">
    <strong>Note:</strong> Additional context here.
</div>
```

### Card grid (2 columns)
```tsx
<div className="grid md:grid-cols-2 gap-4 my-6">
    <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm">
        <h4 className="font-bold text-slate-900 mt-0 mb-2">Card Title</h4>
        <p className="text-sm text-slate-700 mb-0">Card content.</p>
    </div>
    <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm">
        <h4 className="font-bold text-slate-900 mt-0 mb-2">Card Title</h4>
        <p className="text-sm text-slate-700 mb-0">Card content.</p>
    </div>
</div>
```

### Horizontal divider between sections
```tsx
<hr className="my-12 border-slate-200" />
```

---

## Checklist Before Publishing

- [ ] `page.tsx` has `metadata` with title, description, and canonical URL
- [ ] Article schema has correct title, dates, and image URL
- [ ] FAQ schema matches the FAQ section content
- [ ] PostShell props match the blog.ts entry
- [ ] `opengraph-image.tsx` has the correct title
- [ ] `blog.ts` has the new entry (slug matches folder name)
- [ ] No first-person claims (Zero Lies policy)
- [ ] `npm run build` passes with exit code 0
- [ ] Editorial disclosure at the bottom (if affiliate links used)
- [ ] Related resources section with 4-6 internal links

---

## Is It Easy?

**Yes, once you've done it once.** The pattern is identical for every post:

1. Copy an existing post's folder
2. Find-and-replace the title, slug, and content
3. Add entry to `blog.ts`
4. Build and push

The hardest part is writing the actual content — the technical setup is pure copy-paste. The whole technical process (excluding writing) takes about **10-15 minutes**.
