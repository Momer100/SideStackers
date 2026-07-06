import type { Metadata } from "next";
import { Toaster } from "@/components/ui/sonner";

export const metadata: Metadata = {
  title: "Free Invoice Generator for Freelancers 2026 (No Signup)",
  description:
    "Free invoice generator for freelancers. Create professional invoices in seconds — no signup, no watermark, instant PDF download.",
  alternates: {
    canonical: "https://www.sidestackers.com/invoice-generator",
  },
  openGraph: {
    title: "Free Invoice Generator for Freelancers — No Signup | SideStackers",
    description:
      "Create professional freelance invoices in 60 seconds. No account needed. Download as PDF instantly.",
    url: "https://www.sidestackers.com/invoice-generator",
    siteName: "SideStackers",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Free Invoice Generator for Freelancers — No Signup | SideStackers",
    description:
      "Create professional freelance invoices in 60 seconds. No account needed. Download as PDF instantly.",
  },
};

export default function InvoiceGeneratorLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      {children}
      <Toaster />
    </>
  );
}
