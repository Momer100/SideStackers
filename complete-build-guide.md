# SideStackers Blog - Complete Build Guide (Phase by Phase)

**Last Updated:** November 24, 2025
**Goal:** Build SideStackers blog from scratch with Next.js, fully SEO-optimized
**Approach:** 7 phases, each testable before moving to next

---

## **PROJECT OVERVIEW**

### **What We're Building:**
- Next.js 14+ blog with App Router
- 3 blog posts (freelance rate calculator, Upwork vs Fiverr, writing platforms)
- Free calculator tool
- Newsletter signup (Beehiiv)
- Fully SEO-optimized (server-rendered, sitemap, meta tags)
- Affiliate links ready

### **Tech Stack:**
- **Framework:** Next.js 14+ (App Router)
- **Styling:** Tailwind CSS
- **Deployment:** Vercel
- **Domain:** sidestackers.com

---

---

## **PHASE 1: PROJECT SETUP & BASIC STRUCTURE**

### **Goal:** Create Next.js project with basic structure working

### **What AI Should Do:**

```
Create a new Next.js 14 project with the following:

PROJECT SETUP:
- Initialize: npx create-next-app@latest sidestackers
- Use App Router (not Pages Router)
- Use TypeScript
- Use Tailwind CSS
- Use ESLint

FOLDER STRUCTURE:
sidestackers/
├── app/
│   ├── layout.tsx (root layout)
│   ├── page.tsx (homepage)
│   ├── globals.css (global styles)
│   └── favicon.ico
├── components/
│   ├── Header.tsx
│   └── Footer.tsx
├── public/
│   └── (static assets)
├── package.json
├── tailwind.config.ts
└── next.config.js

REQUIREMENTS:
- Remove default Next.js boilerplate
- Set up basic responsive layout (header, main, footer)
- Use Tailwind for all styling
- No client-side rendering yet (all Server Components)
```

### **Deliverables (Phase 1):**

**1. app/layout.tsx**
```typescript
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "SideStackers",
  description: "Build multiple income streams",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${inter.className} min-h-screen flex flex-col`}>
        <Header />
        <main className="flex-grow">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
```

**2. app/page.tsx (Simple homepage for now)**
```typescript
export default function HomePage() {
  return (
    <div className="container mx-auto px-4 py-16">
      <h1 className="text-4xl font-bold mb-4">
        Calculate Freelance Rates & Find Best Platforms
      </h1>
      <p className="text-xl text-gray-600">
        Real strategies for earning $500-$5K/month
      </p>
    </div>
  );
}
```

**3. components/Header.tsx**
```typescript
import Link from "next/link";

