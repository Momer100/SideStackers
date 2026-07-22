import Link from 'next/link';
import { tools } from '@/lib/tools';
import { clusterTopics } from '@/lib/clusters';

// Keyword-anchored internal links so every page passes equity into the
// money pages (tools, flagship guides, rates cluster). Topic links are derived
// from the cluster map (src/lib/clusters.ts) so the footer stays in sync as
// clusters grow — each links to its pillar hub.
const popularTopics = clusterTopics();

const ratesGuides = [
  { href: '/rates', label: 'All Freelance Rates' },
  { href: '/rates/web-developer', label: 'Web Developer Rates' },
  { href: '/rates/graphic-designer', label: 'Graphic Designer Rates' },
  { href: '/rates/virtual-assistant', label: 'Virtual Assistant Rates' },
  { href: '/rates/video-editor', label: 'Video Editor Rates' },
  { href: '/rates/copywriter', label: 'Copywriter Rates' },
  { href: '/rates/social-media-manager', label: 'Social Media Manager Rates' },
];

const companyLinks = [
  { href: '/products', label: 'Products' },
  { href: '/1k-playbook', label: 'The $1K Playbook' },
  { href: '/blog', label: 'Blog' },
  { href: '/tools', label: 'Free Tools' },
  { href: '/privacy-policy', label: 'Privacy Policy' },
  { href: '/terms-of-service', label: 'Terms of Service' },
];

export function Footer() {
  const year = new Date().getFullYear();
  const footerTools = tools.filter((tool) => tool.showOnToolsPage !== false);

  return (
    <footer className="mt-20 bg-slate-900 text-slate-300">
      <div className="container mx-auto max-w-6xl px-4 py-14">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <h2 className="text-sm font-bold uppercase tracking-wider text-white mb-4">Free Tools</h2>
            <ul className="space-y-2.5 text-sm">
              {footerTools.map((tool) => (
                <li key={tool.id}>
                  <Link href={tool.href} className="hover:text-emerald-400 transition-colors">
                    {tool.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-sm font-bold uppercase tracking-wider text-white mb-4">Popular Topics</h2>
            <ul className="space-y-2.5 text-sm">
              {popularTopics.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="hover:text-emerald-400 transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-sm font-bold uppercase tracking-wider text-white mb-4">Freelance Rates</h2>
            <ul className="space-y-2.5 text-sm">
              {ratesGuides.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="hover:text-emerald-400 transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-sm font-bold uppercase tracking-wider text-white mb-4">SideStackers</h2>
            <ul className="space-y-2.5 text-sm">
              {companyLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="hover:text-emerald-400 transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-xs text-slate-500 leading-relaxed">
              Free calculators and guides to help freelancers and side hustlers earn more.
            </p>
          </div>
        </div>

        <div className="mt-12 border-t border-slate-800 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <span>&copy; {year} SideStackers. All rights reserved.</span>
          <span>Some links on this site are affiliate links. See our editorial disclosures on each post.</span>
        </div>
      </div>
    </footer>
  );
}
