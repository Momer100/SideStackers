import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "SideStackers - Build Multiple Income Streams",
  description: "Free calculators and guides to help you earn $500-$5K/month from freelancing and side hustles. Calculate your rate, find platforms, start earning.",
  keywords: ["SideStackers", "freelance work", "side hustles", "multiple income streams", "freelance rate", "passive income", "earn money online"],
  authors: [{ name: "SideStackers Team" }],
  icons: {
    icon: "/sidestackers.png",
  },
  openGraph: {
    title: "SideStackers - Build Multiple Income Streams",
    description: "Free calculators and guides to help you earn $500-$5K/month from freelancing and side hustles.",
    url: "https://sidestackers.com",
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
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
