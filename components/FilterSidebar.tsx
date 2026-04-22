"use client";

import { motion } from "framer-motion";
import {
  Filter,
  BookOpen,
  CheckSquare,
  ArrowUpDown,
  Cpu,
  BookCopy,
  RotateCcw,
  ChevronDown,
} from "lucide-react";
import type { FilterState, BookCategory } from "@/types/book";
import { cn } from "@/lib/utils";
import { useState } from "react";

const CATEGORIES: Array<BookCategory | "All"> = [
  "All",
  "Engineering",
  "Sciences",
  "Literature",
  "Law",
  "Medicine",
  "Arts",
  "Social Sciences",
  "General",
];

const SORT_OPTIONS: Array<{ value: FilterState["sort"]; label: string }> = [
  { value: "relevance",  label: "Relevance"         },
  { value: "title_asc",  label: "Title: A → Z"      },
  { value: "title_desc", label: "Title: Z → A"      },
  { value: "year_new",   label: "Newest First"       },
  { value: "year_old",   label: "Oldest First"       },
];

const DEFAULT_FILTERS: FilterState = {
  query:        "",
  subject:      "All",
  availability: "all",
  format:       "all",
  sort:         "relevance",
};

interface FilterSidebarProps {
  filters:   FilterState;
  onChange:  (filters: FilterState) => void;
  total:     number;
  filtered:  number;
}

/* ── Collapsible section ── */
function Section({
  title,
  icon: Icon,
  children,
  defaultOpen = true,
}: {
  title: string;
  icon: React.ElementType;
  children: React.ReactNode;
  defaultOpen?: boolean;
}) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="border-b pb-4 mb-4" style={{ borderColor: "var(--border)" }}>
      <button
        onClick={() => setOpen((o) => !o)}
        className="flex items-center justify-between w-full mb-3 group"
        aria-expanded={open}
      >
        <div className="flex items-center gap-2">
          <Icon size={14} style={{ color: "var(--accent)" }} />
          <span className="text-xs font-semibold uppercase tracking-widest"
            style={{ color: "var(--text-muted)" }}>
            {title}
          </span>
        </div>
        <ChevronDown
          size={14}
          className="transition-transform duration-200"
          style={{
            color:     "var(--text-muted)",
            transform: open ? "rotate(180deg)" : "rotate(0deg)",
          }}
        />
      </button>
      {open && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          transition={{ duration: 0.2 }}
        >
          {children}
        </motion.div>
      )}
    </div>
  );
}

