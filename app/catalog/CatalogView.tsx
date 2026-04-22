"use client";

import { useEffect, useMemo, useState, useCallback } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  SlidersHorizontal,
  X,
  Search,
  Loader2,
  BookOpen,
  Grid3X3,
  List,
  RefreshCcw,
} from "lucide-react";
import type { Book, FilterState } from "@/types/book";
import type { BookCategory } from "@/types/book";
import { searchBooks, applyFilters, CATEGORY_QUERIES } from "@/lib/openLibrary";
import { BookCard } from "@/components/BookCard";
import { BookModal } from "@/components/BookModal";
import { FilterSidebar } from "@/components/FilterSidebar";
import { cn } from "@/lib/utils";

/* Default filter values */
const DEFAULT_FILTERS: FilterState = {
  query:        "",
  subject:      "All",
  availability: "all",
  sort:         "relevance",
  format:       "all",
};

/* Skeleton card placeholder */
function SkeletonCard() {
  return (
    <div
      className="rounded-2xl overflow-hidden border"
      style={{ borderColor: "var(--border)" }}
    >
      <div className="skeleton h-52 w-full" />
      <div className="p-4 space-y-3">
        <div className="skeleton h-3 w-20 rounded-full" />
        <div className="skeleton h-4 w-full rounded" />
        <div className="skeleton h-3 w-3/4 rounded" />
        <div className="flex justify-between">
          <div className="skeleton h-3 w-20 rounded" />
          <div className="skeleton h-3 w-16 rounded" />
        </div>
      </div>
    </div>
  );
}

/* Empty state */
function EmptyState({ onReset }: { onReset: () => void }) {
  return (
    <div className="col-span-full flex flex-col items-center justify-center py-20 text-center">
      <div
        className="w-16 h-16 rounded-2xl flex items-center justify-center mb-4"
        style={{ background: "var(--bg-elevated)" }}
        aria-hidden
      >
        <BookOpen size={28} style={{ color: "var(--text-muted)" }} />
      </div>
      <h3 className="font-display text-xl font-semibold mb-2"
        style={{ color: "var(--text-primary)" }}>
        No books found
      </h3>
      <p className="text-sm mb-6 max-w-xs" style={{ color: "var(--text-muted)" }}>
        Try adjusting your filters or searching with different keywords.
      </p>
      <button
        onClick={onReset}
        className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium text-white"
        style={{ background: "var(--accent)" }}
      >
        <RefreshCcw size={14} /> Reset Filters
      </button>
    </div>
  );
}

