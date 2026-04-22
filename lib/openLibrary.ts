import type {
  Book,
  BookCategory,
  FilterState,
  OpenLibraryDoc,
  OpenLibraryResponse,
} from "@/types/book";

/* ─── Constants ─────────────────────────────────────────────── */

export const COVER_BASE = "https://covers.openlibrary.org/b/id";
export const OL_SEARCH  = "https://openlibrary.org/search.json";

/** Pre-defined search queries per category for the catalog page */
export const CATEGORY_QUERIES: Record<BookCategory, string> = {
  Engineering:      "software engineering programming",
  Sciences:         "physics chemistry biology",
  Literature:       "classic literature fiction novels",
  Law:              "constitutional law jurisprudence",
  Medicine:         "medical clinical anatomy",
  Arts:             "art design painting",
  "Social Sciences":"sociology psychology philosophy",
  General:          "academic university research",
};

export const SHELF_LOCATIONS = [
  "Shelf 1, Row A", "Shelf 1, Row B", "Shelf 2, Row A", "Shelf 2, Row B",
  "Shelf 3, Row A", "Shelf 3, Row C", "Shelf 4, Row B", "Shelf 4, Row D",
  "Shelf 5, Row A", "Shelf 5, Row B", "Shelf 6, Row C", "Digital Archive",
];

/* ─── Build cover image URL ─────────────────────────────────── */

/**
 * Returns the Open Library cover URL for a given cover ID.
 * Size: S (small) | M (medium) | L (large)
 */
export function getCoverUrl(
  coverId: number | undefined,
  size: "S" | "M" | "L" = "M"
): string | null {
  if (!coverId) return null;
  return `${COVER_BASE}/${coverId}-${size}.jpg`;
}

/* ─── Enrich raw API docs to app Book type ───────────────────── */

function randomPick<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function inferCategory(doc: OpenLibraryDoc): BookCategory {
  const subjects = (doc.subject ?? []).join(" ").toLowerCase();
  const title    = doc.title.toLowerCase();
  const combined = subjects + " " + title;

  if (/engineer|software|computer|program|machine|circuit/.test(combined)) return "Engineering";
  if (/physics|chem|bio|science|math|astro|quantum/.test(combined))        return "Sciences";
  if (/novel|fiction|poetry|drama|literature|story/.test(combined))        return "Literature";
  if (/law|legal|court|justice|constitution/.test(combined))               return "Law";
  if (/medic|clinical|anatomy|pharmac|health/.test(combined))              return "Medicine";
  if (/art|design|paint|sculpt|architect|music/.test(combined))            return "Arts";
  if (/sociol|psychol|philos|anthrop|econom/.test(combined))               return "Social Sciences";
  return "General";
}

export function enrichDoc(doc: OpenLibraryDoc): Book {
  const rand = Math.random();
  return {
    ...doc,
    availability: rand < 0.55 ? "available" : rand < 0.8 ? "issued" : "reserved",
    format:       Math.random() > 0.3 ? "physical" : "ebook",
    shelf:        randomPick(SHELF_LOCATIONS),
    category:     inferCategory(doc),
  };
}

/* ─── Fetch helpers ──────────────────────────────────────────── */

/**
 * Search Open Library and return enriched Book objects.
 * Works in both Server Components and client-side code.
 */
export async function searchBooks(
  query: string,
  limit = 20
): Promise<Book[]> {
  try {
    const url = `${OL_SEARCH}?q=${encodeURIComponent(query)}&limit=${limit}&fields=key,title,author_name,cover_i,subject,first_publish_year,isbn,publisher,edition_count,ratings_average`;
    const res  = await fetch(url, { next: { revalidate: 3600 } }); // Cache 1h
    if (!res.ok) throw new Error(`API error ${res.status}`);
    const data: OpenLibraryResponse = await res.json();
    return data.docs.map(enrichDoc);
  } catch {
    console.warn("[openLibrary] fetch failed, returning empty list");
    return [];
  }
}

/**
 * Fetch trending / featured books for the homepage hero section.
 * Uses several popular academic search terms.
 */
export async function fetchFeaturedBooks(): Promise<Book[]> {
  const queries = [
    "artificial intelligence deep learning",
    "world history civilization",
    "quantum mechanics feynman",
  ];

  const results = await Promise.allSettled(
    queries.map((q) => searchBooks(q, 6))
  );

  const books: Book[] = [];
  results.forEach((r) => {
    if (r.status === "fulfilled") books.push(...r.value);
  });

  // De-duplicate by key
  const seen  = new Set<string>();
  return books.filter((b) => {
    if (seen.has(b.key)) return false;
    seen.add(b.key);
    return true;
  });
}

/* ─── Client-side filtering ──────────────────────────────────── */

export function applyFilters(books: Book[], filters: FilterState): Book[] {
  let result = [...books];

  // Text search (title / author)
  if (filters.query.trim()) {
    const q = filters.query.toLowerCase();
    result = result.filter(
      (b) =>
        b.title.toLowerCase().includes(q) ||
        b.author_name?.some((a) => a.toLowerCase().includes(q))
    );
  }

  // Category / subject filter
  if (filters.subject !== "All") {
    result = result.filter((b) => b.category === filters.subject);
  }

  // Availability filter
  if (filters.availability !== "all") {
    result = result.filter((b) => b.availability === filters.availability);
  }

  // Format filter
  if (filters.format !== "all") {
    result = result.filter((b) => b.format === filters.format);
  }

  // Sort
  switch (filters.sort) {
    case "title_asc":
      result.sort((a, b) => a.title.localeCompare(b.title));
      break;
    case "title_desc":
      result.sort((a, b) => b.title.localeCompare(a.title));
      break;
    case "year_new":
      result.sort(
        (a, b) => (b.first_publish_year ?? 0) - (a.first_publish_year ?? 0)
      );
      break;
    case "year_old":
      result.sort(
        (a, b) => (a.first_publish_year ?? 0) - (b.first_publish_year ?? 0)
      );
      break;
    default:
      break; // "relevance" = API order
  }

  return result;
}
