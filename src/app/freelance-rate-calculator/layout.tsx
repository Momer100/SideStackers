import type { Metadata } from "next";

export const metadata: Metadata = {
  title: { absolute: "Free Freelance Rate Calculator (2026) — No Signup" },
  description:
    "Find your real hourly rate in 2 minutes — income goal, taxes, expenses, platform fees, and billable hours included. Free, no signup, instant results.",
  alternates: {
    canonical: "https://www.sidestackers.com/freelance-rate-calculator",
  },
  openGraph: {
    title: "Free Freelance Rate Calculator (2026) — No Signup",
    description:
      "Find your real hourly rate in 2 minutes — income goal, taxes, expenses, platform fees, and billable hours included. Free, no signup, instant results.",
    url: "https://www.sidestackers.com/freelance-rate-calculator",
    siteName: "SideStackers",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Free Freelance Rate Calculator (2026) — No Signup",
    description:
      "Find your real hourly rate in 2 minutes — income goal, taxes, expenses, platform fees, and billable hours included. Free, no signup, instant results.",
  },
};

export default function FreelanceRateCalculatorLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