export default function CatalogView() {
  const searchParams = useSearchParams();
  const router       = useRouter();

  const [allBooks,      setAllBooks]      = useState<Book[]>([]);
  const [loading,       setLoading]       = useState(true);
  const [error,         setError]         = useState<string | null>(null);
  const [selectedBook,  setSelectedBook]  = useState<Book | null>(null);
  const [sidebarOpen,   setSidebarOpen]   = useState(false);
  const [viewMode,      setViewMode]      = useState<"grid" | "list">("grid");

  /* Sync filters from URL params */
  const [filters, setFilters] = useState<FilterState>(() => ({
    query:        searchParams.get("q")       ?? "",
    subject:      (searchParams.get("subject") as BookCategory | "All") ?? "All",
    availability: (searchParams.get("avail")   as FilterState["availability"]) ?? "all",
    sort:         (searchParams.get("sort")    as FilterState["sort"]) ?? "relevance",
    format:       (searchParams.get("format")  as FilterState["format"]) ?? "all",
  }));

  /* Determine which API query to use */
  const apiQuery = useMemo(() => {
    if (filters.query.trim()) return filters.query.trim();
    if (filters.subject !== "All") return CATEGORY_QUERIES[filters.subject as BookCategory];
    return "academic university library research";
  }, [filters.query, filters.subject]);

  /* Fetch books from API */
  const fetchBooks = useCallback(async (q: string) => {
    setLoading(true);
    setError(null);
    try {
      const books = await searchBooks(q, 30);
      setAllBooks(books);
    } catch {
      setError("Failed to load books. Please check your connection and try again.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchBooks(apiQuery);
  }, [apiQuery, fetchBooks]);

  /* Apply client-side filters */
  const filteredBooks = useMemo(
    () => applyFilters(allBooks, filters),
    [allBooks, filters]
  );

  /* Update URL when filters change (for shareability & SEO) */
  const handleFilterChange = (newFilters: FilterState) => {
    setFilters(newFilters);
    const params = new URLSearchParams();
    if (newFilters.query)              params.set("q",       newFilters.query);
    if (newFilters.subject !== "All")  params.set("subject", newFilters.subject);
    if (newFilters.availability !== "all") params.set("avail", newFilters.availability);
    if (newFilters.sort !== "relevance")   params.set("sort",  newFilters.sort);
    if (newFilters.format !== "all")       params.set("format",newFilters.format);
    const qs = params.toString();
    router.replace(qs ? `/catalog?${qs}` : "/catalog", { scroll: false });
  };

  const resetFilters = () => handleFilterChange(DEFAULT_FILTERS);

  return (
    <>
      {/* ── Page header ── */}
      <div
        className="pt-24 pb-8 px-4 border-b"
        style={{ background: "var(--bg-surface)", borderColor: "var(--border)" }}
      >
        <div className="max-w-7xl mx-auto">
          <h1
            className="font-display text-3xl sm:text-4xl font-bold mb-2"
            style={{ color: "var(--text-primary)" }}
          >
            Book Catalog
          </h1>
          <p className="text-sm" style={{ color: "var(--text-secondary)" }}>
            Browse our entire collection — physical books and digital resources
          </p>

          {/* ── Search bar ── */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleFilterChange({ ...filters });
            }}
            role="search"
            aria-label="Search catalog"
            className="relative mt-5 max-w-2xl"
          >
            <Search
              size={16}
              className="absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
              style={{ color: "var(--text-muted)" }}
              aria-hidden
            />
            <label htmlFor="catalog-search" className="sr-only">
              Search books
            </label>
            <input
              id="catalog-search"
              type="search"
              value={filters.query}
              onChange={(e) =>
                handleFilterChange({ ...filters, query: e.target.value })
              }
              placeholder="Search title, author, ISBN, subject…"
              className="w-full pl-10 pr-4 py-3 rounded-xl border text-sm bg-[var(--bg-elevated)] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus-gold transition-colors"
              style={{ borderColor: "var(--border)" }}
            />
            {filters.query && (
              <button
                type="button"
                onClick={() => handleFilterChange({ ...filters, query: "" })}
                aria-label="Clear search"
                className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded"
              >
                <X size={14} style={{ color: "var(--text-muted)" }} />
              </button>
            )}
          </form>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex gap-7">
          {/* ── Desktop Sidebar ── */}
          <aside className="hidden lg:block w-64 flex-shrink-0">
            <FilterSidebar
              filters={filters}
              onChange={handleFilterChange}
              total={allBooks.length}
              filtered={filteredBooks.length}
            />
          </aside>

          {/* ── Main Content ── */}
          <main className="flex-1 min-w-0" aria-label="Book catalog results">
            {/* Toolbar */}
            <div className="flex items-center justify-between mb-5">
              <div className="flex items-center gap-3">
                {/* Mobile filter toggle */}
                <button
                  onClick={() => setSidebarOpen(true)}
                  className="lg:hidden flex items-center gap-2 px-3 py-2 rounded-lg border text-sm transition-colors hover:bg-[var(--bg-elevated)]"
                  style={{ borderColor: "var(--border)", color: "var(--text-secondary)" }}
                  aria-label="Open filters"
                  aria-expanded={sidebarOpen}
                >
                  <SlidersHorizontal size={14} />
                  Filters
                </button>

                <p className="text-sm" style={{ color: "var(--text-muted)" }}>
                  {loading ? (
                    <span className="flex items-center gap-1.5">
                      <Loader2 size={13} className="animate-spin" aria-hidden />
                      Loading…
                    </span>
                  ) : (
                    <span>
                      <strong style={{ color: "var(--text-primary)" }}>
                        {filteredBooks.length}
                      </strong>{" "}
                      result{filteredBooks.length !== 1 ? "s" : ""}
                    </span>
                  )}
                </p>
              </div>

              {/* View mode toggle */}
              <div
                className="flex items-center gap-1 p-1 rounded-lg border"
                style={{ borderColor: "var(--border)", background: "var(--bg-elevated)" }}
                role="group"
                aria-label="View mode"
              >
                <button
                  onClick={() => setViewMode("grid")}
                  aria-pressed={viewMode === "grid"}
                  aria-label="Grid view"
                  className={cn(
                    "p-1.5 rounded-md transition-colors",
                    viewMode === "grid" ? "text-[var(--accent)]" : "text-[var(--text-muted)]"
                  )}
                  style={{
                    background:
                      viewMode === "grid"
                        ? "color-mix(in srgb, var(--accent) 12%, transparent)"
                        : "transparent",
                  }}
                >
                  <Grid3X3 size={15} />
                </button>
                <button
                  onClick={() => setViewMode("list")}
                  aria-pressed={viewMode === "list"}
                  aria-label="List view"
                  className={cn(
                    "p-1.5 rounded-md transition-colors",
                    viewMode === "list" ? "text-[var(--accent)]" : "text-[var(--text-muted)]"
                  )}
                  style={{
                    background:
                      viewMode === "list"
                        ? "color-mix(in srgb, var(--accent) 12%, transparent)"
                        : "transparent",
                  }}
                >
                  <List size={15} />
                </button>
              </div>
            </div>

            {/* Error state */}
            {error && (
              <div
                className="mb-6 p-4 rounded-xl border text-sm flex items-center gap-3"
                style={{
                  background:  "color-mix(in srgb, #ef4444 8%, transparent)",
                  borderColor: "color-mix(in srgb, #ef4444 20%, transparent)",
                  color:       "#f87171",
                }}
                role="alert"
              >
                {error}
                <button
                  onClick={() => fetchBooks(apiQuery)}
                  className="ml-auto underline"
                >
                  Retry
                </button>
              </div>
            )}

            {/* ── Book Grid ── */}
            <AnimatePresence mode="wait">
              {loading ? (
                <motion.div
                  key="skeletons"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className={cn(
                    "grid gap-5",
                    viewMode === "grid"
                      ? "grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
                      : "grid-cols-1"
                  )}
                  aria-label="Loading books"
                  aria-busy="true"
                >
                  {Array.from({ length: 12 }).map((_, i) => (
                    <SkeletonCard key={i} />
                  ))}
                </motion.div>
              ) : filteredBooks.length === 0 ? (
                <motion.div
                  key="empty"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="grid"
                >
                  <EmptyState onReset={resetFilters} />
                </motion.div>
              ) : (
                <motion.div
                  key="grid"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className={cn(
                    "grid gap-5",
                    viewMode === "grid"
                      ? "grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
                      : "grid-cols-1 sm:grid-cols-2"
                  )}
                  role="list"
                  aria-label={`${filteredBooks.length} books found`}
                >
                  {filteredBooks.map((book, i) => (
                    <div key={book.key} role="listitem">
                      <BookCard
                        book={book}
                        onClick={setSelectedBook}
                        index={i}
                      />
                    </div>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </main>
        </div>
      </div>

      {/* ── Mobile Filter Drawer ── */}
      <AnimatePresence>
        {sidebarOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden"
              onClick={() => setSidebarOpen(false)}
              aria-hidden
            />
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="fixed inset-y-0 left-0 z-50 w-72 overflow-y-auto p-4 lg:hidden border-r"
              style={{
                background:  "var(--bg-surface)",
                borderColor: "var(--border)",
              }}
              role="dialog"
              aria-modal="true"
              aria-label="Filter panel"
            >
              <div className="flex items-center justify-between mb-4">
                <span
                  className="font-display text-lg font-semibold"
                  style={{ color: "var(--text-primary)" }}
                >
                  Filters
                </span>
                <button
                  onClick={() => setSidebarOpen(false)}
                  aria-label="Close filter panel"
                  className="p-2 rounded-lg hover:bg-[var(--bg-elevated)]"
                >
                  <X size={18} style={{ color: "var(--text-secondary)" }} />
                </button>
              </div>
              <FilterSidebar
                filters={filters}
                onChange={(f) => {
                  handleFilterChange(f);
                  setSidebarOpen(false);
                }}
                total={allBooks.length}
                filtered={filteredBooks.length}
              />
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* ── Book Detail Modal ── */}
      <BookModal book={selectedBook} onClose={() => setSelectedBook(null)} />
    </>
  );
}
