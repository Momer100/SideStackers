import Link from 'next/link';
import { ArrowRight, Server } from 'lucide-react';
import { getPublishedPosts } from '@/lib/blog';

/**
 * The Hostinger hosting content cluster. Add new comparison slugs here as
 * they are written — the block below only renders posts that are PUBLISHED
 * in the registry, so queued drafts (which 404 until flipped live) are never
 * linked. Each time a draft goes live, every hosting post automatically
 * links to it at the next build. No per-post edits needed.
 */
const HOSTING_CLUSTER = [
    'hostinger-review',
    'hostinger-vs-namecheap',
    'hostinger-vs-siteground',
    'hostinger-vs-bluehost',
    'hostinger-vs-godaddy',
    'hostinger-vs-hostgator',
];

export function HostingClusterLinks({ currentSlug }: { currentSlug: string }) {
    const clusterPosts = getPublishedPosts().filter(
        (post) => HOSTING_CLUSTER.includes(post.slug) && post.slug !== currentSlug
    );

    if (clusterPosts.length === 0) return null;

    return (
        <section aria-label="Hostinger hosting guides" className="my-12">
            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 md:p-8">
                <div className="flex items-center gap-3 mb-5">
                    <span className="bg-indigo-100 text-indigo-700 p-2 rounded-xl"><Server className="w-5 h-5" /></span>
                    <h2 className="text-xl font-bold text-slate-900 m-0">More Hostinger Hosting Guides</h2>
                </div>
                <div className="grid gap-3 sm:grid-cols-2">
                    {clusterPosts.map((post) => (
                        <Link
                            key={post.slug}
                            href={`/blog/${post.slug}`}
                            className="group flex items-center justify-between gap-3 bg-white border border-slate-200 rounded-xl px-4 py-3 hover:border-indigo-300 hover:shadow-sm transition-all no-underline"
                        >
                            <span className="font-semibold text-slate-800 text-sm group-hover:text-indigo-700 transition-colors">
                                {post.title}
                            </span>
                            <ArrowRight className="w-4 h-4 text-slate-400 shrink-0 transition-transform group-hover:translate-x-1 group-hover:text-indigo-500" />
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
}
