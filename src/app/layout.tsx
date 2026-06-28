import type { Metadata } from "next";
import Script from "next/script";
import { Geist, Geist_Mono, Space_Grotesk } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { Navigation } from "@/components/navigation";
import { CookieBanner } from "@/components/CookieBanner";
import Link from "next/link";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const displayFont = Space_Grotesk({
  variable: "--font-display",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.sidestackers.com"),
  title: {
    default: "SideStackers",
    template: "%s | SideStackers",
  },
  description: "Free calculators and guides to help you earn $500-$5K/month from freelancing and side hustles. Calculate your rate, find platforms, start earning.",
  keywords: ["SideStackers", "freelance work", "side hustles", "multiple income streams", "freelance rate", "passive income", "earn money online"],
  authors: [{ name: "SideStackers Team" }],
  icons: {
    icon: "/sidestackers.png",
  },
  openGraph: {
    title: "SideStackers - Build Multiple Income Streams",
    description: "Free calculators and guides to help you earn $500-$5K/month from freelancing and side hustles.",
    url: "https://www.sidestackers.com",
    siteName: "SideStackers",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "SideStackers - Build Multiple Income Streams",
    description: "Free calculators and guides to help you earn $500-$5K/month from freelancing and side hustles.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${displayFont.variable} antialiased bg-background text-foreground`}
      >
        <Script src="https://www.googletagmanager.com/gtag/js?id=G-RLJKZVHC9J" strategy="afterInteractive" />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-RLJKZVHC9J');
          `}
        </Script>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              "name": "SideStackers",
              "url": "https://www.sidestackers.com",
              "logo": "https://www.sidestackers.com/sidestackers.png",
              "description": "Free calculators and guides to help you earn $500-$5K/month from freelancing and side hustles."
            })
          }}
        />
        <header className="sticky top-4 mx-4 rounded-2xl z-50 border border-slate-200/70 bg-white/70 backdrop-blur-xl shadow-sm transition-all duration-300">
          <div className="container mx-auto px-4 py-3">
            <div className="flex items-center justify-between">
              <Link href="/" className="flex items-center space-x-2 group">
                <div className="relative">
                  <img src="/sidestackers.png" alt="SideStackers" className="w-8 h-8 rounded-lg" />
                  <span className="pointer-events-none absolute -right-1 -top-1 h-3 w-3 rounded-full bg-emerald-400/80 blur-sm" />
                </div>
                <span className="text-2xl font-bold text-gray-900 transition-colors group-hover:text-emerald-700">
                  SideStackers
                </span>
              </Link>
              <Navigation />
            </div>
          </div>
        </header>
        <main>
          {children}
        </main>
        <Toaster />
        <Analytics />
        <SpeedInsights />
        <CookieBanner />

        {/* Tiny Startups Badge - Hidden for crawler verification */}
        <div style={{ display: 'none' }} aria-hidden="true">
          <a href="https://www.tinystartups.com/startup/sidestackers" target="_blank" rel="noopener noreferrer"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '14px',
              padding: '14px 22px 14px 18px',
              borderRadius: '14px',
              textDecoration: 'none',
              fontFamily: "'Inter',system-ui,sans-serif",
              background: "linear-gradient(#fff,#fff) padding-box,linear-gradient(90deg,#3525E6,#D81FE0,#22B8F0) border-box",
              border: '2px solid transparent',
              color: '#0E0B1F'
            }}>
            <svg width="56" height="56" viewBox="0 0 100 100">
              <defs>
                <linearGradient id="tsg" x1=".1" y1="0" x2=".9" y2="1">
                  <stop offset="0%" stopColor="#3525E6" />
                  <stop offset="55%" stopColor="#D81FE0" />
                  <stop offset="100%" stopColor="#22B8F0" />
                </linearGradient>
              </defs>
              <path d="M50 6C52 32 68 48 94 50C68 52 52 68 50 94C48 68 32 52 6 50C32 48 48 32 50 6Z" fill="url(#tsg)" />
            </svg>
            <span style={{ display: 'flex', flexDirection: 'column', lineHeight: 1.15 }}>
              <span style={{ fontFamily: 'monospace', fontSize: '9px', fontWeight: 600, letterSpacing: '0.18em', textTransform: 'uppercase', color: '#6A6585' }}>Launched on</span>
              <span style={{ fontSize: '22px', fontWeight: 800, letterSpacing: '-0.025em' }}>Tiny Startups</span>
              <span style={{ fontSize: '11px', color: '#6A6585', marginTop: '4px' }}>tinystartups.com</span>
            </span>
          </a>
        </div>
      </body>
    </html>
  );
}
