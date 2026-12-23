import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans, IBM_Plex_Mono } from "next/font/google";
import { ThemeProvider } from "@/components/theme-provider";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { PageTransition } from "@/components/motion/page-transition";
import { SmoothScroll } from "@/components/motion/smooth-scroll";
import { Toaster } from "@/components/ui/toast";
import { Analytics } from "@vercel/analytics/next";
import { LINKEDIN_URL, SITE_ACCENT, SITE_NAME, SITE_URL } from "@/lib/site";
// @mt/tokens layered runtime CSS variables (--mt-*). Imported before globals.css.
// Both stylesheet imports are typed via css.d.ts (no @ts-expect-error needed).
import "@mt/tokens/css";
import "lenis/dist/lenis.css";
import "./globals.css";

const sans = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const display = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const mono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  // "./" resolves to each page's own URL, so every page gets a self-referencing canonical.
  alternates: { canonical: "./" },
  openGraph: { type: "website", siteName: SITE_NAME, locale: "en_PH" },
  // The preview image itself comes from app/opengraph-image.tsx (file-based, applies to every page).
  twitter: { card: "summary_large_image" },
  title: "Mernel Tusoy — Product Designer",
  description:
    "Product designer with 10+ years in tech, the last several focused on complex enterprise and SaaS tools that stay easy to use, designed closely with engineers.",
};

const PERSON_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: SITE_NAME,
  jobTitle: "Product Designer",
  url: SITE_URL,
  sameAs: [LINKEDIN_URL],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-brand="a" data-accent={SITE_ACCENT} className={`${sans.variable} ${display.variable} ${mono.variable}`} suppressHydrationWarning>
      <body className="flex min-h-screen flex-col bg-background-canvas font-sans text-text-primary antialiased">
        <script
          type="application/ld+json"
          // Tells search engines this site belongs to a person, and links their other profiles.
          dangerouslySetInnerHTML={{ __html: JSON.stringify(PERSON_JSON_LD) }}
        />
        {/* Emit BOTH `class` (Tailwind dark:) and `data-theme` (for @mt/tokens). data-brand="a"
            selects the @mt brand; data-accent (lib/site.ts SITE_ACCENT) selects the accent. */}
        <ThemeProvider attribute={["class", "data-theme"]} defaultTheme="light" enableSystem={false}>
          <Toaster>
            <a
              href="#main-content"
              className="focus-ring sr-only rounded-field bg-action-primary px-200 py-100 text-action-on-primary focus:not-sr-only focus:fixed focus:left-200 focus:top-200 focus:z-50"
            >
              Skip to main content
            </a>
            <Header />
            <main id="main-content" className="flex-1">
              <PageTransition>{children}</PageTransition>
            </main>
            <Footer />
            <SmoothScroll />
          </Toaster>
        </ThemeProvider>
        {/* Vercel Analytics only works on Vercel; on Cloudflare Pages, Web Analytics is enabled in the dashboard instead. */}
        {process.env.VERCEL ? <Analytics /> : null}
      </body>
    </html>
  );
}
