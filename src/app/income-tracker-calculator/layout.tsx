import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Income Tracker Calculator",
  description:
    "Track multiple freelance income streams and see monthly and yearly totals in one place.",
  alternates: {
    canonical: "https://www.sidestackers.com/income-tracker-calculator",
  },
  openGraph: {
    title: "Income Tracker Calculator",
    description:
      "Track multiple freelance income streams and see monthly and yearly totals in one place.",
    url: "https://www.sidestackers.com/income-tracker-calculator",
    siteName: "SideStackers",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Income Tracker Calculator",
    description:
      "Track multiple freelance income streams and see monthly and yearly totals in one place.",
  },
};

export default function IncomeTrackerCalculatorLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
