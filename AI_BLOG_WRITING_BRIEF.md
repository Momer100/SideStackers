# SideStackers — AI Blog Writing Brief

> **Purpose:** Hand this entire document to any AI (ChatGPT, Claude, Gemini, etc.) along with your topic brief. It contains everything the AI needs to produce a publish-ready blog post for SideStackers.
>
> **Minimum SEO Score: 95/100** — Do not publish anything below this threshold.

---

## PART 1: YOUR POST BRIEF (Fill This In Per Post)

Copy this section, fill it in, and paste it at the **top** of your AI prompt:

```
TOPIC: [e.g., "Best CRM Tools for Freelancers"]
TARGET KEYWORD: [e.g., "best CRM for freelancers"]
SECONDARY KEYWORDS: [e.g., "freelance CRM", "CRM tools 2026", "client management software"]
SLUG: [e.g., "best-crm-for-freelancers"]
CATEGORY: [pick one: Design Tools | Copywriting | Freelance Rates | Marketing Platforms | Freelance Platforms | Email Marketing | Freelance Pricing | Web Development | Freelance Guides | Tools | SaaS | Design | Finance]
SEARCH INTENT: [Informational / Commercial / Transactional]
WORD COUNT TARGET: [3,000-5,000 words]
ANGLE: [e.g., "Comparison guide with pricing tables" or "Practical step-by-step guide"]
WHAT MAKES THIS POST BETTER THAN WHAT'S RANKING: [e.g., "Include actual pricing tables, decision flowchart, and migration guides — competitors only have generic listicles"]
COMPETITOR TOP 3 URLs: [paste 3 URLs currently ranking for target keyword]
CONTRA CTA ANGLE: [how to tie Contra into this topic, e.g., "Freelancers using CRMs can find clients on Contra (0% fees)"]
```

---

## PART 2: EDITORIAL POLICY — ZERO LIES

This is the **most critical section**. Every claim in the post must be defensible.

### Absolute Rules

| Rule | ❌ Never Write | ✅ Write Instead |
|------|---------------|-----------------|
| No first-person ownership | "I tested 15 tools over 3 years" | "This guide compares 15 tools based on published data" |
| No fake personas | "Sarah Chen, a designer earning $12K/month" | "Brand identity specialists typically earn $8K-12K/month" |
| No fabricated statistics | "73% of freelancers prefer…" | "Industry surveys consistently show that freelancers prefer…" |
| No fake experience claims | "After helping 40+ clients onboard…" | "Common onboarding patterns across the industry suggest…" |
| No unverifiable specifics | "This increased conversions by 142%" | "Implementations like this commonly improve conversion rates" |
| No "I only recommend tools I use" | "I personally use and recommend…" | "Based on published reviews and user feedback…" |

### Allowed Language

- "Industry data shows…" / "Published reports indicate…"
- "Designers in this niche typically earn…"
- "Based on analysis of [X] sources…"
- "Verified freelancer surveys suggest…"
- Composite examples clearly labeled: *"These examples are composite profiles based on patterns observed across multiple [X] in each specialty."*

### Verification Grep

After writing, run this command to catch violations:

```bash
grep -nP "\b(I've|I |my |mine|I'm|I tested|I used|I recommend|I built|I helped|I analyzed)\b" page.tsx
```

Matches in FAQ questions (reader-perspective like "Should **I** include pricing?") and quoted templates ("**I** respond within 24 hours") are acceptable. **Authorial first-person claims are not.**

---

## PART 3: VOICE & TONE

### Writing Style

- **Objective editorial voice** — like a well-researched buying guide from Wirecutter or NerdWallet
- **Confident but not arrogant** — state facts directly, don't hedge excessively
- **Data-driven** — every section should include specific numbers (prices, percentages, timelines)
- **Actionable** — tell the reader exactly what to do, not just what to think
- **Scannable** — short paragraphs (max 4 lines), heavy use of bullet lists, bold key terms

### Sentence Rules

- Average sentence length: **≤ 18 words**
- No paragraph longer than **4 lines**
- Use **lists** for 3+ related items (never write them in paragraph form)
- **Bold** key takeaways and important terms
- Use `&mdash;` for em dashes, `&rarr;` for arrows, `&middot;` for mid-dots, `&apos;` for apostrophes

### Tone Calibration

