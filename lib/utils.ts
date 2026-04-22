import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/** Merge Tailwind classes safely */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** Truncate a string to maxLen characters */
export function truncate(str: string, maxLen: number): string {
  return str.length <= maxLen ? str : str.slice(0, maxLen).trimEnd() + "…";
}

/** Format author list: ["J. Doe", "A. Smith"] → "J. Doe, A. Smith" */
export function formatAuthors(
  authors: string[] | undefined,
  max = 2
): string {
  if (!authors || authors.length === 0) return "Unknown Author";
  const shown = authors.slice(0, max);
  const rest  = authors.length - shown.length;
  return shown.join(", ") + (rest > 0 ? ` +${rest} more` : "");
}

/** Convert a publish year to a readable decade label */
export function decadeLabel(year: number | undefined): string {
  if (!year) return "Unknown year";
  return `${year}s`.replace(/(\d{3})(\d)s/, "$1" + "0s");
}

/** Return a CSS class string for availability badge */
export function availabilityClass(
  status: "available" | "issued" | "reserved"
): string {
  switch (status) {
    case "available":
      return "bg-emerald-500/15 text-emerald-400 border-emerald-500/25";
    case "issued":
      return "bg-rose-500/15 text-rose-400 border-rose-500/25";
    case "reserved":
      return "bg-amber-500/15 text-amber-400 border-amber-500/25";
  }
}

/** Return a human-readable availability label */
export function availabilityLabel(
  status: "available" | "issued" | "reserved"
): string {
  switch (status) {
    case "available": return "Available";
    case "issued":    return "Checked Out";
    case "reserved":  return "Reserved";
  }
}

/** Build a stable "random-ish" placeholder color from a string key */
export function hashColor(str: string): string {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = str.charCodeAt(i) + ((hash << 5) - hash);
  }
  const colors = [
    "from-violet-900 to-indigo-800",
    "from-blue-900 to-cyan-800",
    "from-emerald-900 to-teal-800",
    "from-amber-900 to-orange-800",
    "from-rose-900 to-pink-800",
    "from-slate-800 to-slate-700",
  ];
  return colors[Math.abs(hash) % colors.length];
}
