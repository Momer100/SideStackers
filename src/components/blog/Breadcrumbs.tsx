import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import { getBreadcrumb } from '@/lib/clusters';

/**
 * Post breadcrumb trail (Home › Topic hub › Post) driven by src/lib/clusters.ts,
 * plus BreadcrumbList JSON-LD for Google breadcrumb rich results. The middle
 * crumb links to the cluster pillar (reinforcing the silo); singleton posts
 * fall back to Home › Blog › Post. Rendered by PostShell on every post.
 */
export function Breadcrumbs({ slug, title }: { slug?: string; title?: string }) {
  const crumbs = getBreadcrumb(slug, title);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((c, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: c.name,
      item: c.url,
    })),
  };

  return (
    <nav aria-label="Breadcrumb" className="font-blogsans">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <ol className="flex flex-wrap items-center gap-1.5 text-sm text-slate-500">
        {crumbs.map((crumb, i) => {
          const isLast = i === crumbs.length - 1;
          return (
            <li key={`${i}-${crumb.href}`} className="flex items-center gap-1.5">
              {isLast ? (
                <span aria-current="page" className="font-semibold text-slate-700 line-clamp-1">
                  {crumb.name}
                </span>
              ) : (
                <Link href={crumb.href} className="hover:text-emerald-600 transition-colors no-underline">
                  {crumb.name}
                </Link>
              )}
              {!isLast && <ChevronRight className="h-3.5 w-3.5 shrink-0 text-slate-400" />}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