| ❌ Too casual | ✅ Right tone | ❌ Too corporate |
|--------------|--------------|-----------------|
| "This tool is fire 🔥" | "This tool excels at automation" | "Pursuant to our analysis methodology..." |
| "You guys need this" | "This solves a specific pain point" | "One may wish to consider..." |
| "Honestly, just use Contra" | "Contra charges 0% fees, making it the most cost-effective option" | "The aforementioned platform merits consideration" |

---

## PART 4: MANDATORY POST STRUCTURE

Every post **must** include these sections in this order. No exceptions.

### Critical Rules

- **Never skip heading levels.** H2 → H3 → H4 is correct. H2 → H4 (skipping H3) is invalid HTML and an SEO penalty.
- **Do NOT add newsletter signups or lead magnets.** `PostShell` auto-injects a `<LeadMagnetBox />` at the bottom of every post. Adding another one will create a duplicate.
- **Use today's date** for `datePublished`, `publishedAt`, `updatedAt`, and `dateModified` in all three files.
- **Calculate readTime:** Word count ÷ 250 = minutes, round up. Example: 4,000 words = "16 min read".

### Section Order

```
1. OPENING (2-3 paragraphs)
   - First sentence answers the query directly
   - Include target keyword in first 100 words
   - Promise specific outcome ("This guide compares X, includes Y, and shows Z")

2. QUICK ANSWER BOX
   - Scannable summary of the key takeaways
   - ✅ checkmarks for recommendations
   - Jump link to detailed section: [Jump to comparison →](#section-id)

3. E-E-A-T TRUST BLOCK (dark card)
   - "How We Researched This Guide"
   - Explain methodology: what sources, how many data points, time period
   - End with: "No platform paid for placement."

4. MAIN CONTENT (the meat — this varies by post type)
   - H2 sections for major topics
   - H3 for subtopics within each H2
   - Every major claim needs proof (stat, example, comparison)
   - Use comparison tables, card grids, callout boxes liberally
   - Include "What to copy" or "Key takeaway" boxes after major sections

5. COMPARISON TABLE (if applicable)
   - Side-by-side feature/pricing matrix
   - Highlight the recommended option with bg-emerald-50

6. CONTRA CTA (1 large dark block)
   - Positioned AFTER the main content, BEFORE the FAQ
   - Tailored to the post topic (not generic)
   - Always include: "0% fees", comparison to Upwork/Fiverr 20% fees
   - Link: https://on.contra.com/hwtMcj
   - Real examples of tailored CTAs:
     * Jira post: "Find Clients Who Value Speed Over Jira Jargon"
     * Beehiiv post: "Building a newsletter? Get paid to write for others too."
     * Design rates post: "Find design clients without paying 20% platform fees"

7. FAQ SECTION (8-12 questions)
   - Questions should be real search queries (check Google's "People Also Ask")
   - Answers: 2-4 sentences each, specific, mention numbers
   - These also power the FAQPage schema (rich snippets in Google)

8. CLOSING SECTION
   - Summary of key points in a box with ✅ checkmarks
   - Final persuasive paragraph

9. RELATED RESOURCES (4-6 internal links)
   - Link to relevant existing posts on sidestackers.com

10. EDITORIAL DISCLOSURE
    - Required on every post with affiliate links
    - Template: "This post contains affiliate links. If you sign up through our links, we may earn a commission at no extra cost to you. [Data source disclaimer]. No platform paid for placement."
```

---

## PART 5: SEO SCORING RUBRIC (Target: 95+/100)

Score the post against this rubric before submitting. **Do not publish below 95.**

### A. Pre-Writing Research (30 pts, need 28+)

| Item | Points | Check |
|------|--------|-------|
| Top 3 Google results are 12+ months old or generic | 3 | |
| Content quality gap identified (competitors lack data/examples) | 3 | |
| Original data angle (survey, analysis of 50+ data points, case study) | 8 | |
| Primary search intent defined + 4 core questions identified | 4 | |
| 2+ unique value assets committed (tables, templates, calculators, infographics) | 6 | |
| Competitor gaps documented (missing examples, outdated stats, no visuals) | 6 | |

### B. Content Engineering (30 pts, need 28+)

