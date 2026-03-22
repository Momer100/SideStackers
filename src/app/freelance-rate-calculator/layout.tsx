import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Freelance Rate Calculator (2026): Calculate Your Hourly Rate",
  description:
    "Calculate a realistic freelance hourly rate for 2026 based on income goals, expenses, platform fees, and taxes.",
  alternates: {
    canonical: "https://www.sidestackers.com/freelance-rate-calculator",
  },
  openGraph: {
    title: "Freelance Rate Calculator (2026): Calculate Your Hourly Rate",
    description:
      "Calculate a realistic freelance hourly rate for 2026 based on income goals, expenses, platform fees, and taxes.",
    url: "https://www.sidestackers.com/freelance-rate-calculator",
    siteName: "SideStackers",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Freelance Rate Calculator (2026): Calculate Your Hourly Rate",
    description:
      "Calculate a realistic freelance hourly rate for 2026 based on income goals, expenses, platform fees, and taxes.",
  },
};

export default function FreelanceRateCalculatorLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
