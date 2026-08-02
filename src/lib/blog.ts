// Blog post utilities for consistent formatting and data management

import type { Metadata } from 'next';

export interface BlogPost {
  title: string;
  slug: string;
  excerpt: string;
  category: "Design Tools" | "Copywriting" | "Freelance Rates" | "Marketing Platforms" | "Freelance Platforms" | "Email Marketing" | "Freelance Pricing" | "Web Development" | "Freelance Guides" | "Tools" | "SaaS" | "Design" | "Finance" | string;
  readTime: string;
  publishedAt: string;
  updatedAt: string;
  author: string;
  status?: 'draft' | 'published';
}

/** Returns only published posts (drafts filtered out). Use this for all public-facing listings. */
export const getPublishedPosts = (): BlogPost[] =>
  blogPosts.filter(post => post.status !== 'draft');

/**
 * Complete per-post Metadata from the registry — single source of truth.
 * Emits title, description, canonical, openGraph (article) and twitter tags so
 * posts never inherit the homepage og:title from the root layout.
 * The og:image comes from each post's opengraph-image.tsx automatically.
 */
export function postMetadata(slug: string): Metadata {
  const post = blogPosts.find(p => p.slug === slug);
  if (!post) {
    throw new Error(`postMetadata: no blog.ts registry entry for slug "${slug}"`);
  }
  const url = `https://www.sidestackers.com/blog/${post.slug}`;
  return {
    title: { absolute: post.title },
    description: post.excerpt,
    alternates: { canonical: url },
    openGraph: {
      title: post.title,
      description: post.excerpt,
      url,
      siteName: 'SideStackers',
      type: 'article',
      publishedTime: post.publishedAt,
      modifiedTime: post.updatedAt,
    },
    twitter: {
      card: 'summary_large_image',
      title: post.title,
      description: post.excerpt,
    },
  };
}

const defaultPublishDate = '2026-01-16';
const getTodayIsoDate = (): string => new Date().toISOString().split('T')[0];