| Item | Points | Check |
|------|--------|-------|
| First sentence answers the query directly | 2 | |
| Specific outcome promised in intro | 2 | |
| H1: primary keyword + year + power word + under 60 chars (power words: Best, Complete, Ultimate, Proven, Free, Real, What Works, With Data, Step-by-Step) | 4 | |
| Every major claim has 1+ proof point (stat, screenshot, example) | 4 | |
| 1+ original data point (not just citing others) | 4 | |
| 5-12 practical, doable actionable steps | 3 | |
| Downloadable asset or template included (a comparison table, template section, or step-by-step guide embedded in the post counts) | 3 | |
| E-E-A-T signals: research methodology block + author credentials | 4 | |
| Readability: ≤18-word sentences, no paragraph >4 lines, bold key terms | 4 | |

### C. Visuals & Engagement (10 pts, need 9+)

| Item | Points | Check |
|------|--------|-------|
| 2+ value visuals (comparison tables, charts, before/after) | 4 | |
| OG image (1200x630) with title and brand colors | 1 | |
| Alt text on images with keyword | 1 | |
| 1+ interactive element (calculator, quiz, table, video) | 2 | |
| Jump links for long sections | 2 | |

### D. On-Page SEO (20 pts, need 19+)

| Item | Points | Check |
|------|--------|-------|
| Title tag: keyword + year + power word + under 60 chars | 4 | |
| Meta description: keyword + benefit + CTA + 120-160 chars | 4 | |
| URL slug: 3-6 words, keyword-rich, no stop words | 2 | |
| Primary keyword in H1 and first 100 words | 2 | |
| Secondary keywords in H2s | 1 | |
| LSI keywords throughout | 1 | |
| 3-5 internal links TO related posts | 2 | |
| 2-3 authoritative external source citations | 3 | |
| Canonical URL set | 1 | |

### E. Technical SEO (10 pts, need 10)

| Item | Points | Check |
|------|--------|-------|
| Article schema with headline, dates, image, author, publisher | 4 | |
| FAQPage schema with 8-12 questions | 4 | |
| Canonical URL in metadata | 1 | |
| OG image generated dynamically | 1 | |

**TOTAL: ___/100 (Must be 95+ to publish)**

---

## PART 6: TSX OUTPUT FORMAT

The AI must output valid Next.js TSX. Here is the exact template:

### File 1: `src/app/blog/YOUR-SLUG/page.tsx`

```tsx
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { blogPosts, postMetadata } from '@/lib/blog';
import { PostShell } from '@/components/blog/post-shell';
import { Shield, ArrowRight } from 'lucide-react';

// Pulls title/description/canonical/openGraph/twitter from the blog.ts registry
// entry — the registry is the single source of truth. NEVER write a manual
// metadata object; without postMetadata the post inherits the homepage og:title.
export const metadata = postMetadata('YOUR-SLUG');

// Function name = PascalCase slug + "Post". Example: beehiiv-alternatives → BeehiivAlternativesPost
export default function YourSlugPost() {
    // Draft gate: while the registry entry has status: 'draft', the URL 404s.
    // Leave this in permanently — it deactivates itself once the status line
    // is removed (npx tsx scripts/publish-post.ts YOUR-SLUG).
    if (blogPosts.find(p => p.slug === 'YOUR-SLUG')?.status === 'draft') notFound();

    const faqs = [
        { question: "FAQ question 1?", answer: "Answer 1." },
        { question: "FAQ question 2?", answer: "Answer 2." },
        // 8-12 FAQs total
    ];

    const articleSchema = {
        "@context": "https://schema.org", "@type": "Article",
        "headline": "EXACT SAME AS TITLE TAG",
        "description": "SAME AS META DESCRIPTION",
        "image": ["https://www.sidestackers.com/blog/YOUR-SLUG/opengraph-image"],
        "author": { "@type": "Organization", "name": "SideStackers" },
        "publisher": { "@type": "Organization", "name": "SideStackers", "logo": { "@type": "ImageObject", "url": "https://www.sidestackers.com/sidestackers.png" } },
        "datePublished": "YYYY-MM-DD", "dateModified": "YYYY-MM-DD"
    };

    const faqSchema = {
        "@context": "https://schema.org", "@type": "FAQPage",
        "mainEntity": faqs.map(f => ({ "@type": "Question", "name": f.question, "acceptedAnswer": { "@type": "Answer", "text": f.answer } }))
    };

    return (
        <>
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
            <PostShell
                title="EXACT SAME AS TITLE TAG"
                description="SAME AS META DESCRIPTION"
                category="CATEGORY FROM BRIEF"
                readTime="X min read"
                updatedAt="YYYY-MM-DD"
                slug="YOUR-SLUG"
            >
                {/* ALL CONTENT GOES HERE — SEE STRUCTURE IN PART 4 */}
            </PostShell>
        </>
    );
}
```

