import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Terms of Service',
  description: 'SideStackers terms of service and usage guidelines.',
  alternates: {
    canonical: 'https://www.sidestackers.com/terms-of-service',
  },
};

export default function TermsOfServicePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <div className="container mx-auto px-4 py-12 max-w-3xl">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Terms of Service</h1>
        <p className="text-sm text-gray-500 mb-8">Last updated: 2026-01-16</p>

        <div className="space-y-6 text-gray-700 leading-relaxed">
          <p>
            By using SideStackers, you agree to these terms. If you do not agree, please do not use the site.
          </p>

          <div>
            <h2 className="text-xl font-semibold text-gray-900 mb-2">Content is informational</h2>
            <p>
              All content, tools, and guides are provided for informational purposes only. We do not
              guarantee results, income, or outcomes from using the site.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-gray-900 mb-2">External links</h2>
            <p>
              The site may link to third-party websites. We are not responsible for their content,
              policies, or practices.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-gray-900 mb-2">Affiliate disclosure</h2>
            <p>
              Some links on the site are affiliate links. If you purchase through those links, we may
              earn a commission at no extra cost to you.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-gray-900 mb-2">Changes</h2>
            <p>
              We may update these terms from time to time. Continued use of the site means you accept
              the updated terms.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
