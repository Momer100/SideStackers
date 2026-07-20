import Link from 'next/link';
import { tools } from '@/lib/tools';

// Keyword-anchored internal links so every page passes equity into the
// money pages (tools, flagship guides, rates cluster). Update the arrays,
// not the markup, when promoting new content.
const popularGuides = [
  { href: '/blog/how-to-make-money-fast', label: 'How to Make Money Fast' },
  { href: '/blog/freelance-contract-template', label: 'Freelance Contract Template' },
  { href: '/blog/freelance-proposal-template', label: 'Freelance Proposal Template' },
  { href: '/blog/hostinger-vs-namecheap', label: 'Hostinger vs Namecheap' },
  { href: '/blog/hostinger-review', label: 'Hostinger Review 2026' },
  { href: '/blog/beehiiv-review', label: 'Beehiiv Review' },
];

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
            <h2 className="text-sm font-bold uppercase tracking-wider text-white mb-4">Popular Guides</h2>
            <ul className="space-y-2.5 text-sm">
              {popularGuides.map((link) => (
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
