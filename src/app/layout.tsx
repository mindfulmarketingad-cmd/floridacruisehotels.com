import type { Metadata } from "next";
import type { ReactNode } from "react";
import Script from "next/script";
import { Fraunces, Source_Sans_3 } from "next/font/google";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { ADSENSE_CLIENT, ADSENSE_SCRIPT_SRC, SITE_NAME, SITE_URL } from "@/lib/config";
import "./globals.css";

const display = Fraunces({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const sans = Source_Sans_3({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Florida cruise port hotels",
    template: "%s | Florida Cruise Hotels",
  },
  description:
    "Hotel guides for the night before a Florida cruise, covering every major cruise port in the state.",
  applicationName: SITE_NAME,
  authors: [{ name: "David F.", url: SITE_URL }],
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    locale: "en_US",
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable}`}>
      <body>
        <Script
          id="adsense-auto"
          async
          src={ADSENSE_SCRIPT_SRC}
          crossOrigin="anonymous"
          strategy="beforeInteractive"
          data-ad-client={ADSENSE_CLIENT}
        />
        <Header />
        <main id="content" className="shell">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
