# Blog Post Workflow

## 1. Draft
- Write your blog post in a text file (e.g., `my-new-post.txt`).
- Save it in the `drafts/` folder.
- Don't worry about formatting, images, or code. Just text.

## 2. Generate
- Tell the AI: "Create a blog post from `drafts/my-new-post.txt`".
- The AI will:
  - Generate the Next.js page (`src/app/blog/[slug]/page.tsx`).
  - Add metadata to `src/lib/blog.ts`.
  - Create a custom OG image.
  - Add internal links.

## 3. SEO
- The AI automatically updates `sitemap.xml`, `robots.txt`, and `llms.txt`.
- Author defaults to "Momer".

## 4. Publish
- Run `npm run build && git push` (or ask AI to do it).