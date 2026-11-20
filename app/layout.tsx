import type { Metadata } from "next";
import "./globals.css";
import { SITE_URL } from "@/lib/site";

const SITE_TITLE = "PortfoliAI: All of Your Wealth, Understood";
const SITE_DESCRIPTION =
  "Open-source, self-hosted wealth tracking: investment portfolios, bank accounts and property in one place, analysed with professional tools, with an AI assistant that only quotes your real figures.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: SITE_TITLE, template: "%s | PortfoliAI" },
  description: SITE_DESCRIPTION,
  openGraph: {
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    url: "/",
    siteName: "PortfoliAI",
    locale: "en_US",
    type: "website",
  },
  twitter: { card: "summary_large_image", title: SITE_TITLE, description: SITE_DESCRIPTION },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen overflow-x-hidden">{children}</body>
    </html>
  );
}