### File 2: `src/app/blog/YOUR-SLUG/opengraph-image.tsx`

> ⚠️ **CRITICAL:** Every `<div>` inside `ImageResponse` **MUST** have `display: 'flex'` in its style. Without it, the OG image renders as a blank black rectangle. This is the #1 AI mistake with OG images.

```tsx
import { ImageResponse } from 'next/og';

export const runtime = 'edge';
export const alt = 'YOUR POST TITLE';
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
                        YOUR POST TITLE
                    </div>
                    <div style={{ fontSize: 26, color: '#94a3b8', lineHeight: 1.4, maxWidth: 750 }}>
                        SUBTITLE OR KEY SELLING POINT
                    </div>
                </div>
            </div>
        ),
        { ...size }
    );
}
```

### File 3: Entry in `src/lib/blog.ts`

Add at the **top** of the `blogPosts` array:

```typescript
{
    slug: 'YOUR-SLUG',                         // Must match folder name exactly
    title: 'EXACT SAME AS TITLE TAG',
    excerpt: 'SAME AS META DESCRIPTION',
    category: 'CATEGORY',
    readTime: 'X min read',                    // word count ÷ 250, rounded up
    publishedAt: 'YYYY-MM-DD',                 // today's date
    updatedAt: 'YYYY-MM-DD',                   // today's date
    author: 'SideStackers Editorial Team',      // always this, never change
    status: 'draft',                            // keep until publish day
},
```

> **Draft pipeline:** posts built ahead of schedule keep `status: 'draft'` — this hides them from /blog, the sitemap, llms.txt, Keep Reading, search submissions, AND (via the page gate above) 404s the URL. To flip one live: `npx tsx scripts/publish-post.ts YOUR-SLUG` (removes the status line, sets both dates to today), then commit + push.

### Static Images (Optional)

If the post needs images beyond the OG image (flowcharts, screenshots, infographics):

1. Place them in `public/images/blog/YOUR-SLUG/`
2. Add `import Image from 'next/image';` to the imports
3. Use: `<Image src="/images/blog/YOUR-SLUG/filename.png" alt="descriptive alt text with keyword" width={800} height={450} className="w-full h-auto !my-0" />`

---

## PART 7: TSX SYNTAX RULES

JSX is strict. The AI must follow these rules or the code won't compile:

| Character | In Plain Text | In JSX |
|-----------|---------------|--------|
| Apostrophe | can't | can`&apos;`t |
| Em dash | — | `&mdash;` |
| Right arrow | → | `&rarr;` |
| Mid dot | · | `&middot;` |
| Ampersand | & | `&amp;` (or just `&` inside `{' string '}`) |
| Quote in text | "word" | `&quot;word&quot;` |
| Less than | < | `&lt;` |
| Greater than | > | `&gt;` |

### Link Rules

- **Internal links:** `<Link href="/blog/slug" className="text-sky-600 hover:underline">Text</Link>`
- **External links:** `<a href="https://..." className="text-sky-600 hover:underline" target="_blank" rel="noopener noreferrer">Text</a>`
- **Contra affiliate link:** Always use `https://on.contra.com/hwtMcj`

### Common Errors

| Error | Fix |
|-------|-----|
| Bare apostrophe in text | Replace `'` with `&apos;` |
| Missing closing tag | Every `<div>` needs `</div>` |
| `class=` instead of `className=` | Always use `className` in JSX |
| `style="..."` instead of `style={{...}}` | Always use double curlies for inline styles |
| `for=` instead of `htmlFor=` | JSX uses `htmlFor` |

---

## PART 8: UI COMPONENT LIBRARY

Use these exact patterns for consistent visual design across all posts.

### Quick Answer Box
```tsx
<h2 id="quick-answer">Quick Answer</h2>
<div className="bg-slate-50 border border-slate-200 rounded-xl p-6 my-6">
    <div className="grid md:grid-cols-2 gap-6">
        <div>
            <h4 className="font-bold text-slate-900 mt-0 mb-3">When to choose X:</h4>
            <ul className="space-y-1.5 text-sm text-slate-700 mb-0">
                <li>✅ <strong>Point one</strong> — detail</li>
                <li>✅ <strong>Point two</strong> — detail</li>
            </ul>
        </div>
        <div>
            <h4 className="font-bold text-slate-900 mt-0 mb-3">When NOT to choose X:</h4>
            <ul className="space-y-1.5 text-sm text-slate-700 mb-0">
                <li>❌ <strong>Point one</strong> — detail</li>
                <li>❌ <strong>Point two</strong> — detail</li>
            </ul>
        </div>
    </div>
</div>
```

