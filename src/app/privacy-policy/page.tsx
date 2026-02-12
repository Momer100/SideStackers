import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'SideStackers privacy policy covering analytics, email subscriptions, and third-party services.',
  alternates: {
    canonical: 'https://www.sidestackers.com/privacy-policy',
  },
};

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <div className="container mx-auto px-4 py-12 max-w-3xl">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Privacy Policy</h1>
        <p className="text-sm text-gray-500 mb-8">Last updated: 2026-01-16</p>

        <div className="space-y-6 text-gray-700 leading-relaxed">
          <p>
            SideStackers respects your privacy. This policy explains what we collect, how we use it,
            and the limited situations where data is shared.
          </p>

          <div>
            <h2 className="text-xl font-semibold text-gray-900 mb-2">Information we collect</h2>
            <ul className="list-disc list-inside space-y-2">
              <li>Email address if you subscribe to our newsletter through the Beehiiv form.</li>
              <li>Aggregated usage data collected via Vercel Analytics to understand site performance.</li>
            </ul>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-gray-900 mb-2">How we use information</h2>
            <ul className="list-disc list-inside space-y-2">
              <li>Send newsletter updates and content you opt in to receive.</li>
              <li>Improve site content and understand which pages are most useful.</li>
            </ul>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-gray-900 mb-2">Third-party services</h2>
            <p>
              We use Beehiiv to manage newsletter subscriptions and Vercel Analytics to measure
              site usage. These providers may process data as part of delivering their services.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-gray-900 mb-2">Cookies</h2>
            <p className="mb-3">
              This site uses cookies to improve your browsing experience and provide essential functionality.
              You can manage your cookie preferences through the cookie consent banner that appears on your first visit.
            </p>
            <ul className="list-disc list-inside space-y-2">
              <li>
                <strong>Cookie Consent Cookie</strong> - We store your cookie consent preference
                (sidestackers-cookie-consent) for 365 days to remember your choice.
              </li>
              <li>
                <strong>Analytics Cookies</strong> - Vercel Analytics may set cookies to measure
                site performance and understand how visitors use our site.
              </li>
              <li>
                <strong>Newsletter Cookies</strong> - Our newsletter provider (Beehiiv) may set
                cookies for newsletter subscription management and attribution tracking.
              </li>
            </ul>
            <p className="mt-3 text-sm">
              You can change your cookie settings at any time by clearing your browser cookies,
              which will cause the consent banner to appear again on your next visit.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-gray-900 mb-2">Data retention</h2>
            <ul className="list-disc list-inside space-y-2">
              <li>We keep your email address until you unsubscribe from our newsletter.</li>
              <li>Analytics data is aggregated and anonymized.</li>
            </ul>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-gray-900 mb-2">Your rights</h2>
            <ul className="list-disc list-inside space-y-2">
              <li>You can request to access, update, or delete your personal data by emailing sidestackersinfo@gmail.com.</li>
              <li>You can unsubscribe from emails at any time using the unsubscribe link.</li>
            </ul>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-gray-900 mb-2">California residents</h2>
            <p>
              California residents have additional rights under the CCPA, including the right to know
              what personal information we collect and the right to request deletion.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-gray-900 mb-2">Affiliate links</h2>
            <p>
              Some pages contain affiliate links. If you click an affiliate link, the destination site
              may set its own cookies or collect information according to its policies.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-gray-900 mb-2">Your choices</h2>
            <p>
              You can unsubscribe from our emails at any time using the link in the footer of any email.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
