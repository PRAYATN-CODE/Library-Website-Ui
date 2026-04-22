"use client";

import { getCoverUrl } from "@/lib/openLibrary";
import { cn, formatAuthors } from "@/lib/utils";
import type { Book } from "@/types/book";
import { AnimatePresence, motion } from "framer-motion";
import {
  AlertCircle,
  ArrowLeft,
  BookCopy,
  Bookmark,
  BookOpen,
  Building2,
  Calendar,
  CheckCircle2,
  Clock,
  Cpu,
  ExternalLink,
  FileText,
  Globe,
  Hash,
  MapPin,
  Upload,
  User,
  X,
} from "lucide-react";
import Image from "next/image";
import { useState } from "react"; // Added for state management

function getAvailClass(status: Book["availability"]) {
  switch (status) {
    case "available": return { bg: "bg-emerald-500/15", text: "text-emerald-400", icon: CheckCircle2 };
    case "issued": return { bg: "bg-rose-500/15", text: "text-rose-400", icon: Clock };
    case "reserved": return { bg: "bg-amber-500/15", text: "text-amber-400", icon: AlertCircle };
  }
}
function getAvailLabel(status: Book["availability"]) {
  switch (status) {
    case "available": return "Available for Checkout";
    case "issued": return "Currently Checked Out";
    case "reserved": return "Reserved by Another Student";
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
  book: Book | null;
  onClose: () => void;
}

export function BookModal({ book, onClose }: BookModalProps) {
  // New States to manage the view swap
  const [isReserving, setIsReserving] = useState(false);
  const [activeTab, setActiveTab] = useState<"manual" | "upload">("manual");
  const [isSubmitted, setIsSubmitted] = useState(false);

  if (!book) return null;

  const coverUrl = getCoverUrl(book.cover_i, "L");
  const gradient = placeholderGradientLocal(book.key);
  const avail = getAvailClass(book.availability);
  const AvailIcon = avail.icon;

  // Reset view when closing
  const handleClose = () => {
    setIsReserving(false);
    setIsSubmitted(false); // 👈 important
    onClose();
  };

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
            onClick={handleClose}
            aria-hidden
          />

          {/* ── Modal Panel ── */}
          <motion.div
            key="modal"
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-title"
            className="fixed inset-0 z-[61] flex items-center justify-center p-4 pointer-events-none"
          >
            <div
              className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-3xl border pointer-events-auto shadow-sm"
              style={{
                background: "var(--bg-surface)",
                borderColor: "var(--border-strong)",
              }}
            >
              {/* Close button */}
              <button
                onClick={handleClose}
                aria-label="Close"
                className="absolute top-4 right-4 z-10 p-2 rounded-full glass transition-colors hover:bg-[var(--bg-elevated)]"
                style={{ color: "var(--text-secondary)" }}
              >
                <X size={18} />
              </button>

              <div className="flex flex-col md:flex-row min-h-[500px]">
                {/* ── Cover Panel ── */}
                <div className="md:w-64 flex-shrink-0">
                  <div className="relative h-48 md:h-full min-h-[200px] rounded-t-3xl md:rounded-l-3xl md:rounded-tr-none overflow-hidden">
                    {coverUrl ? (
                      <Image src={coverUrl} alt={book.title} fill sizes="256px" className="object-cover" priority />
                    ) : (
                      <div className={cn("w-full h-full bg-gradient-to-br flex items-center justify-center", gradient)}>
                        <BookOpen size={56} className="text-white/25" />
                      </div>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  </div>
                </div>

                {/* ── Dynamic Details/Reservation Panel ── */}
                <div className="flex-1 p-6 md:p-8 flex flex-col">
                  {!isReserving ? (
                    /* ORIGINAL UI DETAILS VIEW */
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex flex-col gap-5 h-full">
                      {/* ── Details Panel ── */}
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
                          { icon: MapPin, label: "Location", value: book.shelf },
                          { icon: Calendar, label: "Published", value: book.first_publish_year?.toString() ?? "—" },
                          { icon: Hash, label: "ISBN", value: book.isbn?.[0]?.slice(0, 13) ?? "—" },
                          { icon: Building2, label: "Publisher", value: book.publisher?.[0] ?? "—" },
                          { icon: Globe, label: "Language", value: book.language?.[0]?.toUpperCase() ?? "EN" },
                          { icon: Bookmark, label: "Editions", value: book.edition_count?.toString() ?? "1" },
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
                                  color: "var(--text-secondary)",
                                  border: "1px solid var(--border)",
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
                          onClick={() => setIsReserving(true)}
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
                    </motion.div>
                  ) : (
                    /* NEW RESERVATION VIEW WITH TABS */
                    <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="flex flex-col h-full">
                      <button onClick={() => setIsReserving(false)} className="flex items-center gap-2 text-xs mb-4 font-medium transition-colors hover:opacity-70" style={{ color: "var(--accent)" }}>
                        <ArrowLeft size={14} /> Back to Details
                      </button>

                      <h3 className="text-xl font-bold mb-6" style={{ color: "var(--text-primary)" }}>Reserve Book</h3>

                      {/* Tab Options */}
                      <div className="flex p-1 rounded-xl mb-6 shadow-sm border" style={{ background: "var(--bg-elevated)", borderColor: "var(--border)" }}>
                        <button
                          onClick={() => setActiveTab("manual")}
                          className={cn("flex-1 flex items-center justify-center gap-2 py-2.5 text-xs font-semibold rounded-lg transition-all", activeTab === "manual" ? "bg-white dark:bg-[var(--bg-surface)] shadow-sm text-[var(--accent)]" : "text-[var(--text-muted)]")}
                        >
                          <FileText size={14} /> Enter Manually
                        </button>
                        <button
                          onClick={() => setActiveTab("upload")}
                          className={cn("flex-1 flex items-center justify-center gap-2 py-2.5 text-xs font-semibold rounded-lg transition-all", activeTab === "upload" ? "bg-white dark:bg-[var(--bg-surface)] shadow-sm text-[var(--accent)]" : "text-[var(--text-muted)]")}
                        >
                          <Upload size={14} /> Upload ID
                        </button>
                      </div>

                      {/* Content Area */}
                      <div className="flex-1 overflow-y-auto pr-1">
                        {isSubmitted ? (
                          <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="flex flex-col items-center justify-center h-full text-center"
                          >
                            <div
                              className="p-5 rounded-full mb-4"
                              style={{
                                background: "color-mix(in srgb, var(--accent) 15%, transparent)",
                              }}
                            >
                              <CheckCircle2 size={40} style={{ color: "var(--accent)" }} />
                            </div>

                            <h3
                              className="text-xl font-bold mb-2"
                              style={{ color: "var(--text-primary)" }}
                            >
                              Reservation Successful 🎉
                            </h3>

                            <p
                              className="text-sm mb-6 max-w-xs"
                              style={{ color: "var(--text-secondary)" }}
                            >
                              Your request has been submitted successfully. You’ll be notified once the book is ready for pickup.
                            </p>

                            <button
                              onClick={handleClose}
                              className="px-6 py-2.5 rounded-lg text-sm font-semibold text-white hover:opacity-90 transition-all"
                              style={{ background: "var(--accent)" }}
                            >
                              Done
                            </button>
                          </motion.div>
                        ) : activeTab === "manual" ? (
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {[
                              { label: "Roll No", placeholder: "e.g. 23-AI-45", icon: Hash },
                              { label: "Full Name", placeholder: "Enter your name", icon: User },
                              { label: "Department", placeholder: "e.g. Science", icon: Building2 },
                              { label: "Course", placeholder: "e.g. B.Tech", icon: BookOpen },
                              { label: "Semester", placeholder: "e.g. 4th", icon: Calendar },
                            ].map((field) => (
                              <div key={field.label} className="flex flex-col gap-1.5">
                                <label className="text-[10px] uppercase tracking-wider font-bold" style={{ color: "var(--text-muted)" }}>{field.label}</label>
                                <div className="relative group">
                                  <field.icon size={14} className="absolute left-3 top-1/2 -translate-y-1/2 group-focus-within:scale-110 transition-transform" style={{ color: "var(--accent)" }} />
                                  <input
                                    type="text"
                                    placeholder={field.placeholder}
                                    className="w-full pl-9 pr-4 py-2.5 rounded-xl text-xs border border-transparent focus:border-[var(--accent)] outline-none transition-all"
                                    style={{ background: "var(--bg-elevated)", color: "var(--text-primary)" }}
                                  />
                                </div>
                              </div>
                            ))}
                          </div>
                        ) : (
                          <div className="h-full flex flex-col items-center justify-center border-2 border-dashed rounded-2xl p-8 transition-colors group hover:border-[var(--accent)]" style={{ borderColor: "var(--border-strong)" }}>
                            <div className="p-4 rounded-full mb-4 group-hover:scale-110 transition-transform" style={{ background: "color-mix(in srgb, var(--accent) 10%, transparent)" }}>
                              <Upload size={32} style={{ color: "var(--accent)" }} />
                            </div>
                            <p className="text-sm font-semibold text-center" style={{ color: "var(--text-primary)" }}>Click to upload identity card</p>
                            <p className="text-xs mt-1 text-center" style={{ color: "var(--text-muted)" }}>JPEG, PNG, or PDF up to 5MB</p>
                            <input type="file" className="hidden" id="id-upload" />
                            <label htmlFor="id-upload" className="mt-6 px-6 py-2 rounded-lg text-xs font-bold border cursor-pointer hover:bg-[var(--bg-elevated)] transition-colors" style={{ borderColor: "var(--border-strong)", color: "var(--text-secondary)" }}>
                              Select File
                            </label>
                          </div>
                        )}
                      </div>

                      <button
                        onClick={() => setIsSubmitted(true)}
                        className="w-full py-3.5 mt-6 rounded-xl font-bold text-sm text-white shadow-lg shadow-[var(--accent)]/20 hover:opacity-90 active:scale-[0.98] transition-all"
                        style={{ background: "var(--accent)" }}
                      >
                        Submit Reservation
                      </button>
                    </motion.div>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}