export function FilterSidebar({
  filters,
  onChange,
  total,
  filtered,
}: FilterSidebarProps) {
  const set = <K extends keyof FilterState>(key: K, value: FilterState[K]) =>
    onChange({ ...filters, [key]: value });

  const isDirty =
    filters.subject !== "All" ||
    filters.availability !== "all" ||
    filters.format !== "all" ||
    filters.sort !== "relevance";

  return (
    <aside
      className="rounded-2xl p-5 border sticky top-20"
      style={{
        background:  "var(--glass-bg)",
        borderColor: "var(--border)",
        backdropFilter: "blur(12px)",
      }}
      aria-label="Filter books"
    >
      {/* ── Header ── */}
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-2">
          <Filter size={16} style={{ color: "var(--accent)" }} />
          <span className="font-display font-semibold text-base"
            style={{ color: "var(--text-primary)" }}>
            Filters
          </span>
        </div>
        {isDirty && (
          <button
            onClick={() => onChange(DEFAULT_FILTERS)}
            aria-label="Reset all filters"
            className="flex items-center gap-1 text-[11px] px-2 py-1 rounded-lg transition-colors hover:bg-[var(--bg-elevated)]"
            style={{ color: "var(--accent)" }}
          >
            <RotateCcw size={11} /> Reset
          </button>
        )}
      </div>

      {/* Result count */}
      <p className="text-[11px] mb-4 pb-4 border-b"
        style={{ borderColor: "var(--border)", color: "var(--text-muted)" }}>
        Showing{" "}
        <strong style={{ color: "var(--accent)" }}>{filtered}</strong>
        {" "}of{" "}
        <strong style={{ color: "var(--text-secondary)" }}>{total}</strong>
        {" "}books
      </p>

      {/* ── Subject / Category ── */}
      <Section title="Subject" icon={BookOpen}>
        <div className="flex flex-col gap-0.5" role="group" aria-label="Subject filter">
          {CATEGORIES.map((cat) => {
            const active = filters.subject === cat;
            return (
              <button
                key={cat}
                onClick={() => set("subject", cat)}
                aria-pressed={active}
                className={cn(
                  "text-left px-3 py-2 rounded-lg text-sm transition-all",
                  active
                    ? "font-medium"
                    : "hover:bg-[var(--bg-elevated)]"
                )}
                style={{
                  background: active
                    ? "color-mix(in srgb, var(--accent) 14%, transparent)"
                    : undefined,
                  color: active ? "var(--accent)" : "var(--text-secondary)",
                }}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </Section>

      {/* ── Availability ── */}
      <Section title="Availability" icon={CheckSquare}>
        <div className="flex flex-col gap-2" role="group" aria-label="Availability filter">
          {(
            [
              { value: "all",       label: "All Books",          dot: "bg-gray-400" },
              { value: "available", label: "Available Now",      dot: "bg-emerald-400" },
              { value: "issued",    label: "Checked Out",        dot: "bg-rose-400" },
              { value: "reserved",  label: "Reserved",           dot: "bg-amber-400" },
            ] as const
          ).map(({ value, label, dot }) => {
            const active = filters.availability === value;
            return (
              <label
                key={value}
                className="flex items-center gap-3 cursor-pointer group"
              >
                <div
                  className={cn(
                    "w-4 h-4 rounded-full border-2 flex items-center justify-center transition-all",
                    active
                      ? "border-[var(--accent)]"
                      : "border-[var(--border)] group-hover:border-[var(--text-muted)]"
                  )}
                >
                  {active && (
                    <div className="w-2 h-2 rounded-full" style={{ background: "var(--accent)" }} />
                  )}
                </div>
                <input
                  type="radio"
                  name="availability"
                  value={value}
                  checked={active}
                  onChange={() => set("availability", value)}
                  className="sr-only"
                />
                <div className="flex items-center gap-2">
                  <span className={cn("w-1.5 h-1.5 rounded-full", dot)} />
                  <span className="text-sm" style={{ color: "var(--text-secondary)" }}>
                    {label}
                  </span>
                </div>
              </label>
            );
          })}
        </div>
      </Section>

      {/* ── Format ── */}
      <Section title="Format" icon={BookCopy}>
        <div className="flex gap-2" role="group" aria-label="Format filter">
          {(
            [
              { value: "all",      label: "All",     icon: null },
              { value: "physical", label: "Print",   icon: BookCopy },
              { value: "ebook",    label: "eBook",   icon: Cpu },
            ] as const
          ).map(({ value, label, icon: Icon }) => {
            const active = filters.format === value;
            return (
              <button
                key={value}
                onClick={() => set("format", value)}
                aria-pressed={active}
                className={cn(
                  "flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg text-xs font-medium border transition-all",
                  active ? "border-transparent" : "hover:bg-[var(--bg-elevated)]"
                )}
                style={{
                  background:  active
                    ? "color-mix(in srgb, var(--accent) 15%, transparent)"
                    : "transparent",
                  borderColor: active ? "var(--accent)" : "var(--border)",
                  color:       active ? "var(--accent)" : "var(--text-secondary)",
                }}
              >
                {Icon && <Icon size={11} />}
                {label}
              </button>
            );
          })}
        </div>
      </Section>

      {/* ── Sort ── */}
      <Section title="Sort By" icon={ArrowUpDown} defaultOpen={false}>
        <div className="flex flex-col gap-0.5" role="group" aria-label="Sort order">
          {SORT_OPTIONS.map(({ value, label }) => {
            const active = filters.sort === value;
            return (
              <button
                key={value}
                onClick={() => set("sort", value)}
                aria-pressed={active}
                className={cn(
                  "text-left px-3 py-2 rounded-lg text-sm transition-all",
                  active ? "font-medium" : "hover:bg-[var(--bg-elevated)]"
                )}
                style={{
                  background: active
                    ? "color-mix(in srgb, var(--accent) 14%, transparent)"
                    : undefined,
                  color: active ? "var(--accent)" : "var(--text-secondary)",
                }}
              >
                {label}
              </button>
            );
          })}
        </div>
      </Section>
    </aside>
  );
}
