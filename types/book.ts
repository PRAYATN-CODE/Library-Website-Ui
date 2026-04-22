/* ─── Raw API Response from Open Library ─── */
export interface OpenLibraryDoc {
  key: string;                  // e.g. "/works/OL45804W"
  title: string;
  author_name?: string[];
  cover_i?: number;             // Cover image ID
  subject?: string[];
  first_publish_year?: number;
  isbn?: string[];
  publisher?: string[];
  language?: string[];
  edition_count?: number;
  ratings_average?: number;
  want_to_read_count?: number;
}

export interface OpenLibraryResponse {
  numFound: number;
  start: number;
  docs: OpenLibraryDoc[];
}

/* ─── App-Level Book (with extra app fields) ─── */
export interface Book extends OpenLibraryDoc {
  /** Randomly assigned for demo; in production comes from library DB */
  availability: "available" | "issued" | "reserved";
  /** Physical or digital resource */
  format: "physical" | "ebook";
  /** Physical shelf location, e.g. "Shelf 4, Row B" */
  shelf: string;
  /** Dewey category label */
  category: BookCategory;
}

export type BookCategory =
  | "Engineering"
  | "Sciences"
  | "Literature"
  | "Law"
  | "Medicine"
  | "Arts"
  | "Social Sciences"
  | "General";

/* ─── Filter / Sort State ─── */
export interface FilterState {
  query:        string;
  subject:      BookCategory | "All";
  availability: "all" | "available" | "issued" | "reserved";
  sort:         "relevance" | "title_asc" | "title_desc" | "year_new" | "year_old";
  format:       "all" | "physical" | "ebook";
}

/* ─── SEO / Metadata helpers ─── */
export interface PageMeta {
  title:       string;
  description: string;
  canonical:   string;
  ogImage?:    string;
}
