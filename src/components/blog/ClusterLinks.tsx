import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { getClusterForSlug, getClusterMembers, getNextInCluster } from '@/lib/clusters';

/**
 * Topical-cluster interlink block, driven entirely by src/lib/clusters.ts.
 * Rendered once by PostShell, so every post in a cluster automatically links
 * to its pillar hub + sibling spokes + the next post in the chain — the
 * "web and chain" mesh. Only PUBLISHED siblings render (drafts auto-excluded),
 * so a queued post is linked the moment it goes live. Returns null for
 * singleton posts (no cluster), which keep the auto Keep Reading section only.
 */
export function ClusterLinks({ currentSlug }: { currentSlug?: string }) {
  const cluster = getClusterForSlug(currentSlug);
  if (!cluster) return null;

  const next = getNextInCluster(currentSlug);
  const Icon = cluster.icon;

  // Show the pillar hub link unless this post IS the pillar.
  const showPillar = cluster.pillar.href !== `/blog/${currentSlug}`;
  // If the pillar is itself a post in this cluster, don't also list it as a
  // sibling / "Next" link while the hub card is shown (avoids a duplicate link).
  const pillarSlug = cluster.pillar.href.startsWith('/blog/')
    ? cluster.pillar.href.slice('/blog/'.length)
    : null;
  const members = getClusterMembers(currentSlug).filter(
    (p) => !(showPillar && p.slug === pillarSlug)
  );
  const showNext = next && next.slug !== currentSlug && !(showPillar && next.slug === pillarSlug);

  if (members.length === 0 && !showPillar) return null;

  return (
    <section aria-label={`${cluster.label} guides`} className="my-12">
      <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 md:p-8">
        <div className="flex items-center gap-3 mb-5">
          <span className="bg-indigo-100 text-indigo-700 p-2 rounded-xl">
            <Icon className="w-5 h-5" />
          </span>
          <h2 className="text-xl font-bold text-slate-900 m-0">More on {cluster.label}</h2>
        </div>

        {showPillar && (
          <Link
            href={cluster.pillar.href}
            className="group mb-3 flex items-center justify-between gap-3 rounded-xl border border-indigo-200 bg-indigo-50 px-4 py-3 no-underline transition-all hover:border-indigo-300 hover:shadow-sm"
          >
            <span className="flex flex-col">
              <span className="text-[11px] font-bold uppercase tracking-wider text-indigo-500">Start here</span>
              <span className="text-sm font-bold text-slate-900 group-hover:text-indigo-700 transition-colors">
                {cluster.pillar.title}
              </span>
            </span>
            <ArrowRight className="w-4 h-4 shrink-0 text-indigo-400 transition-transform group-hover:translate-x-1 group-hover:text-indigo-600" />
          </Link>
        )}

        {members.length > 0 && (
          <div className="grid gap-3 sm:grid-cols-2">
            {members.map((post) => (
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
        )}

        {showNext && (
          <Link
            href={`/blog/${next!.slug}`}
            className="group mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-indigo-600 no-underline hover:text-indigo-700"
          >
            Next: {next!.title}
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>
        )}
      </div>
    </section>
  );
}
