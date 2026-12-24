import { REFERENCE_BY_ID, type Reference } from "@/data/references";
import { PROJECT_TYPE_META, type Project } from "@/data/types";

/**
 * Label sitasi dalam teks: satu penulis -> (Davis, 1989);
 * dua penulis -> (Braun & Clarke, 2006); tiga atau lebih -> (Venkatesh dkk., 2003).
 */
export function citationLabel(ref: Reference): string {
  const y = ref.year;
  const a = ref.authors;
  if (a.length === 0) return `(Tanpa penulis, ${y})`;
  if (a.length === 1) return `(${a[0].family}, ${y})`;
  if (a.length === 2) return `(${a[0].family} & ${a[1].family}, ${y})`;
  return `(${a[0].family} dkk., ${y})`;
}

/** Nama pendek penulis untuk daftar pustaka: "Davis, F. D." */
export function authorInitials(author: { family: string; given: string }): string {
  if (!author.given) return author.family;
  const initials = author.given
    .split(/\s+/)
    .filter(Boolean)
    .map((part) => {
      const clean = part.replace(/[^A-Za-zÀ-ÿ]/g, "");
      return clean ? `${clean[0].toUpperCase()}.` : "";
    })
    .join(" ");
  return initials ? `${author.family}, ${initials}` : author.family;
}

export function apaAuthors(ref: Reference): string {
  const names = ref.authors.map(authorInitials);
  if (names.length === 0) return "";
  if (names.length === 1) return names[0];
  if (names.length <= 20) {
    return `${names.slice(0, -1).join(", ")}, & ${names[names.length - 1]}`;
  }
  return `${names.slice(0, 19).join(", ")}, ... ${names[names.length - 1]}`;
}

/** Referensi format APA edisi ke-7. */
export function formatAPA(ref: Reference): string {
  const authors = apaAuthors(ref);
  const year = ref.year;
  const title = ref.title.replace(/\.$/, "");
  const journal = ref.journal;
  const vol = ref.volume ? `, ${ref.volume}` : "";
  const issue = ref.issue ? `(${ref.issue})` : "";
  const pages = ref.pages ? `, ${ref.pages}` : "";
  const doi = `https://doi.org/${ref.doi}`;
  return `${authors} (${year}). ${title}. ${journal}${vol}${issue}${pages}. ${doi}`;
}

export function doiUrl(doi: string): string {
  return `https://doi.org/${doi}`;
}

export function safeFileName(title: string): string {
  const base = title
    .normalize("NFKD")
    .replace(/[^\w\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .slice(0, 60);
  return base || "risetra-dokumen";
}

export function collectUsedRefs(project: Project): Reference[] {
  const found = new Map<string, Reference>();
  for (const ch of project.chapters) {
    for (const b of ch.blocks) {
      for (const c of b.citationIds ?? []) {
        const ref = REFERENCE_BY_ID[c.refId];
        if (ref) found.set(ref.id, ref);
      }
    }
  }
  return [...found.values()].sort((a, b) => {
    const fa = a.authors[0]?.family ?? "";
    const fb = b.authors[0]?.family ?? "";
    return fa.localeCompare(fb, "id") || a.year - b.year;
  });
}

/**
 * Cek sitasi yang tidak punya rujukan valid di pustaka (misal hasil ketikan manual).
 * Mengembalikan daftar label yang tidak ditemukan.
 */
export function brokenCitations(project: Project): string[] {
  const missing = new Set<string>();
  for (const ch of project.chapters) {
    for (const b of ch.blocks) {
      for (const c of b.citationIds ?? []) {
        if (!REFERENCE_BY_ID[c.refId]) missing.add(c.label);
      }
    }
  }
  return [...missing];
}

export function projectTypeLabel(type: Project["type"]): string {
  return PROJECT_TYPE_META[type].label;
}
