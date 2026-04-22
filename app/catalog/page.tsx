import type { Metadata } from "next";
import { Suspense } from "react";
import CatalogView from "./CatalogView";

/* ── Page-level SEO (allowed in Server Components) ── */
export const metadata: Metadata = {
  title: "Book Catalog",
  description:
    "Browse and search our complete university library catalog. Filter by subject, availability, and format. Access thousands of physical books and digital e-resources.",
  alternates: { canonical: "/catalog" },
  openGraph: {
    title:       "Book Catalog | UniLib",
    description: "Browse thousands of academic books by subject, availability, and format.",
    url:         "/catalog",
  },
  twitter: {
    card:  "summary",
    title: "Book Catalog | UniLib",
  },
};

/**
 * Catalog page — Server Component shell.
 * The actual interactive catalog is a Client Component (CatalogView)
 * wrapped in Suspense so useSearchParams() works without blocking.
 */
export default function CatalogPage() {
  return (
    <Suspense
      fallback={
        <div
          className="min-h-screen flex items-center justify-center"
          aria-label="Loading catalog"
        >
          <div className="flex flex-col items-center gap-3">
            <div
              className="w-10 h-10 rounded-full border-2 border-t-transparent animate-spin"
              style={{ borderColor: "var(--accent)", borderTopColor: "transparent" }}
              aria-hidden
            />
            <p className="text-sm" style={{ color: "var(--text-muted)" }}>
              Loading catalog…
            </p>
          </div>
        </div>
      }
    >
      <CatalogView />
    </Suspense>
  );
}
