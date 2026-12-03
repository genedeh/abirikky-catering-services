import type { Metadata } from "next";
import { MotionConfig } from "framer-motion";
import { DM_Sans, Playfair_Display, Supermercado_One } from "next/font/google";

import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { QueryProvider } from "@/components/providers/QueryProvider";
import { BasketProvider } from "@/context/BasketContext";
import { getSiteUrl } from "@/utils/siteUrl";

import "./globals.css";

const playfairDisplay = Playfair_Display({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "700"],
});

const dmSans = DM_Sans({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const supermercadoOne = Supermercado_One({
  variable: "--font-hero",
  subsets: ["latin"],
  weight: "400",
});

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: {
    default: "Abirikky Catering | Nigerian Food for Every Gathering",
    template: "%s | Abirikky Catering",
  },
  applicationName: "Abirikky Catering",
  description:
    "Nigerian catering for weddings, corporate events, celebrations, and home delivery. Explore Abirikky menus, services, and food stories.",
  openGraph: {
    type: "website",
    locale: "en_NG",
    siteName: "Abirikky Catering",
    title: "Abirikky Catering | Nigerian Food for Every Gathering",
    description:
      "Nigerian catering for weddings, corporate events, celebrations, and home delivery.",
    images: [
      {
        url: "/section/sectionImage2.webp",
        width: 1200,
        height: 800,
        alt: "Nigerian vegetable soup and swallow prepared by Abirikky Catering",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Abirikky Catering | Nigerian Food for Every Gathering",
    description:
      "Nigerian catering for weddings, corporate events, celebrations, and home delivery.",
    images: ["/section/sectionImage2.webp"],
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: [
      { url: "/favicon-logo.ico", type: "image/x-icon", sizes: "48x48" },
      { url: "/favicon-logo-48.png", type: "image/png", sizes: "48x48" },
    ],
    shortcut: "/favicon-logo.ico",
    apple: [
      {
        url: "/apple-touch-icon.png",
        type: "image/png",
        sizes: "180x180",
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      data-scroll-behavior="smooth"
      lang="en"
      className={`${playfairDisplay.variable} ${dmSans.variable} ${supermercadoOne.variable}`}
    >
      <body className="font-body">
        <MotionConfig reducedMotion="user">
          <QueryProvider>
            <BasketProvider>
              <a
                href="#main-content"
                className="sr-only fixed left-4 top-4 z-[100] rounded-md bg-gold-500 px-4 py-3 font-bold text-charcoal-900 focus:not-sr-only"
              >
                Skip to main content
              </a>
              <Header />
              {children}
              <Footer />
            </BasketProvider>
          </QueryProvider>
        </MotionConfig>
      </body>
    </html>
  );
}
