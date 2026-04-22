import type { Metadata } from "next";
import { HeroSection } from "@/components/HeroSection";
import { TrendingSection } from "@/components/TrendingSection";
import { fetchFeaturedBooks } from "@/lib/openLibrary";
import { BookOpen, Zap, Wifi, Shield } from "lucide-react";
import Link from "next/link";

/* ── Page-level SEO ── */
export const metadata: Metadata = {
  title: "UniLib — Modern University Library Portal",
  description:
    "Discover, search, and reserve academic books in real-time. Browse 50,000+ titles across Engineering, Sciences, Literature, Law, and more.",
  alternates: { canonical: "/" },
  openGraph: {
    title:       "UniLib — Modern University Library Portal",
    description: "Your gateway to academic knowledge. Search and reserve books instantly.",
    url:         "/",
  },
};

/* Feature cards data */
const FEATURES = [
  {
    icon: Zap,
    title: "Instant Search",
    desc:  "Real-time filtering and search across our entire catalog without page reloads.",
  },
  {
    icon: Wifi,
    title: "Live Availability",
    desc:  "See exactly which books are on the shelf, checked out, or reserved right now.",
  },
  {
    icon: BookOpen,
    title: "Unified Catalog",
    desc:  "Physical books and e-resources in one place — no more jumping between portals.",
  },
  {
    icon: Shield,
    title: "Easy Reservations",
    desc:  "Reserve books online and get notified when checked-out titles become available.",
  },
];

/* This is a React Server Component — data fetching happens on the server */
export default async function HomePage() {
  /* Fetch featured books server-side for fast initial load & SEO */
  const featuredBooks = await fetchFeaturedBooks();

  return (
    <>
      {/* ── Hero ── */}
      <HeroSection />

      {/* ── Trending Section ── */}
      <TrendingSection books={featuredBooks} />

      {/* ── Feature Cards ── */}
      <section
        className="py-20 px-4"
        aria-labelledby="features-heading"
        style={{ background: "var(--bg-surface)" }}
      >
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2
              id="features-heading"
              className="font-display text-3xl sm:text-4xl font-bold mb-3"
              style={{ color: "var(--text-primary)" }}
            >
              Everything You Need,{" "}
              <span className="text-gradient">Nothing You Don&apos;t</span>
            </h2>
            <p className="text-base max-w-xl mx-auto" style={{ color: "var(--text-secondary)" }}>
              Designed to solve the exact frustrations that plague traditional
              library portals.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {FEATURES.map(({ icon: Icon, title, desc }) => (
              <article
                key={title}
                className="p-6 rounded-2xl border transition-all hover:shadow-glass group"
                style={{
                  background:  "var(--glass-bg)",
                  borderColor: "var(--border)",
                  backdropFilter: "blur(12px)",
                }}
              >
                <div
                  className="w-11 h-11 rounded-xl flex items-center justify-center mb-4 transition-transform group-hover:scale-110"
                  style={{ background: "color-mix(in srgb, var(--accent) 15%, transparent)" }}
                  aria-hidden
                >
                  <Icon size={20} style={{ color: "var(--accent)" }} />
                </div>
                <h3
                  className="font-display text-lg font-semibold mb-2"
                  style={{ color: "var(--text-primary)" }}
                >
                  {title}
                </h3>
                <p className="text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                  {desc}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA Banner ── */}
      <section
        className="py-20 px-4 relative overflow-hidden"
        aria-labelledby="cta-heading"
      >
        {/* Glow background */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 70% 60% at 50% 50%, color-mix(in srgb, var(--accent) 8%, transparent), transparent)",
          }}
          aria-hidden
        />

        <div className="relative max-w-3xl mx-auto text-center">
          <h2
            id="cta-heading"
            className="font-display text-3xl sm:text-5xl font-bold mb-4"
            style={{ color: "var(--text-primary)" }}
          >
            Start Exploring Today
          </h2>
          <p className="text-lg mb-8" style={{ color: "var(--text-secondary)" }}>
            Browse thousands of titles across every discipline. Physical books
            and e-resources, all in one seamless experience.
          </p>
          <Link
            href="/catalog"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl text-base font-semibold text-white transition-all hover:opacity-90 hover:scale-105 active:scale-[0.98] shadow-gold"
            style={{ background: "var(--accent)" }}
          >
            <BookOpen size={18} aria-hidden />
            Browse Full Catalog
          </Link>
        </div>
      </section>
    </>
  );
}
