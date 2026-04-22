"use client";

import { motion } from "framer-motion";
import { ArrowRight, BookOpen, Database, Search, Sparkles, Users } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";

/* Typewriter cycling words */
const CYCLING_WORDS = [
  "Artificial Intelligence",
  "Quantum Mechanics",
  "World History",
  "Organic Chemistry",
  "Constitutional Law",
  "Modern Literature",
  "Data Structures",
  "Human Psychology",
];

/* Stats row */
const STATS = [
  { icon: BookOpen, value: "50,000+", label: "Books Available" },
  { icon: Database, value: "12,000+", label: "Digital Resources" },
  { icon: Users, value: "8,400+", label: "Active Members" },
];

/* Floating book particles (decorative) */
const FLOATERS = [
  { top: "15%", left: "8%", size: 28, delay: 0 },
  { top: "70%", left: "5%", size: 20, delay: 0.5 },
  { top: "25%", right: "6%", size: 32, delay: 1.0 },
  { top: "60%", right: "8%", size: 22, delay: 1.5 },
  { top: "45%", left: "3%", size: 18, delay: 0.8 },
  { top: "80%", right: "4%", size: 16, delay: 0.3 },
];

export function HeroSection() {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [wordIdx, setWordIdx] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  /* Typewriter effect */
  useEffect(() => {
    const word = CYCLING_WORDS[wordIdx];
    const speed = isDeleting ? 40 : 80;
    const pause = 2000;

    if (!isDeleting && displayed === word) {
      timerRef.current = setTimeout(() => setIsDeleting(true), pause);
      return;
    }
    if (isDeleting && displayed === "") {
      setIsDeleting(false);
      setWordIdx((i) => (i + 1) % CYCLING_WORDS.length);
      return;
    }

    timerRef.current = setTimeout(() => {
      setDisplayed((prev) =>
        isDeleting ? prev.slice(0, -1) : word.slice(0, prev.length + 1)
      );
    }, speed);

    return () => { if (timerRef.current) clearTimeout(timerRef.current); };
  }, [displayed, isDeleting, wordIdx]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      router.push(`/catalog?q=${encodeURIComponent(query.trim())}`);
    }
  };

  return (
    <section
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden pt-20 pb-16 px-4"
      aria-labelledby="hero-heading"
    >
      {/* ── Background layers ── */}
      <div
        className="absolute inset-0 dark:bg-grid-dark bg-grid-light"
        style={{ backgroundSize: "40px 40px" }}
        aria-hidden
      />
      <div className="absolute inset-0 bg-hero-dark" aria-hidden />

      {/* Floating book icons (decorative) */}
      {FLOATERS.map((f, i) => (
        <motion.div
          key={i}
          className="absolute hidden lg:flex items-center justify-center rounded-xl glass"
          style={{
            top: f.top,
            left: (f as any).left,
            right: (f as any).right,
            width: f.size * 2,
            height: f.size * 2,
          }}
          animate={{ y: [0, -12, 0], rotate: [0, 3, -3, 0] }}
          transition={{
            duration: 6 + i * 0.7,
            delay: f.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          aria-hidden
        >
          <BookOpen
            size={f.size * 0.55}
            style={{ color: "var(--accent)", opacity: 0.4 }}
          />
        </motion.div>
      ))}

      {/* Radial glow spots */}
      <div
        className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] rounded-full pointer-events-none"
        style={{
          background: "radial-gradient(ellipse, rgba(212,168,83,0.06) 0%, transparent 70%)",
          filter: "blur(40px)",
        }}
        aria-hidden
      />

      {/* ── Content ── */}
      <div className="relative z-10 max-w-4xl mx-auto text-center">
        {/* Eyebrow badge */}
        <motion.div
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass border mb-8 text-sm"
          style={{ borderColor: "var(--border-strong)", color: "var(--text-secondary)" }}
        >
          <Sparkles size={13} style={{ color: "var(--accent)" }} aria-hidden />
          <span>Reimagining the Academic Library Experience</span>
        </motion.div>

        {/* Headline */}
        <motion.h1
          id="hero-heading"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold leading-tight tracking-tight mb-6"
          style={{ color: "var(--text-primary)" }}
        >
          Discover Every
          <br />
          <span className="text-gradient">Book</span> You Need
        </motion.h1>

        {/* Typewriter subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.25 }}
          className="text-lg sm:text-xl mb-10 min-h-[2rem]"
          style={{ color: "var(--text-secondary)" }}
        >
          Currently browsing:{" "}
          <span
            className="font-semibold cursor-blink"
            style={{ color: "var(--accent)" }}
          >
            {displayed}
          </span>
        </motion.p>

        {/* ── Search Bar ── */}
        <motion.form
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.35 }}
          onSubmit={handleSearch}
          role="search"
          aria-label="Search the library catalog"
          className="relative w-full max-w-2xl mx-auto mb-10 sm:mb-12 px-3 sm:px-0"
        >
          <div
            className="flex items-center gap-2 sm:gap-3 px-4 sm:px-5 py-3.5 sm:py-4 rounded-2xl border shadow-glass transition-all duration-300 focus-within:shadow-gold focus-within:scale-[1.01]"
            style={{
              background: "var(--glass-bg)",
              borderColor: "var(--border-strong)",
              backdropFilter: "blur(16px)",
            }}
          >
            {/* Icon */}
            <Search
              size={18}
              className="flex-shrink-0 opacity-80"
              style={{ color: "var(--text-muted)" }}
              aria-hidden
            />

            {/* Input */}
            <label htmlFor="hero-search" className="sr-only">
              Search books, authors, subjects
            </label>
            <input
              id="hero-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search books, authors, ISBN..."
              className="flex-1 bg-transparent text-sm sm:text-base outline-none placeholder:opacity-70"
              style={{ color: "var(--text-primary)" }}
              autoComplete="off"
            />

            {/* Button */}
            <button
              type="submit"
              className="flex-shrink-0 flex items-center gap-1.5 sm:gap-2 px-3 sm:px-5 py-2 sm:py-2.5 rounded-xl text-xs sm:text-sm font-semibold text-white transition-all duration-200 hover:opacity-90 hover:scale-105 active:scale-[0.96]"
              style={{ background: "var(--accent)" }}
              aria-label="Search the catalog"
            >
              <span className="hidden sm:inline">Search</span>
              <ArrowRight size={14} aria-hidden />
            </button>
          </div>

          {/* Quick-search tags */}
          <div className="flex flex-wrap items-center justify-center gap-2 mt-4 px-2">
            <span
              className="text-[11px] sm:text-xs"
              style={{ color: "var(--text-muted)" }}
            >
              Popular:
            </span>

            {["Machine Learning", "Physics", "Law", "Python"].map((tag) => (
              <button
                key={tag}
                type="button"
                onClick={() =>
                  router.push(`/catalog?q=${encodeURIComponent(tag)}`)
                }
                className="px-3 py-1 rounded-full text-[11px] sm:text-xs border transition-all duration-200 hover:scale-105 hover:shadow-sm active:scale-95"
                style={{
                  borderColor: "var(--border)",
                  color: "var(--text-secondary)",
                  background:
                    "color-mix(in srgb, var(--bg-elevated) 60%, transparent)",
                }}
              >
                {tag}
              </button>
            ))}
          </div>
        </motion.form>

        {/* ── Stats Row ── */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.45 }}
          className="flex flex-wrap items-center justify-center gap-6 sm:gap-12"
          role="list"
          aria-label="Library statistics"
        >
          {STATS.map(({ icon: Icon, value, label }, i) => (
            <div
              key={label}
              role="listitem"
              className="flex items-center gap-3 text-center sm:text-left"
            >
              <div
                className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0"
                style={{ background: "color-mix(in srgb, var(--accent) 15%, transparent)" }}
                aria-hidden
              >
                <Icon size={16} style={{ color: "var(--accent)" }} />
              </div>
              <div>
                <p className="font-display text-lg font-bold" style={{ color: "var(--text-primary)" }}>
                  {value}
                </p>
                <p className="text-xs" style={{ color: "var(--text-muted)" }}>
                  {label}
                </p>
              </div>
              {i < STATS.length - 1 && (
                <div
                  className="hidden sm:block w-px h-8 mx-4"
                  style={{ background: "var(--border)" }}
                  aria-hidden
                />
              )}
            </div>
          ))}
        </motion.div>
      </div>

      {/* ── Scroll indicator ── */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1"
        aria-hidden
      >
        <span className="text-[10px] uppercase tracking-widest" style={{ color: "var(--text-muted)" }}>
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          className="w-px h-8"
          style={{ background: "linear-gradient(to bottom, var(--accent), transparent)" }}
        />
      </motion.div>
    </section>
  );
}