const rawBlogPosts: BlogPost[] = [
  {
    slug: 'cold-email-subject-lines',
    title: 'Cold Email Subject Lines 2026: 30 That Get Opened (Real Data)',
    excerpt: '30 proven cold email subject line formulas plus the 2026 data on length, personalization, and format that drive opens. Built for freelancers landing clients.',
    category: 'Freelance Guides',
    readTime: '13 min read',
    publishedAt: '2026-07-24',
    updatedAt: '2026-07-24',
    author: 'SideStackers Editorial Team',
    status: 'draft',
  },
  {
    slug: 'how-to-make-money-as-a-college-student',
    title: 'How to Make Money as a College Student in 2026: 15 Realistic Ways (Honest Earnings)',
    excerpt: '15 realistic ways for college students to make money in 2026 with honest earnings data, plus the financial aid and tax rules most guides skip. Online and campus options.',
    category: 'Finance',
    readTime: '16 min read',
    publishedAt: '2026-07-24',
    updatedAt: '2026-07-24',
    author: 'SideStackers Editorial Team',
    status: 'draft',
  },
  {
    slug: 'side-hustles-for-women',
    title: 'Side Hustles for Women 2026: 12 Realistic Options (With Honest Earnings)',
    excerpt: '12 realistic side hustles for women with honest earnings data, how to start each, and who they suit. Covers freelance writing, VA work, design, UGC, and more.',
    category: 'Finance',
    readTime: '15 min read',
    publishedAt: '2026-07-24',
    updatedAt: '2026-07-24',
    author: 'SideStackers Editorial Team',
    status: 'draft',
  },
  {
    slug: 'how-to-become-a-freelance-writer',
    title: 'How to Become a Freelance Writer in 2026 (No Experience Needed): The Realistic Path',
    excerpt: 'How to become a freelance writer with no experience: choose a niche, build samples, set rates, and land your first client. Real 2026 earnings data and a step-by-step path.',
    category: 'Freelance Guides',
    readTime: '16 min read',
    publishedAt: '2026-07-24',
    updatedAt: '2026-07-24',
    author: 'SideStackers Editorial Team',
    status: 'draft',
  },
  {
    slug: 'hostinger-coupon',
    title: 'Hostinger Coupon & Discount 2026: How to Get the Lowest Price (No Code Needed)',
    excerpt: "How to get Hostinger's lowest price in 2026 — the discount applies automatically, no coupon code needed. Honest guide for first-time users, students, and renewals.",
    category: 'Tools & Tech',
    readTime: '14 min read',
    publishedAt: '2026-07-24',
    updatedAt: '2026-07-24',
    author: 'SideStackers Editorial Team',
    status: 'draft',
  },
  {
    slug: 'hostinger-vs-godaddy',
    title: 'Hostinger vs GoDaddy 2026: Which Is Better? (Third-Party Test Data)',
    excerpt: 'Hostinger vs GoDaddy compared with third-party test data: 289ms vs 487ms TTFB, the GoDaddy SSL renewal trap, 3-year true cost, and which host wins for your site.',
    category: 'Tools & Tech',
    readTime: '16 min read',
    publishedAt: '2026-07-24',
    updatedAt: '2026-07-24',
    author: 'SideStackers Editorial Team',
    status: 'draft',
  },
  {
    slug: 'hostinger-vs-bluehost',
    title: 'Hostinger vs Bluehost 2026: Which Is Better? (Conflicting Test Data Explained)',
    excerpt: 'Hostinger vs Bluehost compared using multiple independent test sources. Honest breakdown of conflicting speed data, CDN differences, pricing, and which host fits your audience.',
    category: 'Tools & Tech',
    readTime: '16 min read',
    publishedAt: '2026-07-24',
    updatedAt: '2026-07-24',
    author: 'SideStackers Editorial Team',
    status: 'draft',
  },
  {
    slug: 'remote-side-hustles',
    title: 'Remote Side Hustles 2026: 15 Ways to Make Money From Home (Honest Earnings)',
    excerpt: '15 realistic remote side hustles for 2026 with honest earnings data, from freelance writing and virtual assistance to affiliate marketing and digital products. Work from home.',
    category: 'Finance',
    readTime: '17 min read',
    publishedAt: '2026-07-24',
    updatedAt: '2026-07-24',
    author: 'SideStackers Editorial Team',
    status: 'draft',
  },
  {
    slug: 'secret-websites-to-make-money',
    title: 'Secret Websites to Make Money in 2026: 15 Legit Platforms (Honest Earnings)',
    excerpt: '15 legitimate lesser-known websites to make money online in 2026, with honest earnings for each, scam warning signs, and what actually scales beyond platform work.',
    category: 'Finance',
    readTime: '16 min read',
    publishedAt: '2026-07-24',
    updatedAt: '2026-07-24',
    author: 'SideStackers Editorial Team',
    status: 'draft',
  },
  {
    slug: 'how-to-start-freelancing-with-no-experience',
    title: "How to Start Freelancing With No Experience in 2026: The Complete Beginner's Guide",
    excerpt: 'How to start freelancing with no experience: choose a skill, build spec work, set rates, and land your first client in 2-8 weeks. Honest timelines and a 30-day plan.',
    category: 'Freelance Guides',
    readTime: '18 min read',
    publishedAt: '2026-07-24',
    updatedAt: '2026-07-24',
    author: 'SideStackers Editorial Team',
    status: 'draft',
  },
  {
    slug: 'best-web-hosting-for-beginners',
    title: 'Best Web Hosting for Beginners 2026: Tested & Compared (Freelancers & Bloggers)',
    excerpt: 'The best web hosting for beginners in 2026 compared: Hostinger, SiteGround, Bluehost and more, with real test data, honest pricing, and clear picks by situation.',
    category: 'Tools & Tech',
    readTime: '16 min read',
    publishedAt: '2026-07-24',
    updatedAt: '2026-07-24',
    author: 'SideStackers Editorial Team',
  },
  {
    slug: 'business-directory-website-make-money',
    title: 'How to Make Money With a Business Directory Website in 2026 (7 Revenue Models)',
    excerpt: 'How business directory websites make money in 2026: 7 revenue models, realistic earnings ($100–$50,000+/month), profitable niches, startup costs, and a step-by-step build guide.',
    category: 'Finance',
    readTime: '15 min read',
    publishedAt: '2026-07-24',
    updatedAt: '2026-07-24',
    author: 'SideStackers Editorial Team',
  },
  {
    slug: 'cold-email-templates',
    title: 'Cold Email Templates for Freelancers 2026: 9 Templates That Land Clients (Real Data)',
    excerpt: '9 proven cold email templates for freelancers, plus 2026 benchmark data on reply rates, follow-ups, and personalization. Copy, adapt, and land clients.',
    category: 'Freelance Guides',
    readTime: '15 min read',
    publishedAt: '2026-07-19',
    updatedAt: '2026-07-19',
    author: 'SideStackers Editorial Team',
  },
  {
    slug: 'hostinger-vs-hostgator',
    title: 'Hostinger vs HostGator 2026: Which Is Better? (Test Data)',
    excerpt: 'Hostinger vs HostGator compared with independent test data: 271ms vs 545ms TTFB, 9x faster New York load times, pricing with renewals, and honest verdicts.',
    category: 'Tools & Tech',
    readTime: '14 min read',
    publishedAt: '2026-07-11',
    updatedAt: '2026-07-11',
    author: 'SideStackers Editorial Team',
    status: 'draft',
  },
  {
    slug: 'hostinger-vs-siteground',
    title: 'Hostinger vs SiteGround 2026: Best for Freelancers?',
    excerpt: 'Hostinger vs SiteGround for freelancers: $2.99 vs $3.99 entry pricing, renewal traps, staging, support, and which host fits your own site vs client work.',
    category: 'Tools & Tech',
    readTime: '14 min read',
    publishedAt: '2026-07-11',
    updatedAt: '2026-07-11',
    author: 'SideStackers Editorial Team',
    status: 'published',
  },
  {
    slug: 'how-to-make-money-with-a-website',
    title: 'How to Make Money with a Website: 12 Real Methods (2026)',
    excerpt: '12 real ways to make money with a website in 2026: display ads ($15-55 RPM), affiliate marketing, services, and more. Published data, honest timelines.',
    category: 'Finance',
    readTime: '16 min read',
    publishedAt: '2026-07-10',
    updatedAt: '2026-07-10',
    author: 'SideStackers Editorial Team',
  },
  {
    slug: 'hostinger-review',
    title: 'Hostinger Review 2026: Is Hostinger Good? (Real Test Data)',
    excerpt: 'Hostinger review with real test data: 99.99% uptime, 223ms global TTFB, $2.99 pricing, renewal warnings, and who should (and should not) use it in 2026.',
    category: 'Tools & Tech',
    readTime: '17 min read',
    publishedAt: '2026-07-06',
    updatedAt: '2026-07-06',
    author: 'SideStackers Editorial Team',
  },
  {
    slug: 'hostinger-vs-namecheap',
    title: 'Hostinger vs Namecheap 2026: Which Is Better? (Data From Real Tests)',
    excerpt: 'Hostinger vs Namecheap compared with real speed data, 4-year pricing breakdowns, domain transfer costs, and the hybrid setup recommended by Reddit. USA audience.',
    category: 'Tools & Tech',
    readTime: '15 min read',
    publishedAt: '2026-07-06',
    updatedAt: '2026-07-06',
    author: 'SideStackers',
  },
  {
    slug: 'how-to-make-money-fast',
    title: 'How to Make Money Fast in 2026: 12 Proven Methods (Online & Offline)',
    excerpt: '12 legitimate ways to make money fast — freelancing, rideshare, dog walking, surveys, affiliate marketing, and more. Realistic earnings data and step-by-step guides.',
    category: 'Finance',
    readTime: '18 min read',
    publishedAt: '2026-05-10',
    updatedAt: '2026-05-10',
    author: 'SideStackers Editorial Team',
  },
  {
    slug: 'graphic-design-portfolio-examples',
    title: 'Graphic Design Portfolio Examples 2026: 15 Portfolios That Land Clients',
    excerpt: '15 graphic design portfolio examples from designers earning $3K-30K/month. Case study breakdowns, platform comparisons, and step-by-step portfolio building guide.',
    category: 'Design',
    readTime: '30 min read',
    publishedAt: '2026-05-10',
    updatedAt: '2026-05-10',
    author: 'SideStackers Editorial Team',
  },

  {
    slug: 'convertkit-alternatives',
    title: 'ConvertKit Alternatives 2026: 8 Better Options for Email Marketing',
    excerpt: '8 ConvertKit alternatives compared: Beehiiv, MailerLite, ActiveCampaign, Mailchimp, Drip, AWeber, GetResponse, Brevo. Pricing, migration guides, and ROI data.',
    category: 'Email Marketing',
    readTime: '28 min read',
    publishedAt: '2026-04-2',
    updatedAt: '2026-04-28',
    author: 'SideStackers Editorial Team',
  },
  {
    slug: 'beehiiv-alternatives',
    title: 'Beehiiv Alternatives 2026: 7 Options Compared (With Pricing & ROI)',
    excerpt: '7 Beehiiv alternatives compared: Substack, ConvertKit, Ghost, MailerLite, Buttondown. Pricing tables, migration guides, and ROI calculations for newsletter creators.',
    category: 'Email Marketing',
    readTime: '26 min read',
    publishedAt: '2026-04-22',
    updatedAt: '2026-04-22',
    author: 'SideStackers Editorial Team',
  },
  {
    slug: 'client-onboarding-checklist',
    title: 'Client Onboarding Checklist: Free Template + Process (2026)',
    excerpt: 'Complete client onboarding checklist with free Notion template. Step-by-step process: discovery, proposal, contract, kickoff, delivery. Prevents scope creep and payment disputes.',
    category: 'Freelance Guides',
    readTime: '22 min read',
    publishedAt: '2026-04-20',
    updatedAt: '2026-04-20',
    author: 'SideStackers Editorial Team'
  },

  {
    slug: 'jira-alternatives',
    title: 'Best Jira Alternatives 2026: 9 Better Options (Linear is #1)',
    excerpt: 'Jira is too complex for most small teams. We compared 9 top alternatives including Linear, ClickUp, Asana, and Action to find the actual best project management tools for 2026.',
    category: 'Project Management',
    readTime: '18 min read',
    publishedAt: '2026-04-16',
    updatedAt: '2026-04-16',
    author: 'SideStackers Editorial Team'
  },
  {
    slug: "beehiiv-review",
    title: "Beehiiv Review 2026: Is It Worth It? (Real Creator Data After 8 Months)",
    excerpt: "Honest Beehiiv review after 8 months. Grew from 3,200 to 8,400 subscribers, earned $6,652 through monetization. Includes pricing, features, and Beehiiv vs Substack comparison.",
    category: "Email Marketing",
    readTime: "32 min read",
    publishedAt: "2026-04-12",
    updatedAt: "2026-04-12",
    author: "SideStackers Team"
  },
  {
    title: "Canva vs Adobe: Which is Better for Freelancers? (2026 Comparison)",
    slug: "canva-vs-adobe",
    excerpt: "Complete Canva vs Adobe comparison covering pricing, features, learning curve, and use cases. Real testing data from 4+ years using both platforms.",
    category: "Design Tools",
    readTime: "30 min read",
    publishedAt: "2026-04-06",
    updatedAt: "2026-04-06",
    author: "SideStackers"
  },
  {
    slug: "copywriting-portfolio-examples",
    title: "Copywriter Portfolio Examples: 11 Real Ones (2026)",
    excerpt: "Eleven real, live copywriter portfolio examples, each linked and last checked July 2026. See the platform, what each does well, and what it gets wrong.",
    category: "Copywriting",
    readTime: "13 min read",
    publishedAt: "2026-04-05",
    updatedAt: "2026-07-30",
    author: "SideStackers Team"
  },
  {
    slug: "mailchimp-alternatives",
    title: "Best Mailchimp Alternatives 2026: 9 Better Options (Beehiiv is #1)",
    excerpt: "Looking for a Mailchimp alternative? Compare 9 better email platforms including Beehiiv, ConvertKit, and Brevo. Pricing, features, and migration guides.",
    category: "Email Marketing",
    readTime: "24 min read",
    publishedAt: "2026-04-04",
    updatedAt: "2026-04-04",
    author: "SideStackers Team"
  },
  {
    slug: "ux-designer-rates",
    title: "UX Designer Rates 2026: What to Charge (Complete Pricing Guide)",
    excerpt: "UX designer rates range from $60-200/hour in 2026. Learn what to charge for user research, wireframes, prototypes, and usability testing.",
    category: "Freelance Pricing",
    readTime: "26 min read",
    publishedAt: "2026-03-31",
    updatedAt: "2026-03-31",
    author: "SideStackers Team"
  },
  {
    slug: "photographer-rates",
    title: "Photographer Rates 2026: What to Charge (Complete Pricing Guide)",
    excerpt: "Photographer rates range from $50-300/hour in 2026. Learn what to charge for wedding photography, commercial shoots, portraits, product photography, and event coverage.",
    category: "Freelance Pricing",
    readTime: "28 min read",
    publishedAt: "2026-03-31",
    updatedAt: "2026-03-31",
    author: "SideStackers Team"
  },
  {
    slug: "web-developer-rates",
    title: "Web Developer Rates 2026: What to Charge (Complete Pricing Guide)",
    excerpt: "Web developer rates range from $40-200/hour in 2026. Learn what to charge for React, WordPress, full-stack development, and custom web apps with real pricing examples.",
    category: "Freelance Pricing",
    readTime: "22 min read",
    publishedAt: "2026-03-30",
    updatedAt: "2026-03-30",
    author: "SideStackers Team"
  },
  {
    slug: "copywriter-rates",
    title: "Copywriter Rates 2026: What to Charge (Complete Pricing Guide)",
    excerpt: "Copywriter rates range from $30-150/hour in 2026. Learn what to charge for website copy, landing pages, email sequences, and blog posts with real pricing examples.",
    category: "Freelance Pricing",
    readTime: "18 min read",
    publishedAt: "2026-03-30",
    updatedAt: "2026-03-30",
    author: "SideStackers Team"
  },
  {
    slug: "seo-specialist-rates",
    title: "SEO Specialist Rates 2026: What to Charge (Pricing Guide)",
    excerpt: "SEO specialist rates range from $35-150/hour in 2026. Learn what to charge for technical audits, link building, and monthly SEO retainers. Includes rate calculator and real pricing examples.",
    category: "Freelance Pricing",
    readTime: "18 min read",
    publishedAt: "2026-03-29",
    updatedAt: "2026-03-29",
    author: "SideStackers Team"
  },
  {
    slug: "virtual-assistant-rates",
    title: "Virtual Assistant Rates 2026: What to Charge (Pricing Guide)",
    excerpt: "VA rates range from $15-85/hour in 2026. Learn what to charge by experience, specialization, and pricing model. Includes retainer packages, rate calculation formula, and real examples.",
    category: "Freelance Pricing",
    readTime: "18 min read",
    publishedAt: "2026-03-24",
    updatedAt: "2026-03-24",
    author: "SideStackers Team"
  },
  {
    slug: "web-development-project-ideas",
    title: "Web Development Project Ideas: 30 Projects to Build Your Portfolio (2026)",
    excerpt: "Discover 30 web development project ideas from beginner to advanced. Build real projects that showcase skills, land clients, and solve actual problems. Includes complete feature lists and tech stacks for each.",
    category: "Web Development",
    readTime: "32 min read",
    publishedAt: "2026-03-16",
    updatedAt: "2026-03-16",
    author: "SideStackers Team"
  },
  {
    slug: "freelance-proposal-template",
    title: "Freelance Proposal Template (Win More Clients in 2026)",
    excerpt: "Download our free freelance proposal template and learn how to write proposals that close 60%+ of leads. Includes winning examples, pricing strategies, and objection-handling techniques for designers, writers, and developers.",
    category: "Freelance Guides",
    readTime: "30 min read",
    publishedAt: "2026-03-15",
    updatedAt: "2026-03-15",
    author: "SideStackers Team"
  },
  {
    slug: "freelance-contract-template",
    title: "Freelance Contract Template (Free Download + Legal Guide 2026)",
    excerpt: "Free freelance contract template plus the clauses that protect you — scope, payment, kill fee, IP — with templates by profession and freelance vs contract explained.",
    category: "Freelance Guides",
    readTime: "32 min read",
    publishedAt: "2026-03-10",
    updatedAt: "2026-07-21",
    author: "SideStackers Team"
  },
  {
    slug: "website-copywriting-examples",
    title: "Website Copywriting Examples: 15 Pages That Convert (2026)",
    excerpt: "Discover 15 website copywriting examples from high-converting homepages, landing pages, and product pages. Learn what makes them work, plus steal-worthy formulas for headlines, CTAs, and body copy.",
    category: "Copywriting",
    readTime: "33 min read",
    publishedAt: "2026-03-08",
    updatedAt: "2026-03-08",
    author: "SideStackers Team"
  },
  {
    slug: "best-email-marketing-examples",
    title: "Best Email Marketing Examples: 20 Campaigns That Convert (2026)",
    excerpt: "Discover 20 best email marketing examples from top brands and marketers. Learn what makes them convert, plus steal-worthy templates for welcome emails, promotions, newsletters, and abandoned carts.",
    category: "Email Marketing",
    readTime: "32 min read",
    publishedAt: "2026-03-06",
    updatedAt: "2026-03-06",
    author: "SideStackers Team"
  },
  {
    slug: "video-editing-rates",
    title: "Video Editing Rates 2026: What to Charge (Pricing Guide)",
    excerpt: "Freelance video editing rates range from $25-150/hour in 2026. Learn what to charge for YouTube videos, social media, weddings, and corporate work. Includes pricing calculator and real examples.",
    category: "Freelance Pricing",
    readTime: "29 min read",
    publishedAt: "2026-02-27",
    updatedAt: "2026-02-27",
    author: "SideStackers Team"
  },
  {
    slug: "graphic-design-rates",
    title: "Graphic Design Rates 2026: What to Charge (+ Pricing Calculator)",
    excerpt: "Freelance graphic design rates range from $25-150/hour in 2026. Learn exactly what to charge based on experience, project type, and location. Includes free rate calculator and real pricing examples.",
    category: "Freelance Pricing",
    readTime: "28 min read",
    publishedAt: "2026-02-25",
    updatedAt: "2026-02-25",
    author: "SideStackers Team"
  },
  {
    slug: "basecamp-alternatives",
    title: "Best Basecamp Alternatives 2026: 7 Better Options (Notion is #1)",
    excerpt: "7 Basecamp alternatives compared: Notion, ClickUp, Asana, Monday.com, Linear, Trello, Airtable. Includes pricing, features, migration guides, and real testing data.",
    category: "Tools",
    readTime: "25 min read",
    publishedAt: "2026-04-08",
    updatedAt: "2026-04-08",
    author: "SideStackers Team"
  },
  {
    slug: "saas-marketing-strategies-2026-growth",
    title: "SaaS Marketing Strategies (2026): Boost Growth with Data-Driven Tactics",
    excerpt: "Discover the best SaaS marketing strategies with examples, step-by-step guides, and expert insights to drive business growth and revenue.",
    category: "SaaS",
    readTime: "18 min read",
    publishedAt: "2026-02-14",
    updatedAt: "2026-02-14",
    author: "SideStackers Team"
  },
  {
    slug: "free-canva-alternatives",
    title: "Free Canva Alternatives: 7 Best Tools (2026)",
    excerpt: "Looking for free Canva alternatives? Discover 7 powerful design tools (100% free) that rival Canva.",
    category: "Design Tools",
    readTime: "14 min read",
    publishedAt: "2026-02-16",
    updatedAt: "2026-02-16",
    author: "SideStackers Team"
  },
  {
    slug: "adobe-illustrator-alternatives",
    title: "Adobe Illustrator Alternative: 7 Best Tools in 2026 (Free & Paid)",
    excerpt: "Looking for an Adobe Illustrator alternative? Discover 7 powerful design tools (free & paid) that save you $600/year.",
    category: "Design",
    readTime: "13 min read",
    publishedAt: "2026-02-15",
    updatedAt: "2026-02-15",
    author: "Momer"
  },
  {
    slug: "substack-alternatives",
    title: "Substack Alternatives (2026): 9 Best Newsletter Platforms (Free + Paid)",
    excerpt: "Compare 9 newsletter platforms by pricing, fees, growth tools, and monetization. Updated 2026.",
    category: "Finance",
    readTime: "15 min read",
    publishedAt: "2026-01-18",
    updatedAt: "2026-01-18",
    author: "SideStackers"
  },
  {
    slug: "beehiiv-newsletter",
    title: "Beehiiv Newsletter (2026): Start, Grow & Monetize (Freelancers)",
    excerpt: "Start a Beehiiv newsletter in under an hour. A freelancer-friendly setup guide, growth plan, and realistic monetization paths.",
    category: "Finance",
    readTime: "12 min read",
    publishedAt: defaultPublishDate,
    updatedAt: defaultPublishDate,
    author: "Momer"
  },
  {
    slug: "beehiiv-vs-substack",
    title: "Beehiiv vs Substack (2026): Best Newsletter for Freelancers?",
    excerpt: "Beehiiv vs Substack for freelancers - pricing, fees, growth tools, monetization, and which one to choose.",
    category: "Finance",
    readTime: "10 min read",
    publishedAt: defaultPublishDate,
    updatedAt: defaultPublishDate,
    author: "Momer"
  },
  {
    slug: "best-freelance-writing-platforms",
    title: "Best Freelance Writing Platforms: Where Writers Actually Earn Money",
    excerpt: "Find the best freelance writing platforms. Compare Upwork, Fiverr, Medium, Contently, and 10+ others.",
    category: "Finance",
    readTime: "16 min read",
    publishedAt: defaultPublishDate,
    updatedAt: defaultPublishDate,
    author: "Momer"
  },
  {
    slug: "upwork-fiverr-freelancer-comparison",
    title: "Upwork vs Fiverr vs Freelancer: Which Platform Pays the Most?",
    excerpt: "Compare Upwork, Fiverr, and Freelancer for freelancers: platform fees, payment speed, pros & cons.",
    category: "Finance",
    readTime: "14 min read",
    publishedAt: defaultPublishDate,
    updatedAt: defaultPublishDate,
    author: "Momer"
  },
  {
    slug: "freelance-rate-calculator-post",
    title: "How to Calculate Your Freelance Rate (2026 Guide)",
    excerpt: "Learn how to calculate your freelance rate step by step: income goal, expenses, taxes, and billable hours — plus a free calculator that does the math for you.",
    category: "Finance",
    readTime: "12 min read",
    publishedAt: defaultPublishDate,
    updatedAt: '2026-07-07',
    author: "Momer"
  },
  {
    slug: "social-media-manager-rates",
    title: "Freelance Social Media Manager Rates 2026: Hourly vs Retainer",
    excerpt: "See current freelance social media manager rates for 2026. Compare hourly vs monthly retainers for Instagram, TikTok, and LinkedIn management. Includes precise rate matrices and real income examples.",
    category: "Freelance Pricing",
    readTime: "15 min read",
    publishedAt: "2026-03-24",
    updatedAt: "2026-03-24",
    author: "SideStackers Team"
  }
];

// The blog is offline pending a rebuild. Force every post into draft state so it is
// excluded from all public listings (sitemap, llms.txt, homepage "latest", related
// posts, and clusters via getPublishedPosts). Each post route also 404s at build; the
// middleware returns 410 Gone at runtime. Reverting this commit restores each post's
// original published/draft state.
export const blogPosts: BlogPost[] = rawBlogPosts.map((post) => ({ ...post, status: 'draft' }));

// Existing helper functions remain unchanged
export const createBlogPost = (
  title: string,
  excerpt: string,
  category: string,
  readTime: string
): BlogPost => {
  return {
    slug: title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, ''),
    title,
    excerpt,
    category,
    readTime,
    publishedAt: getTodayIsoDate(),
    updatedAt: getTodayIsoDate(),
    author: "Momer"
  };
};

export const createFutureBlogPost = (
  title: string,
  excerpt: string,
  category: string,
  readTime: string,
  customDate?: string
): BlogPost => {
  return {
    slug: title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, ''),
    title,
    excerpt,
    category,
    readTime,
    publishedAt: customDate || getTodayIsoDate(),
    updatedAt: customDate || getTodayIsoDate(),
    author: "Momer"
  };
};
