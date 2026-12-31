import type { Metadata } from "next";
import { DM_Sans, Playfair_Display } from "next/font/google";
import "./globals.css";
import { SITE_URL } from "@/lib/site";

// Served with the site, not from Google: opening the page asks nothing of anyone else.
const sans = DM_Sans({ subsets: ["latin"], variable: "--font-dm-sans" });
const display = Playfair_Display({ subsets: ["latin"], style: ["normal", "italic"], variable: "--font-playfair" });

const SITE_TITLE = "Videres: All of Your Wealth, Understood";
const SITE_DESCRIPTION =
  "Open-source wealth tracking that stays on your device: investment portfolios, bank accounts and property in one place, analysed with professional tools, with an AI assistant that only quotes your real figures.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: SITE_TITLE, template: "%s | Videres" },
  description: SITE_DESCRIPTION,
  openGraph: {
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    url: "/",
    siteName: "Videres",
    locale: "en_US",
    type: "website",
  },
  twitter: { card: "summary_large_image", title: SITE_TITLE, description: SITE_DESCRIPTION },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${display.variable}`}>
      <body className="min-h-screen overflow-x-clip">{children}</body>
    </html>
  );
}
