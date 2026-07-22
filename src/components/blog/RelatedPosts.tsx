import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { getPublishedPosts } from '@/lib/blog';
import { getClusterForSlug } from '@/lib/clusters';

interface RelatedPostsProps {
  /** Slug of the post being viewed — excluded from the picks. */
  currentSlug?: string;
  category: string;
}

/**
 * Registry-driven "Keep Reading" for cross-topic BREADTH. The cluster block
 * (ClusterLinks) already covers same-cluster siblings, so those are excluded
 * here to avoid duplicate links. Picks 3 published posts: same category first
 * (newest), then newest from other categories. Rendered automatically by
 * PostShell so every current and future post participates without per-post edits.
 */
export function RelatedPosts({ currentSlug, category }: RelatedPostsProps) {
  const byDateDesc = (a: { publishedAt: string }, b: { publishedAt: string }) =>
    new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime();

  // Exclude the current post and its cluster siblings (already surfaced by ClusterLinks).
  const clusterSlugs = new Set(getClusterForSlug(currentSlug)?.slugs ?? []);
  const candidates = getPublishedPosts().filter(
    (p) => p.slug !== currentSlug && !clusterSlugs.has(p.slug)
  );
  const sameCategory = candidates.filter((p) => p.category === category).sort(byDateDesc);
  const others = candidates.filter((p) => p.category !== category).sort(byDateDesc);
  const picks = [...sameCategory, ...others].slice(0, 3);

  if (picks.length === 0) return null;

  return (
    <section aria-label="Related articles">
      <h2 className="text-2xl font-bold text-slate-900 mb-6 font-serif">Keep Reading</h2>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {picks.map((post) => (
          <Link
            key={post.slug}
            href={`/blog/${post.slug}`}
            className="group flex flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-emerald-300 hover:shadow-md no-underline"
          >
            <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-600 mb-2">
              {post.category}
            </span>
            <span className="font-bold text-slate-900 leading-snug group-hover:text-emerald-700 transition-colors">
              {post.title}
            </span>
            <span className="text-sm text-slate-500 mt-2 line-clamp-2">{post.excerpt}</span>
            <span className="mt-auto pt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-600">
              Read guide <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
