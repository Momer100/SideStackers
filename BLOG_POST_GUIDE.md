# Blog Post Creation Guide

This guide helps maintain consistency when creating new blog posts for SideStackers.

## Date Management

All current blog posts should use the date: **"Nov 17, 2025"**

### For Future Posts:
When creating new blog posts, use the utilities in `/src/lib/`:

```typescript
import { createBlogPost, createFutureBlogPost } from '@/lib/blog';

// For standard posts (uses default date)
const newPost = createBlogPost(
  "Your Post Title",
  "Your post excerpt...",
  "Category",
  "Read time"
);

// For future posts with custom date
const futurePost = createFutureBlogPost(
  "Future Post Title",
  "Future post excerpt...",
  "Category", 
  "Read time",
  "Dec 1, 2025" // Custom date
);
```

## File Structure

New blog posts should follow this structure:
```
src/app/blog/[post-slug]/page.tsx
```

Where `[post-slug]` is a URL-friendly version of the post title.

## Required Components

Each blog post page should include:

1. **Post Metadata Object:**
```typescript
const post = {
  title: "Post Title",
  category: "Finance|SaaS|SaaS & Finance",
  readTime: "X min read",
  date: "Nov 17, 2025",
  author: "Momer"
};
```

2. **Header Section:**
- Blog navigation with "Back to Blog" button
- MomersBlog branding
- Social sharing buttons

3. **Article Content:**
- Featured image gradient
- Well-structured content with proper headings
- Professional styling using shadcn/ui components

4. **Engagement Section:**
- Like and comment counts
- Share button

5. **Related Posts Section:**
- Links to other relevant articles

## Homepage Updates

When adding a new blog post:

1. Update the `featuredPost` object in `/src/app/page.tsx` if it's the newest/most important
2. Add the post to the `recentPosts` array
3. Update the `postLinks` object to include the new post's URL
4. Ensure proper category styling

## Categories and Styling

- **Finance**: Green badges (`bg-green-100 text-green-800`)
- **SaaS**: Blue badges (`bg-blue-100 text-blue-800`)
- **SaaS & Finance**: Blue badges (mixed category)

## Navigation Links

Current blog post URLs:
- Budget Apps: `/blog/budget-apps-freelancers`
- Beehiiv Earnings: `/blog/beehiiv-creator-earnings`
- AI SaaS Tools: `/blog/post`

## Affiliate Links

When including affiliate links:
1. Use the `ExternalLink` icon from lucide-react
2. Add clear disclosure text
3. Use proper `target="_blank"` and `rel="noopener noreferrer"`
4. Style prominently but professionally

## SEO & Quality Assurance (CRITICAL)

**Before writing a single word**, you must follow the `SEO_CHECKLIST.md` in the project root.

This 90+ point checklist covers:
1. **Research**: Topic validation and competitor gap analysis
2. **Content Engineering**: Hooks, H1/H2 optimization, and data proof
3. **Visuals**: Required charts, comparisons, and interactive elements
4. **On-Page SEO**: Title tags, meta descriptions, and URL structure
5. **Technical**: Schema markup and Core Web Vitals
6. **Promotion**: Pre-launch checklist

### Quick Check
- [ ] Have you completed Phase A (Research) of `SEO_CHECKLIST.md`?
- [ ] Is your unique angle defined?
- [ ] Do you have your 2+ unique value assets planned?

## Quality Checklist

- [ ] **Passed `SEO_CHECKLIST.md` with 90+ score**
- [ ] All dates are consistent
- [ ] Proper category styling
- [ ] Working navigation links
- [ ] Responsive design
- [ ] Professional typography
- [ ] Engagement elements included
- [ ] Related posts section
- [ ] consistent author information