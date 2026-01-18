import type { Metadata } from "next";
import { Geist, Geist_Mono, Space_Grotesk } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { Navigation } from "@/components/navigation";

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
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Organization",
            "name": "SideStackers",
            "url": "https://www.sidestackers.com",
            "logo": "https://www.sidestackers.com/sidestackers.png",
            "description": "Free calculators and guides to help you earn $500-$5K/month from freelancing and side hustles."
          })}}
        />
        <header className="border-b bg-white/80 backdrop-blur-sm sticky top-0 z-50">
          <div className="container mx-auto px-4 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <img src="/sidestackers.png" alt="SideStackers" className="w-8 h-8 rounded-lg" />
                <span className="text-2xl font-bold text-gray-900">SideStackers</span>
              </div>
              <Navigation />
            </div>
          </div>
        </header>
        <main>
          {children}
        </main>
        <Toaster />
        <Analytics />
      </body>
    </html>
  );
}