### E-E-A-T Trust Block
```tsx
<div className="bg-slate-900 text-slate-100 rounded-2xl p-6 border border-slate-700 my-8">
    <div className="flex items-start gap-4">
        <div className="bg-emerald-500/20 p-2.5 rounded-xl shrink-0"><Shield className="w-6 h-6 text-emerald-400" /></div>
        <div>
            <h2 className="text-lg font-bold text-white !mt-0 !mb-2">How We Researched This Guide</h2>
            <p className="text-sm text-slate-300 !mt-0 !mb-0">METHODOLOGY HERE. End with: No platform paid for placement.</p>
        </div>
    </div>
</div>
```

### Comparison Table
```tsx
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
            <tr className="bg-emerald-50">{/* Highlight recommended row */}
                <td className="p-3 border border-slate-200">Price</td>
                <td className="p-3 border border-slate-200 font-bold text-emerald-700">$0/mo ✅</td>
                <td className="p-3 border border-slate-200">$49/mo</td>
            </tr>
        </tbody>
    </table>
</div>
```

### Green Callout (Tips/Takeaways)
```tsx
<div className="bg-emerald-50 border border-emerald-200 rounded-lg p-4 text-sm my-3">
    <strong>Key takeaway:</strong> Summary here.
</div>
```

### Warning Box
```tsx
<div className="bg-amber-50 border border-amber-200 rounded-lg p-4 text-sm my-3">
    <strong>⚠️ Warning:</strong> Caveat here.
</div>
```

### Info/Note Box
```tsx
<div className="text-xs text-slate-500 bg-slate-50 border border-slate-200 rounded-lg p-3 mb-3">
    <strong>Note:</strong> Context here.
</div>
```

### Card Grid (2-column)
```tsx
<div className="grid md:grid-cols-2 gap-4 my-6">
    <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm">
        <h4 className="font-bold text-slate-900 mt-0 mb-2">Title</h4>
        <p className="text-sm text-slate-700 mb-0">Content.</p>
    </div>
</div>
```

### Stat Cards (Dark)
```tsx
<div className="grid md:grid-cols-3 gap-4 my-6">
    <div className="bg-slate-900 text-white rounded-xl p-5 text-center">
        <div className="text-3xl font-bold text-emerald-400">$5,000</div>
        <div className="text-sm text-slate-400 mt-1">Average Monthly Rate</div>
    </div>
</div>
```

### Contra CTA Block
```tsx
<div className="bg-gradient-to-br from-slate-900 to-slate-800 text-white rounded-2xl p-8 my-8 text-center border border-slate-700">
    <h3 className="text-2xl font-bold text-white mt-0 mb-4">CTA HEADLINE TAILORED TO POST TOPIC</h3>
    <p className="text-slate-300 md:px-12 text-lg">Description. <a href="https://on.contra.com/hwtMcj" className="text-emerald-400 hover:text-emerald-300 underline underline-offset-4 font-semibold" target="_blank" rel="noopener noreferrer">Join Contra</a> &mdash; the commission-free freelance platform. Unlike Upwork (20% fees) or Fiverr (20% fees), Contra charges <strong>$0 in fees</strong>.</p>
    <a href="https://on.contra.com/hwtMcj" className="inline-flex items-center gap-2 mt-4 bg-emerald-500 hover:bg-emerald-400 text-white font-semibold px-6 py-3 rounded-xl transition-colors" target="_blank" rel="noopener noreferrer">Join Contra Free (0% Fees) <ArrowRight className="w-4 h-4" /></a>
</div>
```

### FAQ Section
```tsx
<h2>FAQ</h2>
<div className="space-y-4 my-8">
    {faqs.map((faq, index) => (
        <div key={index} className="bg-white border text-left border-slate-200 rounded-xl p-6 shadow-sm">
            <h3 className="font-bold text-slate-900 mt-0 mb-2 text-lg">{faq.question}</h3>
            <p className="text-sm text-slate-700 mb-0">{faq.answer}</p>
        </div>
    ))}
</div>
```

