"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { BookOpen, Calendar, Cpu, BookCopy } from "lucide-react";
import { Book } from "@/types/book";
import { getCoverUrl } from "@/lib/openLibrary";
import { cn, formatAuthors } from "@/lib/utils";

/* Re-export from utils for convenience */
function getAvailClass(status: Book["availability"]) {
  switch (status) {
    case "available": return "bg-emerald-500/15 text-emerald-400 border-emerald-500/25";
    case "issued":    return "bg-rose-500/15 text-rose-400 border-rose-500/25";
    case "reserved":  return "bg-amber-500/15 text-amber-400 border-amber-500/25";
  }
}
function getAvailLabel(status: Book["availability"]) {
  switch (status) {
    case "available": return "Available";
    case "issued":    return "Checked Out";
    case "reserved":  return "Reserved";
  }
}
function placeholderGradient(key: string) {
  const gradients = [
    "from-violet-900 to-indigo-800",
    "from-blue-900 to-cyan-800",
    "from-emerald-900 to-teal-800",
    "from-amber-900 to-orange-800",
    "from-rose-900 to-pink-800",
    "from-slate-800 to-slate-700",
  ];
  let hash = 0;
  for (let i = 0; i < key.length; i++)
    hash = key.charCodeAt(i) + ((hash << 5) - hash);
  return gradients[Math.abs(hash) % gradients.length];
}

/* ─── Card animation variants ─── */
const cardVariants = {
  hidden:  { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: "easeOut" } },
};

interface BookCardProps {
  book:    Book;
  onClick: (book: Book) => void;
  index?:  number;
}

export function BookCard({ book, onClick, index = 0 }: BookCardProps) {
  const coverUrl = getCoverUrl(book.cover_i, "M");
  const gradient = placeholderGradient(book.key);
  const authors  = formatAuthors(book.author_name);

  return (
    <motion.article
      variants={cardVariants}
      initial="hidden"
      animate="visible"
      transition={{ delay: index * 0.04 }}
      whileHover={{ y: -5, transition: { duration: 0.25 } }}
      onClick={() => onClick(book)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === "Enter" && onClick(book)}
      aria-label={`View details for ${book.title}`}
      className={cn(
        "group relative rounded-2xl overflow-hidden cursor-pointer",
        "border transition-all duration-300",
        "hover:shadow-card"
      )}
      style={{
        background:   "var(--glass-bg)",
        borderColor:  "var(--border)",
        backdropFilter: "blur(12px)",
      }}
    >
      {/* ── Cover Image ── */}
      <div className="relative h-52 w-full overflow-hidden">
        {coverUrl ? (
          <Image
            src={coverUrl}
            alt={`Cover of ${book.title}`}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            loading="lazy"
            onError={(e) => {
              // Fallback: hide broken image
              (e.target as HTMLImageElement).style.display = "none";
            }}
          />
        ) : (
          <div
            className={cn(
              "w-full h-full bg-gradient-to-br flex items-center justify-center",
              gradient
            )}
            aria-hidden
          >
            <BookOpen size={40} className="text-white/30" />
          </div>
        )}

        {/* Gradient overlay for text readability */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />

        {/* Format badge */}
        <div className="absolute top-3 left-3">
          <span
            className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-wide glass"
            style={{ color: "var(--text-primary)" }}
          >
            {book.format === "ebook"
              ? <><Cpu size={9} />&nbsp;eBook</>
              : <><BookCopy size={9} />&nbsp;Print</>}
          </span>
        </div>

        {/* Year badge */}
        {book.first_publish_year && (
          <div className="absolute top-3 right-3">
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] glass"
              style={{ color: "var(--text-secondary)" }}>
              <Calendar size={9} />&nbsp;{book.first_publish_year}
            </span>
          </div>
        )}
      </div>

      {/* ── Card Body ── */}
      <div className="p-4">
        {/* Availability badge */}
        <span
          className={cn(
            "inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-medium border mb-2",
            getAvailClass(book.availability)
          )}
        >
          <span
            className={cn(
              "w-1.5 h-1.5 rounded-full",
              book.availability === "available"
                ? "bg-emerald-400 animate-pulse"
                : book.availability === "issued"
                ? "bg-rose-400"
                : "bg-amber-400"
            )}
          />
          {getAvailLabel(book.availability)}
        </span>

        {/* Title */}
        <h3
          className="font-display text-base font-semibold leading-snug mb-1 line-clamp-2"
          style={{ color: "var(--text-primary)" }}
        >
          {book.title}
        </h3>

        {/* Author */}
        <p
          className="text-xs leading-relaxed line-clamp-1 mb-3"
          style={{ color: "var(--text-secondary)" }}
        >
          {authors}
        </p>

        {/* Category + Shelf */}
        <div className="flex items-center justify-between">
          <span
            className="px-2 py-0.5 rounded-md text-[11px] font-medium"
            style={{
              background: "color-mix(in srgb, var(--accent) 12%, transparent)",
              color:      "var(--accent)",
            }}
          >
            {book.category}
          </span>

          <span className="text-[11px]" style={{ color: "var(--text-muted)" }}>
            {book.shelf}
          </span>
        </div>
      </div>

      {/* ── Hover: Reserve CTA ── */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        whileHover={{ opacity: 1, y: 0 }}
        className="absolute bottom-0 inset-x-0 p-4 pt-8"
        style={{
          background: "linear-gradient(to top, color-mix(in srgb, var(--bg-surface) 95%, transparent), transparent)",
          pointerEvents: "none",
        }}
      >
        <div
          className="w-full py-2 rounded-xl text-sm font-medium text-center text-white opacity-0 group-hover:opacity-100 transition-opacity duration-200"
          style={{ background: "var(--accent)" }}
        >
          View Details
        </div>
      </motion.div>
    </motion.article>
  );
}
