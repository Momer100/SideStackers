import type { ReactNode } from 'react';
import { Badge } from '@/components/ui/badge';
import { LeadMagnetBox } from '@/components/LeadMagnetBox';
import { PostSidebar } from '@/components/blog/PostSidebar';
import { RelatedPosts } from '@/components/blog/RelatedPosts';
import { ClusterLinks } from '@/components/blog/ClusterLinks';
import { Breadcrumbs } from '@/components/blog/Breadcrumbs';
import { blogPosts } from '@/lib/blog';
import { Newsreader, Roboto } from 'next/font/google';

const newsreader = Newsreader({
  subsets: ['latin'],
  variable: '--font-newsreader',
  display: 'swap',
});

const roboto = Roboto({
  weight: ['300', '400', '500', '700'],
  subsets: ['latin'],
  variable: '--font-roboto',
  display: 'swap',
});
interface PostShellProps {
  title: string;
  description: string;
  category: string;
  readTime: string;
  updatedAt: string;
  /** Registry slug of this post — used to exclude it from Keep Reading. Derived from title if omitted. */
  slug?: string;
  children: ReactNode;
}

const formatDate = (value: string) => {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) {
    return value;
  }
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
};

export function PostShell({
  title,
  description,
  category,
  readTime,
  updatedAt,
  slug,
  children,
}: PostShellProps) {
  const currentSlug = slug ?? blogPosts.find((p) => p.title === title)?.slug;
  return (
    <div className={`min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100 ${newsreader.variable} ${roboto.variable} font-blogsans`}>
      <div className="container mx-auto px-4 py-10 max-w-5xl xl:max-w-7xl space-y-12">
        <section className="relative overflow-hidden rounded-3xl border border-slate-200/70 bg-white/80 p-8 md:p-12 shadow-sm">
          <div className="absolute -top-24 right-0 h-48 w-48 rounded-full bg-emerald-200/40 blur-3xl" />
          <div className="absolute -bottom-24 left-0 h-48 w-48 rounded-full bg-sky-200/40 blur-3xl" />
          <div className="relative z-10 space-y-6">
            <Breadcrumbs slug={currentSlug} title={title} />
            <div className="flex flex-wrap items-center gap-2">
              <Badge className="bg-emerald-100 text-emerald-700">{category}</Badge>
              <Badge className="bg-slate-100 text-slate-700">Updated {formatDate(updatedAt)}</Badge>
              <Badge className="bg-blue-100 text-blue-700">{readTime}</Badge>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 leading-tight font-serif tracking-tight">
              {title}
            </h1>
            <p className="text-lg md:text-xl text-gray-600 max-w-3xl font-blogsans">
              {description}
            </p>
          </div>
        </section>

        <div className="xl:grid xl:grid-cols-[minmax(0,1fr)_300px] xl:gap-10 xl:items-start">
          <div className="space-y-10 prose prose-slate max-w-none prose-headings:font-serif prose-headings:font-bold prose-h2:text-4xl prose-h3:text-2xl prose-h4:text-xl font-blogsans text-gray-800 leading-relaxed">{children}</div>

          {/* Promoted products rail — desktop only, config in src/lib/promos.ts */}
          <aside className="hidden xl:block sticky top-24 font-blogsans">
            <PostSidebar />
          </aside>
        </div>

        {/* Promoted products (playbook + free guide + tools) — mobile/tablet only; desktop shows them in the sidebar */}
        <div className="xl:hidden font-blogsans">
          <PostSidebar />
        </div>

        {/* Topical cluster mesh — pillar + sibling spokes + chain, auto from src/lib/clusters.ts */}
        <div className="font-blogsans">
          <ClusterLinks currentSlug={currentSlug} />
        </div>

        {/* Related posts — auto-injected from the blog.ts registry (cross-topic breadth) */}
        <div className="font-blogsans">
          <RelatedPosts currentSlug={currentSlug} category={category} />
        </div>

        {/* Lead Magnet CTA — auto-injected on all blog posts */}
        <div id="free-guide" className="font-blogsans scroll-mt-24">
          <LeadMagnetBox variant="compact" />
        </div>
      </div>
    </div>
  );
}
