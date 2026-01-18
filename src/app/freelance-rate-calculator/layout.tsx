import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Freelance Rate Calculator",
  description:
    "Calculate a realistic freelance hourly rate based on income goals, expenses, platform fees, and taxes.",
  openGraph: {
    title: "Freelance Rate Calculator",
    description:
      "Calculate a realistic freelance hourly rate based on income goals, expenses, platform fees, and taxes.",
    url: "https://www.sidestackers.com/freelance-rate-calculator",
    siteName: "SideStackers",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Freelance Rate Calculator",
    description:
      "Calculate a realistic freelance hourly rate based on income goals, expenses, platform fees, and taxes.",
  },
};

export default function FreelanceRateCalculatorLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