### Related Resources
```tsx
<h2>Related Resources</h2>
<ul className="space-y-2 mb-8">
    <li><Link href="/blog/SLUG" className="text-sky-600 hover:underline">Title</Link></li>
</ul>
```

### Editorial Disclosure
```tsx
<p className="text-xs text-slate-500 italic mt-12 bg-slate-50 p-4 border border-slate-200 rounded-lg"><strong>Editorial Disclosure:</strong> This post contains affiliate links. If you sign up through our links, we may earn a commission at no extra cost to you. [DATA SOURCE DISCLAIMER]. No platform paid for placement.</p>
```

### Section Dividers
```tsx
<hr className="my-12 border-slate-200" />
```

---

## PART 9: INTERNAL LINKING REFERENCE

When writing the "Related Resources" section, link to existing posts on the site. Here are current categories:

**Freelance Rates:** graphic-design-rates, copywriter-rates, web-developer-rates, virtual-assistant-rates, photographer-rates, ux-designer-rates, seo-specialist-rates, social-media-manager-rates, video-editing-rates

**Platform Comparisons:** beehiiv-alternatives, convertkit-alternatives, mailchimp-alternatives, substack-alternatives, jira-alternatives, basecamp-alternatives, adobe-illustrator-alternatives, free-canva-alternatives, canva-vs-adobe, upwork-fiverr-freelancer-comparison, beehiiv-vs-substack, beehiiv-review

**Freelance Guides:** freelance-proposal-template, freelance-contract-template, client-onboarding-checklist, copywriting-portfolio-examples, graphic-design-portfolio-examples, best-freelance-writing-platforms, website-copywriting-examples, best-email-marketing-examples

**Tools:** freelance-rate-calculator (not in /blog, use /freelance-rate-calculator), freelance-rate-calculator-post, web-development-project-ideas

Choose 4-6 related posts. Prioritize posts in the same category, then adjacent categories.

---

## PART 10: PRE-PUBLISH QA CHECKLIST

Before accepting the AI's output, verify every item:

### Content Quality
- [ ] First sentence directly answers the search query
- [ ] Target keyword appears in first 100 words
- [ ] Every major claim has a proof point (not fabricated)
- [ ] Zero first-person claims (run the grep command from Part 2)
- [ ] No fabricated personas, statistics, or experiences
- [ ] Composite examples clearly labeled with disclaimers
- [ ] 3,000+ words of substantive content

### Technical Accuracy
- [ ] `page.tsx` compiles without errors (`npm run build`)
- [ ] All `&apos;` and `&mdash;` entities used correctly (no bare apostrophes)
- [ ] All `<div>` tags properly closed
- [ ] Internal links use `<Link href="...">`, external use `<a href="..." target="_blank" rel="noopener noreferrer">`
- [ ] Contra link is exactly `https://on.contra.com/hwtMcj`

### SEO Structure
- [ ] `metadata` title = schema headline = PostShell title (all identical)
- [ ] `metadata` description matches schema description
- [ ] Canonical URL is correct
- [ ] Article schema has `image` array pointing to OG image
- [ ] FAQ schema maps all FAQ questions
- [ ] `blog.ts` entry slug matches folder name exactly
- [ ] OG image has correct title text

### Section Completeness
- [ ] Opening paragraphs (2-3)
- [ ] Quick Answer box
- [ ] E-E-A-T trust block ("How We Researched This Guide")
- [ ] Main content with H2/H3 hierarchy
- [ ] At least 1 comparison table
- [ ] Contra CTA block (dark, with affiliate link)
- [ ] FAQ section (8-12 questions)
- [ ] Closing summary box with ✅ takeaways
- [ ] Related Resources (4-6 internal links)
- [ ] Editorial Disclosure

### Final Score
- [ ] SEO rubric score is **95+/100**
- [ ] `npm run build` exits 0
- [ ] Zero Lies grep returns no authorial first-person violations

---

## HOW TO USE THIS DOCUMENT

1. **Fill in Part 1** (the brief) with your topic details
2. **Copy this entire document** and paste it into your AI chat
3. **Tell the AI:** "Using the brief and rules in this document, write the complete `page.tsx`, `opengraph-image.tsx`, and `blog.ts` entry for this post. Output each file separately with the correct filename."
4. **Review the output** against the Part 10 QA checklist
5. **Run `npm run build`** to verify it compiles
6. **Commit and push** when ready

**Estimated time:** ~30 minutes (AI generates draft in 2-5 min, you review for 20-25 min)
