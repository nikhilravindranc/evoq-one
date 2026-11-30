import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import "./sections.css";
import { RegionProvider } from "@/components/shared/RegionContext";
import { PAGES, SITE, SiteJsonLd } from "@/lib/seo";

/* Fonts are hosted in the project (app/fonts, variable woff2, latin subset, SIL Open Font License) so builds and the dev server never depend on
   downloading them from Google. Same families, weights and CSS variables as before. */
const figtree = localFont({
  src: "./fonts/Figtree-latin.woff2",
  variable: "--font-display",
  weight: "400 800",
  display: "swap",
});

const dmSans = localFont({
  src: "./fonts/DMSans-latin.woff2",
  variable: "--font-sans",
  weight: "400 700",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  applicationName: SITE.name,
  title: { default: PAGES["/"].title, template: "%s" },
  description: PAGES["/"].description,
  openGraph: {
    type: "website",
    siteName: SITE.name,
    locale: SITE.locale,
    url: SITE.url,
    title: PAGES["/"].title,
    description: PAGES["/"].description,
    images: [{ url: SITE.ogImage, width: 1200, height: 630, alt: `${SITE.name} — ${SITE.tagline}` }],
  },
  twitter: { card: "summary_large_image", title: PAGES["/"].title, description: PAGES["/"].description, images: [SITE.ogImage] },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${figtree.variable} ${dmSans.variable} h-full antialiased`}
      suppressHydrationWarning /* the Billing pages add a "js" class to <html> before hydration */
    >
      <body className="min-h-full bg-white font-[var(--font-sans)]">
        <SiteJsonLd />
        <RegionProvider>{children}</RegionProvider>
      </body>
    </html>
  );
}
