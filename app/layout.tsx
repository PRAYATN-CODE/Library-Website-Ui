import type { Metadata, Viewport } from "next";
// @ts-ignore
import "./globals.css";
import { Providers } from "@/components/Providers";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { AiChatbot } from "@/components/AiChatbot"; // ← NEW

/* ─── SEO Metadata ───────────────────────────────────────────── */
export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://unilib.edu"
  ),
  title: {
    default:  "UniLib — Modern University Library Portal",
    template: "%s | UniLib",
  },
  description:
    "Discover, search, and reserve books from our comprehensive university library collection. Access physical books, e-resources, and research materials with real-time availability.",
  keywords: [
    "university library","book catalog","OPAC","academic library",
    "e-resources","book search","digital library","research library",
    "reserve books online","library management system",
  ],
  authors:  [{ name: "UniLib Development Team" }],
  creator:  "UniLib",
  publisher:"UniLib",
  openGraph: {
    type:      "website",
    locale:    "en_US",
    url:       "/",
    title:     "UniLib — Modern University Library Portal",
    description:
      "Your gateway to academic knowledge. Search, browse, and reserve books from thousands of titles across every discipline.",
    siteName:  "UniLib",
    images: [{ url: "/og-image.svg", width: 1200, height: 630, alt: "UniLib" }],
  },
  twitter: {
    card:        "summary_large_image",
    title:       "UniLib — Modern University Library Portal",
    description: "Search, browse, and reserve books from our academic library collection.",
    images:      ["/og-image.svg"],
  },
  robots: {
    index: true, follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
  icons: { icon: [{ url: "/favicon.svg", type: "image/svg+xml" }] },
  manifest: "/manifest.json",
  category: "education",
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)",  color: "#080C14" },
    { media: "(prefers-color-scheme: light)", color: "#FDFAF5" },
  ],
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  colorScheme: "dark light",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type":    "Library",
  "name":     "UniLib University Library",
  "description": "Modern university library portal with access to thousands of academic books and e-resources.",
  "url":      "https://unilib.edu",
  "potentialAction": {
    "@type":       "SearchAction",
    "target":      "https://unilib.edu/catalog?q={search_term_string}",
    "query-input": "required name=search_term_string",
  },
};

/* ─── Root Layout ────────────────────────────────────────────── */
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Google Fonts loaded at runtime via CDN — avoids build-time network */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,600&family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;0,9..40,600;1,9..40,300&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <link rel="dns-prefetch" href="//covers.openlibrary.org" />
        <link rel="preconnect"   href="https://covers.openlibrary.org" />
        <link rel="dns-prefetch" href="//openlibrary.org" />
      </head>
      <body className="min-h-screen antialiased">
        <Providers>
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 z-[9999] px-4 py-2 rounded-lg text-sm font-medium"
            style={{ background: "var(--accent)", color: "#fff" }}
          >
            Skip to main content
          </a>
          <Navbar />
          <main id="main-content">{children}</main>
          <Footer />
          <AiChatbot /> {/* ← NEW: Floating AI assistant, renders above everything */}
        </Providers>
      </body>
    </html>
  );
}