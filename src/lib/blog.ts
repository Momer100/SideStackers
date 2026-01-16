// Blog post utilities for consistent formatting and data management

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  readTime: string;
  author: string;
}

export const blogPosts: BlogPost[] = [
  {
    slug: "best-freelance-writing-platforms",
    title: "Best Freelance Writing Platforms 2025: Where Writers Actually Earn Money",
    excerpt: "Find the best freelance writing platforms in 2025. Compare Upwork, Fiverr, Medium, Contently, and 10+ others.",
    category: "Finance",
    readTime: "16 min read",
    author: "Momer"
  },
  {
    slug: "upwork-fiverr-freelancer-comparison",
    title: "Upwork vs Fiverr vs Freelancer: Which Platform Pays the Most in 2025?",
    excerpt: "Compare Upwork, Fiverr, and Freelancer for freelancers: platform fees, payment speed, pros & cons.",
    category: "Finance",
    readTime: "14 min read",
    author: "Momer"
  },
  {
    slug: "freelance-rate-calculator-post",
    title: "Freelance Rate Calculator: What Should You REALLY Charge Clients in 2025?",
    excerpt: "Stop underpricing yourself. Use our free freelance rate calculator to determine what you should charge.",
    category: "Finance",
    readTime: "12 min read",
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
    author: "Momer"
  };
};
