// Blog post utilities for consistent formatting and data management

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  readTime: string;
  publishedAt: string;
  updatedAt: string;
  author: string;
}

const defaultPublishDate = '2026-01-16';
const getTodayIsoDate = (): string => new Date().toISOString().split('T')[0];

export const blogPosts: BlogPost[] = [
  {
    slug: "beehiiv-newsletter",
    title: "Beehiiv Newsletter (2026): Start, Grow & Monetize as a Freelancer",
    excerpt: "Start a Beehiiv newsletter in under an hour. A freelancer-friendly setup guide, growth plan, and realistic monetization paths.",
    category: "Finance",
    readTime: "12 min read",
    publishedAt: defaultPublishDate,
    updatedAt: defaultPublishDate,
    author: "Momer"
  },
  {
    slug: "beehiiv-vs-substack",
    title: "Beehiiv vs Substack (2026): Best for Freelancers?",
    excerpt: "Compare Beehiiv vs Substack for freelancers: pricing, growth tools, monetization, and the best pick for writers, devs, and consultants.",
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
    title: "Freelance Rate Calculator: What Should You REALLY Charge Clients?",
    excerpt: "Stop underpricing yourself. Use our free freelance rate calculator to determine what you should charge.",
    category: "Finance",
    readTime: "12 min read",
    publishedAt: defaultPublishDate,
    updatedAt: defaultPublishDate,
    author: "Momer"
  }
];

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
