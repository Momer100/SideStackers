// Blog post utilities for consistent formatting and data management

export interface BlogPost {
  title: string;
  excerpt: string;
  category: string;
  readTime: string;
  date: string;
  author: string;
}

export const createBlogPost = (
  title: string,
  excerpt: string,
  category: string,
  readTime: string
): BlogPost => {
  return {
    title,
    excerpt,
    category,
    readTime,
    date: "Nov 17, 2025", // Default date for current posts
    author: "Momer"
  };
};

// For future posts, you can use this helper to ensure consistent dating
export const createFutureBlogPost = (
  title: string,
  excerpt: string,
  category: string,
  readTime: string,
  customDate?: string
): BlogPost => {
  return {
    title,
    excerpt,
    category,
    readTime,
    date: customDate || "Nov 17, 2025", // Use custom date if provided, otherwise default
    author: "Momer"
  };
};