export default function Header() {
  return (
    <header className="bg-white border-b border-gray-200">
      <nav className="container mx-auto px-4 py-4 flex justify-between items-center">
        <Link href="/" className="text-2xl font-bold text-gray-900">
          SideStackers
        </Link>
        <div className="flex gap-6">
          <Link href="/blog" className="text-gray-600 hover:text-gray-900">
            Blog
          </Link>
          <Link href="/calculator" className="text-gray-600 hover:text-gray-900">
            Calculator
          </Link>
        </div>
      </nav>
    </header>
  );
}
```

**4. components/Footer.tsx**
```typescript
export default function Footer() {
  return (
    <footer className="bg-gray-50 border-t border-gray-200 mt-auto">
      <div className="container mx-auto px-4 py-8">
        <p className="text-center text-gray-600">
          © 2025 SideStackers. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
```

### **Test Phase 1:**
```bash
npm run dev
# Visit http://localhost:3000
# Should see: Header, homepage content, footer
# Navigation links should be visible (even if pages don't exist yet)
```

**✅ Phase 1 Complete When:**
- Site loads without errors
- Header and footer visible
- Basic styling works
- Server-side rendering confirmed (view page source shows HTML content)

---

---

## **PHASE 2: BLOG STRUCTURE & ROUTING**

### **Goal:** Set up blog routing with dynamic pages

### **What AI Should Do:**

```
Create blog structure with dynamic routing:

FOLDER STRUCTURE:
app/
├── blog/
│   ├── page.tsx (blog list page)
│   └── [slug]/
│       └── page.tsx (individual blog post)
├── data/
│   └── blog-posts.ts (blog post data)

REQUIREMENTS:
- Create blog list page showing all 3 posts
- Create dynamic route for individual posts
- Store blog post content in separate data file
- Each post should have: title, slug, date, description, content
- Use Next.js metadata for SEO
```

### **Deliverables (Phase 2):**

**1. app/data/blog-posts.ts**
```typescript
export interface BlogPost {
  slug: string;
  title: string;
  description: string;
  date: string;
  keywords: string[];
  content: string;
}

export const blogPosts: BlogPost[] = [
  {
    slug: "freelance-rate-calculator",
    title: "Freelance Rate Calculator: What Should You REALLY Charge Clients in 2025?",
    description: "Stop underpricing yourself. Use our free calculator to determine what you should charge based on your income goals, expenses, and time.",
    date: "2025-11-17",
    keywords: ["freelance rate calculator", "calculate freelance rate"],
    content: `
# Freelance Rate Calculator: What Should You REALLY Charge?

Most freelancers underprice by 40-60%. Here's how to calculate your real rate...

## Why Most Freelancers Underprice

[Content here - we'll add full content in Phase 4]
    `,
  },
  {
    slug: "upwork-vs-fiverr",
    title: "Upwork vs Fiverr vs Freelancer: Which Platform Pays the Most in 2025?",
    description: "Compare Upwork, Fiverr, and Freelancer for freelancers: platform fees, payment speed, pros & cons, real earning potential.",
    date: "2025-11-17",
    keywords: ["upwork vs fiverr", "fiverr vs upwork"],
    content: `
# Upwork vs Fiverr vs Freelancer: Which Pays the Most?

Platform comparison with real data...

[Content here - we'll add in Phase 4]
    `,
  },
  {
    slug: "freelance-writing-platforms",
    title: "Best Freelance Writing Platforms 2025: Where Writers Actually Earn Money",
    description: "Find the best freelance writing platforms in 2025. Compare Upwork, Fiverr, Medium, Contently, and 10+ others.",
    date: "2025-11-17",
    keywords: ["freelance writing platforms", "online freelance platforms"],
    content: `
# Best Freelance Writing Platforms 2025

Where writers actually make money...

[Content here - we'll add in Phase 4]
    `,
  },
];
```

**2. app/blog/page.tsx (Blog list)**
```typescript
import Link from "next/link";
import { blogPosts } from "@/app/data/blog-posts";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Blog - SideStackers",
  description: "Freelance tips, platform comparisons, and earning strategies",
};

export default function BlogPage() {
  return (
    <div className="container mx-auto px-4 py-16">
      <h1 className="text-4xl font-bold mb-8">Blog</h1>
      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {blogPosts.map((post) => (
          <Link
            key={post.slug}
            href={`/blog/${post.slug}`}
            className="border border-gray-200 rounded-lg p-6 hover:border-gray-400 transition"
          >
            <h2 className="text-2xl font-bold mb-2">{post.title}</h2>
            <p className="text-gray-600 mb-4">{post.description}</p>
            <span className="text-sm text-gray-500">{post.date}</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
```

**3. app/blog/[slug]/page.tsx (Individual post)**
```typescript
import { blogPosts } from "@/app/data/blog-posts";
import { notFound } from "next/navigation";
import type { Metadata } from "next";

export async function generateStaticParams() {
  return blogPosts.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const post = blogPosts.find((p) => p.slug === params.slug);
  
  if (!post) {
    return {};
  }

  return {
    title: post.title,
    description: post.description,
    keywords: post.keywords,
  };
}

export default function BlogPostPage({
  params,
}: {
  params: { slug: string };
}) {
  const post = blogPosts.find((p) => p.slug === params.slug);

  if (!post) {
    notFound();
  }

  return (
    <article className="container mx-auto px-4 py-16 max-w-3xl">
      <h1 className="text-4xl font-bold mb-4">{post.title}</h1>
      <p className="text-gray-600 mb-8">{post.date}</p>
      <div className="prose prose-lg max-w-none">
        {post.content}
      </div>
    </article>
  );
}
```

### **Test Phase 2:**
```bash
npm run dev
# Visit http://localhost:3000/blog
# Should see: List of 3 blog posts
# Click any post
# Should see: Individual blog post page with title, date, content
```

**✅ Phase 2 Complete When:**
- /blog page shows all 3 posts
- Each post link works
- Individual post pages load
- URLs are clean (e.g., /blog/upwork-vs-fiverr)
- Metadata appears in page source

---

---

## **PHASE 3: SEO OPTIMIZATION (Sitemap, Robots, Meta Tags)**

### **Goal:** Full SEO setup for Google indexing

### **What AI Should Do:**

```
Add complete SEO optimization:

FILES TO CREATE:
- app/sitemap.ts (XML sitemap)
- app/robots.ts (robots.txt)
- Update app/layout.tsx with full metadata
- Update blog post metadata with Open Graph

REQUIREMENTS:
- Sitemap should include: homepage, blog, all blog posts, calculator
- Robots.txt should allow all crawling
- Add Open Graph images metadata
- Add Twitter card metadata
- Set canonical URLs
```

### **Deliverables (Phase 3):**

**1. app/sitemap.ts**
```typescript
import { MetadataRoute } from "next";
import { blogPosts } from "@/app/data/blog-posts";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://sidestackers.com";

  const blogUrls = blogPosts.map((post) => ({
    url: `${baseUrl}/blog/${post.slug}`,
    lastModified: new Date(post.date),
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  return [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 1.0,
    },
    {
      url: `${baseUrl}/blog`,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/calculator`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.9,
    },
    ...blogUrls,
  ];
}
```

**2. app/robots.ts**
```typescript
import { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/api/", "/_next/"],
    },
    sitemap: "https://sidestackers.com/sitemap.xml",
  };
}
```

**3. Update app/layout.tsx (Full SEO)**
```typescript
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL("https://sidestackers.com"),
  title: {
    default: "SideStackers - Calculate Freelance Rates & Find Best Platforms",
    template: "%s | SideStackers",
  },
  description:
    "Calculate what you should charge, compare Upwork vs Fiverr, and find the best freelance platforms. Real strategies for earning $500-$5K/month.",
  keywords: [
    "freelance rate calculator",
    "upwork vs fiverr",
    "freelance writing platforms",
    "calculate freelance rate",
    "freelance income tracker",
  ],
  authors: [{ name: "SideStackers" }],
  creator: "SideStackers",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://sidestackers.com",
    title: "SideStackers - Build Multiple Income Streams",
    description:
      "Calculate freelance rates, compare platforms, and find where to earn more",
    siteName: "SideStackers",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "SideStackers",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "SideStackers",
    description: "Calculate rates & find platforms",
    images: ["/twitter-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.NodeNode;
}) {
  return (
    <html lang="en">
      <body className={`${inter.className} min-h-screen flex flex-col`}>
        <Header />
        <main className="flex-grow">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
```

**4. Update app/blog/[slug]/page.tsx (Add Open Graph)**
```typescript
// Add to generateMetadata function:
export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const post = blogPosts.find((p) => p.slug === params.slug);
  
  if (!post) {
    return {};
  }

  return {
    title: post.title,
    description: post.description,
    keywords: post.keywords,
    openGraph: {
      type: "article",
      url: `https://sidestackers.com/blog/${params.slug}`,
      title: post.title,
      description: post.description,
      publishedTime: post.date,
      authors: ["SideStackers"],
      images: [
        {
          url: `/blog/${params.slug}/og-image.png`,
          width: 1200,
          height: 630,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.description,
      images: [`/blog/${params.slug}/twitter-image.png`],
    },
  };
}
```

### **Test Phase 3:**
```bash
npm run dev
# Visit http://localhost:3000/sitemap.xml
# Should see: XML sitemap with all URLs
# Visit http://localhost:3000/robots.txt
# Should see: Robots directives
# View page source of any page
# Should see: Full meta tags in <head>
```

**✅ Phase 3 Complete When:**
- /sitemap.xml loads and shows all pages
- /robots.txt loads
- Meta tags visible in page source
- Open Graph tags present
- Twitter card tags present

---

---

## **PHASE 4: BLOG CONTENT (Full 3 Posts)**

### **Goal:** Add complete blog post content

### **What AI Should Do:**

```
Update app/data/blog-posts.ts with full content for all 3 posts:

POST 1: Freelance Rate Calculator
- 2,000-3,000 words
- Include: Why freelancers underprice, step-by-step calculation, examples
- Add internal links to calculator page
- Include affiliate links (Upwork, FreshBooks, Grammarly)

POST 2: Upwork vs Fiverr
- 2,000-3,000 words
- Include: Platform comparison table, fees, pros/cons, earning potential
- Add internal links to calculator and post #3
- Include affiliate links (Upwork, Contra)

POST 3: Best Freelance Writing Platforms
- 2,000-3,000 words
- Include: List of 10+ platforms, rates, how to get started
- Add internal links to calculator and post #2
- Include affiliate links (Upwork, Grammarly, Medium)

FORMATTING:
- Use Markdown format
- Include proper headings (##, ###)
- Add lists where appropriate
- Include comparison tables
- Add affiliate disclosure at end
```

### **Deliverables (Phase 4):**

I'll provide you the complete content structure, but AI should write full 2,000+ word posts.

**Content Structure for Post #1:**
```markdown
# Freelance Rate Calculator: What Should You REALLY Charge?

Most freelancers underprice by 40-60%. Here's the exact formula...

## Why Most Freelancers Underprice

[300 words on problem]

## The Real Cost of Underpricing

[300 words on impact]

## Step-by-Step: Calculate Your Rate

### Step 1: Determine Your Target Income
[200 words]

### Step 2: Calculate Your Expenses
[200 words]

### Step 3: Estimate Billable Hours
[200 words]

### Step 4: Apply the Formula
[200 words]

## Real Examples

### Example 1: Freelance Writer
[150 words]

### Example 2: Web Developer
[150 words]

## Common Mistakes to Avoid

[300 words]

## Next Steps

Use our [free calculator](/calculator) to determine your rate.

For more guidance, read our comparison of [Upwork vs Fiverr](/blog/upwork-vs-fiverr).

---

**Affiliate Disclosure:** SideStackers may earn a commission if you 
sign up for services through our affiliate links...
```

### **Test Phase 4:**
```bash
npm run dev
# Visit each blog post
# Should see: Full 2,000+ word content
# Internal links should work
# Content should be well-formatted
```

**✅ Phase 4 Complete When:**
- All 3 posts have 2,000+ words
- Content is well-formatted
- Internal links work
- Affiliate links present
- Disclosure included

---

---

## **PHASE 5: CALCULATOR TOOL**

### **Goal:** Build working freelance rate calculator

### **What AI Should Do:**

```
Create calculator tool:

FILE: app/calculator/page.tsx

REQUIREMENTS:
- Interactive calculator (needs 'use client')
- Inputs: Target annual income, monthly expenses, billable hours/week
- Output: Hourly rate, project rate estimates
- Clean UI with Tailwind
- Mobile responsive
- Add meta tags for SEO
```

### **Deliverables (Phase 5):**

**app/calculator/page.tsx**
```typescript
"use client";

import { useState } from "react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Freelance Rate Calculator - Calculate What You Should Charge",
  description: "Free calculator to determine your freelance rate based on income goals, expenses, and billable hours.",
};

export default function CalculatorPage() {
  const [targetIncome, setTargetIncome] = useState(60000);
  const [monthlyExpenses, setMonthlyExpenses] = useState(3000);
  const [billableHours, setBillableHours] = useState(30);

  // Calculate hourly rate
  const annualExpenses = monthlyExpenses * 12;
  const totalNeeded = targetIncome + annualExpenses;
  const weeksPerYear = 48; // Account for 4 weeks vacation
  const totalBillableHours = billableHours * weeksPerYear;
  const hourlyRate = Math.ceil(totalNeeded / totalBillableHours);

  return (
    <div className="container mx-auto px-4 py-16 max-w-4xl">
      <h1 className="text-4xl font-bold mb-8">
        Freelance Rate Calculator
      </h1>
      
      <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
        <div className="space-y-6">
          <div>
            <label className="block text-sm font-medium mb-2">
              Target Annual Income
            </label>
            <input
              type="number"
              value={targetIncome}
              onChange={(e) => setTargetIncome(Number(e.target.value))}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">
              Monthly Expenses
            </label>
            <input
              type="number"
              value={monthlyExpenses}
              onChange={(e) => setMonthlyExpenses(Number(e.target.value))}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">
              Billable Hours per Week
            </label>
            <input
              type="number"
              value={billableHours}
              onChange={(e) => setBillableHours(Number(e.target.value))}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg"
            />
          </div>
        </div>
      </div>

      <div className="bg-blue-50 rounded-lg p-8">
        <h2 className="text-2xl font-bold mb-4">Your Results</h2>
        <div className="text-center">
          <p className="text-5xl font-bold text-blue-600 mb-2">
            ${hourlyRate}/hr
          </p>
          <p className="text-gray-600">Recommended Hourly Rate</p>
        </div>
      </div>

      <div className="mt-8 prose prose-lg max-w-none">
        <h2>How to Use This Calculator</h2>
        <p>
          Enter your target annual income, monthly expenses, and billable 
          hours per week. The calculator shows your recommended hourly rate.
        </p>
        
        <p>
          For more guidance, read our guide on{" "}
          <a href="/blog/freelance-rate-calculator">calculating freelance rates</a>.
        </p>
      </div>
    </div>
  );
}
```

### **Test Phase 5:**
```bash
npm run dev
# Visit http://localhost:3000/calculator
# Should see: Working calculator
# Change inputs
# Should see: Results update in real-time
# Check mobile responsiveness
```

**✅ Phase 5 Complete When:**
- Calculator loads and works
- Inputs update results in real-time
- Mobile responsive
- Links to blog post work

---

---

## **PHASE 6: NEWSLETTER SIGNUP (Beehiiv)**

### **Goal:** Add Beehiiv newsletter signup form

### **What AI Should Do:**

```
Add newsletter signup component:

FILE: components/NewsletterForm.tsx

REQUIREMENTS:
- 'use client' component
- Email input field
- Submit to Beehiiv API
- Success/error messages
- Add to homepage and footer
```

### **Deliverables (Phase 6):**

**components/NewsletterForm.tsx**
```typescript
"use client";

import { useState } from "react";

export default function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("loading");

    try {
      const response = await fetch("https://api.beehiiv.com/v2/publications/YOUR_PUB_ID/subscriptions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: "Bearer YOUR_API_KEY",
        },
        body: JSON.stringify({ email }),
      });

      if (response.ok) {
        setStatus("success");
        setEmail("");
      } else {
        setStatus("error");
      }
    } catch (error) {
      setStatus("error");
    }
  }

  return (
    <div className="bg-blue-50 rounded-lg p-8">
      <h3 className="text-2xl font-bold mb-4">Get Freelance Tips</h3>
      <p className="text-gray-600 mb-4">
        Weekly strategies for earning more as a freelancer
      </p>
      
      <form onSubmit={handleSubmit} className="flex gap-2">
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="your@email.com"
          required
          className="flex-1 px-4 py-2 border border-gray-300 rounded-lg"
        />
        <button
          type="submit"
          disabled={status === "loading"}
          className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50"
        >
          {status === "loading" ? "..." : "Subscribe"}
        </button>
      </form>

      {status === "success" && (
        <p className="text-green-600 mt-2">✓ Success! Check your email.</p>
      )}
      {status === "error" && (
        <p className="text-red-600 mt-2">Error. Please try again.</p>
      )}
    </div>
  );
}
```

**Update app/page.tsx (Add to homepage)**
```typescript
import NewsletterForm from "@/components/NewsletterForm";

export default function HomePage() {
  return (
    <div className="container mx-auto px-4 py-16">
      {/* Existing content */}
      
      <div className="mt-16">
        <NewsletterForm />
      </div>
    </div>
  );
}
```

### **Test Phase 6:**
```bash
npm run dev
# Visit homepage
# Should see: Newsletter form
# Enter email and submit
# Should see: Success/error message
# Check Beehiiv dashboard for new subscriber
```

**✅ Phase 6 Complete When:**
- Form appears on homepage
- Email submission works
- Success/error messages show
- Beehiiv receives submissions

---

---

## **PHASE 7: FINAL POLISH & DEPLOYMENT**

### **Goal:** Deploy to Vercel with custom domain

### **What AI Should Do:**

```
Final deployment steps:

1. Update all URLs to production domain
2. Add favicon and Open Graph images
3. Create vercel.json config
4. Deploy to Vercel
5. Connect custom domain
6. Test production build
```

### **Deliverables (Phase 7):**

**1. public/favicon.ico**
- Create simple favicon (32x32px)

**2. public/og-image.png**
- Create Open Graph image (1200x630px)
- Simple design with "SideStackers" text

**3. vercel.json**
```json
{
  "redirects": [
    {
      "source": "/side-stackers",
      "destination": "/",
      "permanent": true
    }
  ]
}
```

**4. Deploy Commands:**
```bash
# Build locally to test
npm run build

# Deploy to Vercel
vercel --prod

# Connect custom domain in Vercel dashboard
# Add DNS records:
# A record: @ → 76.76.21.21
# CNAME record: www → cname.vercel-dns.com
```

### **Test Phase 7:**
```bash
# After deployment
# Visit https://sidestackers.com
# Should see: Production site
# Test all pages
# Verify sitemap.xml works
# Check Google Search Console
```

**✅ Phase 7 Complete When:**
- Site deployed to Vercel
- Custom domain connected
- All pages load
- Sitemap accessible
- Google Search Console verified

---

---

## **PHASE-BY-PHASE CHECKLIST**

### **Tell Your AI This Exact Order:**

**Phase 1:** "Do Phase 1 from the build guide"
- Wait for completion
- Test: npm run dev, check header/footer/homepage
- Confirm: ✅ Working before moving on

**Phase 2:** "Do Phase 2 from the build guide"
- Wait for completion
- Test: /blog shows posts, individual posts load
- Confirm: ✅ Working before moving on

**Phase 3:** "Do Phase 3 from the build guide"
- Wait for completion
- Test: /sitemap.xml and /robots.txt load
- Confirm: ✅ Working before moving on

**Phase 4:** "Do Phase 4 from the build guide"
- Wait for completion
- Test: All blog posts have full content
- Confirm: ✅ Working before moving on

**Phase 5:** "Do Phase 5 from the build guide"
- Wait for completion
- Test: /calculator works, inputs update results
- Confirm: ✅ Working before moving on

**Phase 6:** "Do Phase 6 from the build guide"
- Wait for completion
- Test: Newsletter form submits successfully
- Confirm: ✅ Working before moving on

**Phase 7:** "Do Phase 7 from the build guide"
- Wait for completion
- Test: Production site loads at sidestackers.com
- Confirm: ✅ All done!

---

---

## **FINAL ARCHITECTURE**

```
sidestackers/
├── app/
│   ├── layout.tsx (root layout with SEO)
│   ├── page.tsx (homepage with newsletter)
│   ├── globals.css
│   ├── sitemap.ts
│   ├── robots.ts
│   ├── blog/
│   │   ├── page.tsx (blog list)
│   │   └── [slug]/
│   │       └── page.tsx (individual posts)
│   ├── calculator/
│   │   └── page.tsx (calculator tool)
│   └── data/
│       └── blog-posts.ts (blog content)
├── components/
│   ├── Header.tsx
│   ├── Footer.tsx
│   └── NewsletterForm.tsx
├── public/
│   ├── favicon.ico
│   ├── og-image.png
│   └── twitter-image.png
├── package.json
├── tailwind.config.ts
├── next.config.js
└── vercel.json
```

---

## **EXPECTED TIMELINE**

| Phase | Time | Complexity |
|-------|------|------------|
| Phase 1 | 30 min | Easy |
| Phase 2 | 45 min | Easy |
| Phase 3 | 30 min | Medium |
| Phase 4 | 2 hours | Easy (writing) |
| Phase 5 | 1 hour | Medium |
| Phase 6 | 30 min | Easy |
| Phase 7 | 30 min | Easy |
| **TOTAL** | **5-6 hours** | - |

---

**You're ready! Start with Phase 1 and work through each phase systematically. Test after each phase before moving forward.** 🚀
