"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  TrendingUp,
  BookOpen,
  ArrowRight,
} from "lucide-react";
import type { Book } from "@/types/book";
import { getCoverUrl } from "@/lib/openLibrary";
import { formatAuthors, cn } from "@/lib/utils";
import { BookModal } from "./BookModal";

/* Placeholder gradient per book key */
function gradient(key: string) {
  const g = [
    "from-violet-950 to-indigo-900",
    "from-blue-950 to-cyan-900",
    "from-emerald-950 to-teal-900",
    "from-amber-950 to-orange-900",
    "from-rose-950 to-pink-900",
    "from-slate-800 to-slate-700",
  ];
  let h = 0;
  for (const c of key) h = c.charCodeAt(0) + ((h << 5) - h);
  return g[Math.abs(h) % g.length];
}

function availColor(s: Book["availability"]) {
  return s === "available"
    ? "text-emerald-400"
    : s === "issued"
    ? "text-rose-400"
    : "text-amber-400";
}

interface TrendingSectionProps {
  books: Book[];
}

export function TrendingSection({ books }: TrendingSectionProps) {
  const [selectedBook, setSelectedBook] = useState<Book | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (dir: "left" | "right") => {
    if (!scrollRef.current) return;
    scrollRef.current.scrollBy({ left: dir === "left" ? -320 : 320, behavior: "smooth" });
  };

  if (!books.length) return null;

  return (
    <section className="py-20 px-4 overflow-hidden" aria-labelledby="trending-heading">
      <div className="max-w-7xl mx-auto">
        {/* ── Header ── */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex items-end justify-between mb-10"
        >
          <div>
            <div className="flex items-center gap-2 mb-2">
              <TrendingUp size={16} style={{ color: "var(--accent)" }} aria-hidden />
              <span
                className="text-xs font-semibold uppercase tracking-widest"
                style={{ color: "var(--accent)" }}
              >
                Trending Now
              </span>
            </div>
            <h2
              id="trending-heading"
              className="font-display text-3xl sm:text-4xl font-bold"
              style={{ color: "var(--text-primary)" }}
            >
              Featured Academic Reads
            </h2>
            <p className="mt-1 text-sm" style={{ color: "var(--text-secondary)" }}>
              Handpicked titles across every discipline
            </p>
          </div>

          <div className="hidden md:flex items-center gap-2">
            <button
              onClick={() => scroll("left")}
              aria-label="Scroll left"
              className="w-9 h-9 rounded-full glass border flex items-center justify-center transition-all hover:scale-110 hover:border-[var(--accent)]"
              style={{ borderColor: "var(--border)" }}
            >
              <ChevronLeft size={16} style={{ color: "var(--text-secondary)" }} />
            </button>
            <button
              onClick={() => scroll("right")}
              aria-label="Scroll right"
              className="w-9 h-9 rounded-full glass border flex items-center justify-center transition-all hover:scale-110 hover:border-[var(--accent)]"
              style={{ borderColor: "var(--border)" }}
            >
              <ChevronRight size={16} style={{ color: "var(--text-secondary)" }} />
            </button>
          </div>
        </motion.div>

        {/* ── Scroll track ── */}
        <div
          ref={scrollRef}
          className="flex gap-5 overflow-x-auto pb-4 snap-x snap-mandatory scroll-smooth"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
          role="list"
          aria-label="Trending books"
        >
          {books.slice(0, 14).map((book, i) => {
            const cover = getCoverUrl(book.cover_i, "M");
            return (
              <motion.div
                key={book.key}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05, duration: 0.4 }}
                role="listitem"
              >
                <article
                  onClick={() => setSelectedBook(book)}
                  onKeyDown={(e) => e.key === "Enter" && setSelectedBook(book)}
                  tabIndex={0}
                  role="button"
                  aria-label={`View ${book.title}`}
                  className="snap-start flex-shrink-0 w-48 cursor-pointer group"
                >
                  {/* Cover */}
                  <div className="relative h-64 w-full rounded-xl overflow-hidden mb-3 border"
                    style={{ borderColor: "var(--border)" }}>
                    {cover ? (
                      <Image
                        src={cover}
                        alt={`Cover of ${book.title}`}
                        fill
                        sizes="192px"
                        className="object-cover transition-transform duration-500 group-hover:scale-110"
                        loading="lazy"
                      />
                    ) : (
                      <div
                        className={cn(
                          "w-full h-full bg-gradient-to-br flex items-center justify-center",
                          gradient(book.key)
                        )}
                        aria-hidden
                      >
                        <BookOpen size={32} className="text-white/20" />
                      </div>
                    )}

                    {/* Hover overlay */}
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors duration-300 flex items-center justify-center">
                      <span className="text-white text-xs font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300 px-3 py-1.5 rounded-full glass">
                        View Details
                      </span>
                    </div>
                  </div>

                  {/* Info */}
                  <h3
                    className="font-display text-sm font-semibold line-clamp-2 leading-snug mb-1"
                    style={{ color: "var(--text-primary)" }}
                  >
                    {book.title}
                  </h3>
                  <p className="text-[11px] line-clamp-1 mb-1"
                    style={{ color: "var(--text-secondary)" }}>
                    {formatAuthors(book.author_name, 1)}
                  </p>
                  <p className={cn("text-[11px] font-medium", availColor(book.availability))}>
                    ● {book.availability === "available" ? "Available"
                      : book.availability === "issued" ? "Checked Out"
                      : "Reserved"}
                  </p>
                </article>
              </motion.div>
            );
          })}

          {/* ── "See All" card ── */}
          <div className="snap-start flex-shrink-0 w-48">
            <Link
              href="/catalog"
              className="flex flex-col items-center justify-center h-64 rounded-xl border border-dashed transition-all hover:border-[var(--accent)] group"
              style={{ borderColor: "var(--border)" }}
              aria-label="Browse all books in catalog"
            >
              <div
                className="w-12 h-12 rounded-full flex items-center justify-center mb-3 transition-transform group-hover:scale-110"
                style={{ background: "color-mix(in srgb, var(--accent) 15%, transparent)" }}
                aria-hidden
              >
                <ArrowRight size={20} style={{ color: "var(--accent)" }} />
              </div>
              <span className="text-sm font-medium text-center px-4"
                style={{ color: "var(--text-secondary)" }}>
                Browse All Books
              </span>
            </Link>
          </div>
        </div>

        {/* ── Category pills ── */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex flex-wrap gap-2 mt-10"
          role="list"
          aria-label="Browse by category"
        >
          {["Engineering", "Sciences", "Literature", "Law", "Medicine", "Arts", "Social Sciences"].map(
            (cat) => (
              <Link
                key={cat}
                href={`/catalog?subject=${cat}`}
                role="listitem"
                className="px-4 py-2 rounded-full text-sm border transition-all hover:scale-105"
                style={{
                  borderColor: "var(--border)",
                  color:       "var(--text-secondary)",
                  background:  "var(--glass-bg)",
                  backdropFilter: "blur(8px)",
                }}
              >
                {cat}
              </Link>
            )
          )}
        </motion.div>
      </div>

      <BookModal book={selectedBook} onClose={() => setSelectedBook(null)} />
    </section>
  );
}
