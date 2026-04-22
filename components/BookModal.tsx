"use client";

import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  BookOpen,
  MapPin,
  Calendar,
  Hash,
  Building2,
  Globe,
  Bookmark,
  BookCopy,
  Cpu,
  ExternalLink,
  CheckCircle2,
  Clock,
  AlertCircle,
} from "lucide-react";
import type { Book } from "@/types/book";
import { getCoverUrl } from "@/lib/openLibrary";
import { formatAuthors, cn } from "@/lib/utils";

function getAvailClass(status: Book["availability"]) {
  switch (status) {
    case "available": return { bg: "bg-emerald-500/15", text: "text-emerald-400", icon: CheckCircle2 };
    case "issued":    return { bg: "bg-rose-500/15",    text: "text-rose-400",    icon: Clock };
    case "reserved":  return { bg: "bg-amber-500/15",   text: "text-amber-400",   icon: AlertCircle };
  }
}
function getAvailLabel(status: Book["availability"]) {
  switch (status) {
    case "available": return "Available for Checkout";
    case "issued":    return "Currently Checked Out";
    case "reserved":  return "Reserved by Another Student";
  }
}
function placeholderGradientLocal(key: string) {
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

interface BookModalProps {
  book:    Book | null;
  onClose: () => void;
}

export function BookModal({ book, onClose }: BookModalProps) {
  if (!book) return null;

  const coverUrl = getCoverUrl(book.cover_i, "L");
  const gradient = placeholderGradientLocal(book.key);
  const avail    = getAvailClass(book.availability);
  const AvailIcon = avail.icon;

  return (
    <AnimatePresence>
      {book && (
        <>
          {/* ── Backdrop ── */}
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[60] bg-black/70 backdrop-blur-md"
            onClick={onClose}
            aria-hidden
          />

          {/* ── Modal Panel ── */}
          <motion.div
            key="modal"
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1,    y: 0  }}
            exit={{    opacity: 0, scale: 0.95, y: 20  }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-title"
            className="fixed inset-0 z-[61] flex items-center justify-center p-4 pointer-events-none"
          >
            <div
              className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-3xl border pointer-events-auto"
              style={{
                background:   "var(--bg-surface)",
                borderColor:  "var(--border-strong)",
                boxShadow:    "0 25px 80px rgba(0,0,0,0.6)",
              }}
            >
              {/* Close button */}
              <button
                onClick={onClose}
                aria-label="Close book details"
                className="absolute top-4 right-4 z-10 p-2 rounded-full glass transition-colors hover:bg-[var(--bg-elevated)]"
                style={{ color: "var(--text-secondary)" }}
              >
                <X size={18} />
              </button>

              <div className="flex flex-col md:flex-row">
                {/* ── Cover Panel ── */}
                <div className="md:w-64 flex-shrink-0">
                  <div className="relative h-72 md:h-full min-h-[280px] rounded-t-3xl md:rounded-l-3xl md:rounded-tr-none overflow-hidden">
                    {coverUrl ? (
                      <Image
                        src={coverUrl}
                        alt={`Cover of ${book.title}`}
                        fill
                        sizes="256px"
                        className="object-cover"
                        priority
                      />
                    ) : (
                      <div
                        className={cn(
                          "w-full h-full bg-gradient-to-br flex items-center justify-center",
                          gradient
                        )}
                      >
                        <BookOpen size={56} className="text-white/25" />
                      </div>
                    )}
                    {/* Overlay gradient */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  </div>
                </div>

                {/* ── Details Panel ── */}
                <div className="flex-1 p-6 md:p-8 flex flex-col gap-5">
                  {/* Category + Format */}
                  <div className="flex items-center gap-2 flex-wrap">
                    <span
                      className="px-3 py-1 rounded-full text-xs font-semibold"
                      style={{
                        background: "color-mix(in srgb, var(--accent) 15%, transparent)",
                        color: "var(--accent)",
                      }}
                    >
                      {book.category}
                    </span>
                    <span
                      className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs border"
                      style={{ color: "var(--text-secondary)", borderColor: "var(--border)" }}
                    >
                      {book.format === "ebook"
                        ? <><Cpu size={11} /> eBook</>
                        : <><BookCopy size={11} /> Physical Book</>}
                    </span>
                  </div>

                  {/* Title */}
                  <div>
                    <h2
                      id="modal-title"
                      className="font-display text-2xl md:text-3xl font-bold leading-tight"
                      style={{ color: "var(--text-primary)" }}
                    >
                      {book.title}
                    </h2>
                    <p className="mt-1 text-sm" style={{ color: "var(--text-secondary)" }}>
                      by {formatAuthors(book.author_name, 3)}
                    </p>
                  </div>

                  {/* Availability status */}
                  <div
                    className={cn(
                      "flex items-center gap-3 px-4 py-3 rounded-xl border",
                      avail.bg
                    )}
                    style={{ borderColor: `color-mix(in srgb, currentColor 25%, transparent)` }}
                  >
                    <AvailIcon size={18} className={avail.text} />
                    <span className={cn("text-sm font-medium", avail.text)}>
                      {getAvailLabel(book.availability)}
                    </span>
                  </div>

                  {/* Metadata grid */}
                  <div className="grid grid-cols-2 gap-3">
                    {[
                      { icon: MapPin,     label: "Location",    value: book.shelf },
                      { icon: Calendar,   label: "Published",   value: book.first_publish_year?.toString() ?? "—" },
                      { icon: Hash,       label: "ISBN",        value: book.isbn?.[0]?.slice(0, 13) ?? "—" },
                      { icon: Building2,  label: "Publisher",   value: book.publisher?.[0] ?? "—" },
                      { icon: Globe,      label: "Language",    value: book.language?.[0]?.toUpperCase() ?? "EN" },
                      { icon: Bookmark,   label: "Editions",    value: book.edition_count?.toString() ?? "1" },
                    ].map(({ icon: Icon, label, value }) => (
                      <div
                        key={label}
                        className="flex items-start gap-2.5 p-3 rounded-xl"
                        style={{ background: "var(--bg-elevated)" }}
                      >
                        <Icon size={14} className="mt-0.5 flex-shrink-0" style={{ color: "var(--accent)" }} />
                        <div>
                          <p className="text-[10px] uppercase tracking-widest font-medium"
                            style={{ color: "var(--text-muted)" }}>
                            {label}
                          </p>
                          <p className="text-xs font-medium mt-0.5 line-clamp-1"
                            style={{ color: "var(--text-primary)" }}>
                            {value}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Subjects */}
                  {book.subject && book.subject.length > 0 && (
                    <div>
                      <p className="text-[10px] uppercase tracking-widest font-medium mb-2"
                        style={{ color: "var(--text-muted)" }}>
                        Subjects
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {book.subject.slice(0, 8).map((s) => (
                          <span
                            key={s}
                            className="px-2 py-0.5 rounded-md text-[11px]"
                            style={{
                              background: "var(--bg-elevated)",
                              color:      "var(--text-secondary)",
                              border:     "1px solid var(--border)",
                            }}
                          >
                            {s}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Action buttons */}
                  <div className="flex gap-3 mt-auto pt-2">
                    <button
                      className="flex-1 py-3 rounded-xl font-medium text-sm text-white transition-all hover:opacity-90 active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed"
                      style={{ background: "var(--accent)" }}
                      disabled={book.availability !== "available"}
                      aria-label={
                        book.availability === "available"
                          ? "Reserve this book"
                          : "Book is unavailable for reservation"
                      }
                    >
                      {book.availability === "available"
                        ? "🔖 Reserve Now"
                        : book.availability === "reserved"
                        ? "Join Waitlist"
                        : "Unavailable"}
                    </button>

                    <a
                      href={`https://openlibrary.org${book.key}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-4 py-3 rounded-xl text-sm font-medium border flex items-center gap-2 transition-colors hover:bg-[var(--bg-elevated)]"
                      style={{
                        borderColor: "var(--border)",
                        color: "var(--text-secondary)",
                      }}
                      aria-label="View on Open Library (opens in new tab)"
                    >
                      <ExternalLink size={14} /> Open Library
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
