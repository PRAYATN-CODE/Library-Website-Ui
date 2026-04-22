"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  BookOpen,
  Search,
  X,
  Menu,
  ChevronRight,
} from "lucide-react";
import { ThemeToggle } from "./ThemeToggle";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { href: "/",        label: "Home"    },
  { href: "/catalog", label: "Catalog" },
];

export function Navbar() {
  const pathname  = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen]  = useState(false);
  const [searchQ, setSearchQ]        = useState("");
  const searchRef = useRef<HTMLInputElement>(null);

  /* ── Scroll detection ── */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* ── Focus search input when opened ── */
  useEffect(() => {
    if (searchOpen) setTimeout(() => searchRef.current?.focus(), 100);
  }, [searchOpen]);

  /* ── Close mobile menu on route change ── */
  useEffect(() => setMobileOpen(false), [pathname]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQ.trim()) {
      window.location.href = `/catalog?q=${encodeURIComponent(searchQ.trim())}`;
    }
  };

  return (
    <>
      {/* ── Main Navbar ── */}
      <header
        className={cn(
          "fixed top-0 inset-x-0 z-50 transition-all duration-500",
          scrolled
            ? "glass border-b shadow-glass"
            : "bg-transparent border-transparent"
        )}
        style={{ borderColor: scrolled ? "var(--border)" : "transparent" }}
      >
        <nav
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between"
          aria-label="Main navigation"
        >
          {/* ── Logo ── */}
          <Link
            href="/"
            className="flex items-center gap-2.5 group"
            aria-label="UniLib — Home"
          >
            <div
              className="w-8 h-8 rounded-lg flex items-center justify-center transition-transform group-hover:scale-110"
              style={{ background: "var(--accent)" }}
            >
              <BookOpen size={16} className="text-white" aria-hidden />
            </div>
            <span className="font-display text-xl font-semibold tracking-wide hidden sm:block"
              style={{ color: "var(--text-primary)" }}>
              Uni<span style={{ color: "var(--accent)" }}>Lib</span>
            </span>
          </Link>

          {/* ── Desktop Links ── */}
          <ul className="hidden md:flex items-center gap-1" role="list">
            {NAV_LINKS.map(({ href, label }) => {
              const active = pathname === href;
              return (
                <li key={href}>
                  <Link
                    href={href}
                    className={cn(
                      "relative px-4 py-1.5 rounded-full text-sm font-medium transition-colors",
                      active
                        ? "text-[var(--accent)]"
                        : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                    )}
                  >
                    {active && (
                      <motion.span
                        layoutId="nav-pill"
                        className="absolute inset-0 rounded-full"
                        style={{
                          background: "color-mix(in srgb, var(--accent) 12%, transparent)",
                          border:     "1px solid color-mix(in srgb, var(--accent) 25%, transparent)",
                        }}
                        transition={{ type: "spring", bounce: 0.2, duration: 0.5 }}
                      />
                    )}
                    <span className="relative z-10">{label}</span>
                  </Link>
                </li>
              );
            })}
          </ul>

          {/* ── Actions ── */}
          <div className="flex items-center gap-2">
            {/* Search toggle */}
            <button
              onClick={() => setSearchOpen((o) => !o)}
              aria-label={searchOpen ? "Close search" : "Open search"}
              className={cn(
                "p-2 rounded-lg transition-colors",
                "hover:bg-[var(--bg-elevated)]",
                "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              )}
            >
              {searchOpen
                ? <X size={18} aria-hidden />
                : <Search size={18} aria-hidden />}
            </button>

            <ThemeToggle />

            {/* CTA button */}
            <Link
              href="/catalog"
              className="hidden sm:flex items-center gap-1.5 px-4 py-1.5 rounded-full text-sm font-medium text-white transition-all hover:opacity-90 hover:scale-[1.03]"
              style={{ background: "var(--accent)" }}
            >
              Browse <ChevronRight size={14} aria-hidden />
            </Link>

            {/* Mobile menu toggle */}
            <button
              onClick={() => setMobileOpen((o) => !o)}
              aria-label="Toggle mobile menu"
              aria-expanded={mobileOpen}
              className="md:hidden p-2 rounded-lg hover:bg-[var(--bg-elevated)] text-[var(--text-secondary)]"
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </nav>

        {/* ── Inline Search Bar ── */}
        <AnimatePresence>
          {searchOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25, ease: "easeInOut" }}
              className="overflow-hidden border-t"
              style={{ borderColor: "var(--border)" }}
            >
              <form
                onSubmit={handleSearch}
                className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex gap-3"
              >
                <label htmlFor="navbar-search" className="sr-only">
                  Search books
                </label>
                <div className="flex-1 relative">
                  <Search
                    size={16}
                    className="absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                    style={{ color: "var(--text-muted)" }}
                    aria-hidden
                  />
                  <input
                    id="navbar-search"
                    ref={searchRef}
                    type="search"
                    value={searchQ}
                    onChange={(e) => setSearchQ(e.target.value)}
                    placeholder="Search books, authors, subjects…"
                    className="w-full pl-9 pr-4 py-2.5 rounded-lg text-sm border bg-[var(--bg-elevated)] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus-gold transition-colors"
                    style={{ borderColor: "var(--border)" }}
                  />
                </div>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-lg text-sm font-medium text-white transition-opacity hover:opacity-90"
                  style={{ background: "var(--accent)" }}
                >
                  Search
                </button>
              </form>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* ── Mobile Drawer ── */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm"
              onClick={() => setMobileOpen(false)}
              aria-hidden
            />
            {/* Drawer */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="fixed top-0 right-0 bottom-0 z-50 w-72 glass border-l flex flex-col"
              style={{ borderColor: "var(--border)" }}
              role="dialog"
              aria-modal="true"
              aria-label="Mobile navigation menu"
            >
              <div className="flex items-center justify-between px-5 py-4 border-b"
                style={{ borderColor: "var(--border)" }}>
                <span className="font-display text-lg font-semibold"
                  style={{ color: "var(--text-primary)" }}>
                  Navigation
                </span>
                <button
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close mobile menu"
                  className="p-1.5 rounded-lg hover:bg-[var(--bg-elevated)]"
                >
                  <X size={18} style={{ color: "var(--text-secondary)" }} />
                </button>
              </div>

              <nav className="flex flex-col gap-1 p-4 flex-1" aria-label="Mobile navigation">
                {NAV_LINKS.map(({ href, label }) => (
                  <Link
                    key={href}
                    href={href}
                    className={cn(
                      "flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all",
                      pathname === href
                        ? "text-[var(--accent)] bg-[color-mix(in_srgb,var(--accent)_10%,transparent)]"
                        : "text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-elevated)]"
                    )}
                  >
                    {label}
                  </Link>
                ))}
              </nav>

              <div className="p-4 border-t" style={{ borderColor: "var(--border)" }}>
                <Link
                  href="/catalog"
                  className="flex items-center justify-center gap-2 w-full py-3 rounded-xl text-sm font-medium text-white"
                  style={{ background: "var(--accent)" }}
                >
                  Browse Catalog <ChevronRight size={14} />
                </Link>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
