# Blog Post Playbook (90+ SEO Score)

Use this guide whenever creating a new blog post. Every post must follow these patterns to hit a **90+ SEO score** — modeled after the Canva Alternatives post (95/100).

---

## 1. Draft Requirements

Save your markdown draft to `drafts/[slug]/`:

```
drafts/
└── my-post-slug/
    ├── my-post-slug.md          # Full article content
    └── my-post-seo-scorecard.md # Optional SEO audit
```

The draft **must** include at the top:
- **Title** (with year if evergreen, e.g. "… 2026")
- **Meta description** (150-160 chars, include primary keyword + a number)
- **URL slug** (e.g. `/blog/my-post-slug`)
- **Target keywords** (all variations)

---

## 2. Page File: `src/app/blog/[slug]/page.tsx`

### 2.1 Metadata Export (Required)

```tsx
import { postMetadata } from '@/lib/blog';

// Reads title/excerpt/dates from the post's blog.ts registry entry and emits
// the full tag set (title, description, canonical, og:*, twitter:*).
// Do NOT hand-write a metadata object — posts without their own openGraph
// silently inherit the homepage og:title.
export const metadata = postMetadata('your-slug');
```

> The registry entry in `src/lib/blog.ts` must exist first — `postMetadata` throws at build time if the slug is missing, which is your safety net.

### 2.2 PostShell Wrapper (Required)

Every post is wrapped in `<PostShell>` which provides:
- Newsreader serif headings + Roboto body text
- Hero section with category badge, read time, updated date
- Auto-injected `<LeadMagnetBox>` at the bottom

```tsx
<PostShell
    title="Your Title"
    description="Your description"
    category="Category"
    readTime="14 min read"
    updatedAt="2026-02-25"
>
    {/* article content */}
</PostShell>
```

### 2.3 JSON-LD Schema (Required: Article — Optional: FAQPage, HowTo)

Place `<script type="application/ld+json">` blocks inside PostShell, **before** the `<article>` tag.

**Always include Article schema:**
```tsx
<script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": "Your Title",
    "datePublished": "2026-02-25",
    "author": { "@type": "Organization", "name": "SideStackers" }
}) }} />
```

**Add FAQPage schema if the post has FAQ questions:**
```tsx
<script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
        {
            "@type": "Question",
            "name": "Your question?",
            "acceptedAnswer": { "@type": "Answer", "text": "Your answer." }
        }
    ]
}) }} />
```

**Add HowTo schema if the post has step-by-step instructions:**
```tsx
<script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
    "@context": "https://schema.org",
    "@type": "HowTo",
    "name": "How to Do Something",
    "step": [
        { "@type": "HowToStep", "name": "Step 1", "text": "Description" }
    ]
}) }} />
```

### 2.4 Article Content Structure

Wrap all content in:
```tsx
<article className="prose prose-lg prose-slate max-w-none">
    {/* content */}
</article>
```

### 2.5 UI Component Patterns

| Pattern | When to Use | Implementation |
|---|---|---|
| **Quick Answer Box** | Every post (above the fold) | `<div className="bg-sky-50 border-l-4 border-sky-500 p-6 my-8 rounded-r-lg">` |
| **Comparison Table** | Comparing tools/options | `<table>` with `hover:bg-slate-50 transition-colors duration-200` on `<tr>` |
| **Pro/Con Cards** | Showing advantages/disadvantages | 2-col grid: white card (cons) + `bg-slate-900` dark card (pros) |
| **FAQ Accordion** | FAQ sections (3+ questions) | Shadcn `<Accordion>` from `@/components/ui/accordion` |
| **Step Timeline** | Step-by-step guides | `border-l-2 border-slate-200` with absolute-positioned dark circle markers |
| **Related Resources** | Bottom of every post | 3-col `grid md:grid-cols-3 gap-4` of hoverable cards with `ArrowRight` icons |
| **Lead Magnet** | After ~60% of content | `<GetPaidKitPromo />` from `@/components/LeadMagnet/GetPaidKitPromo` |
| **Twitter CTA** | Optional engagement box | Dark `bg-slate-900` box with `Twitter` icon and CTA button |

### 2.6 Icon Policy

**Never use emojis** (❌, ✅, 💼, 🎁, etc.) in any component.

Use `lucide-react` SVG icons instead:
```tsx
import { AlertTriangle, CheckCircle2, ArrowRight, Twitter } from 'lucide-react';
```

Common replacements:
- ❌ → `<X className="w-4 h-4 text-red-500" />`
- ✅ → `<Check className="w-4 h-4 text-emerald-500" />`
- 💼 → `<Briefcase />`
- 🎁 → `<Gift />`

### 2.7 Internal Links & Affiliates

**Internal links** — use Next.js `<Link>`:
```tsx
import Link from 'next/link';
<Link href="/rates/graphic-designer">freelance rates</Link>
```

**Affiliate links** — use plain `<a>` with security attrs:
```tsx
<a href="https://on.contra.com/hwtMcj" target="_blank" rel="noopener noreferrer">Contra</a>
```

**Active affiliates:** Contra, Notion, Gumroad (Get Paid Kit)

---

## 3. OG Image: `opengraph-image.tsx`

Create `src/app/blog/[slug]/opengraph-image.tsx`:

```tsx
import { ImageResponse } from 'next/og';

export const runtime = 'edge';
export const alt = 'Your Post Title';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default async function Image() {
    return new ImageResponse(
        (
            // Use the SideStackers brand template:
            // - Gradient background (slate-50 → slate-100)
            // - Green decorative blurs
            // - Category badge (green pill)
            // - Large bold title
            // - Subtitle
            // - SideStackers logo + category footer
        ),
        { ...size }
    );
}
```

Reference `src/app/blog/freelance-rate-calculator-post/opengraph-image.tsx` for the exact template.

---

## 4. Blog Registry: `src/lib/blog.ts`

Add an entry to the `blogPosts` array:

```tsx
{
    slug: "your-slug",
    title: "Your Full Title",
    excerpt: "Your meta description.",
    category: "Category",
    readTime: "14 min read",
    publishedAt: "2026-02-25",
    updatedAt: "2026-02-25",
    author: "SideStackers Team"
}
```

> **Note:** `sitemap.xml` and `llms.txt` auto-generate from this array. No manual edits needed.

---

## 5. Pre-Publish Checklist

```
[ ] npm run build passes (zero errors)
[ ] Page renders correctly on localhost
[ ] JSON-LD schemas present (check page source)
[ ] OG image renders at 1200×630
[ ] Post appears on /blog listing page
[ ] Post appears in /sitemap.xml
[ ] All internal links resolve (no 404s)
[ ] All affiliate links tracked correctly
[ ] git commit && git push
```