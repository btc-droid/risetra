export type ProjectType = "skripsi" | "tesis" | "disertasi" | "sinta" | "scopus";

export const PROJECT_TYPE_META: Record<
  ProjectType,
  { label: string; short: string; scope: string }
> = {
  skripsi: {
    label: "Skripsi",
    short: "S1",
    scope: "Bab 1-5 lengkap, bahasa Indonesia, format umum kampus.",
  },
  tesis: {
    label: "Tesis",
    short: "S2",
    scope: "Analisis lebih dalam, kontribusi teoretis lebih tegas.",
  },
  disertasi: {
    label: "Disertasi",
    short: "S3",
    scope: "Novelty dan orisinalitas harus paling jelas.",
  },
  sinta: {
    label: "Artikel Sinta",
    short: "Jurnal nasional",
    scope: "Artikel jurnal nasional terakreditasi, struktur IMRAD.",
  },
  scopus: {
    label: "Artikel Scopus",
    short: "Jurnal internasional",
    scope: "Draf artikel berbahasa Inggris, struktur IMRAD.",
  },
};

export type ChapterStatus = "draft" | "needs_review" | "reviewed" | "empty";

export type Citation = {
  /** Idi unik sitasi dalam dokumen. */
  id: string;
  refId: string;
  /** Label pendek yang tampil di teks, mis. (Davis, 1989). */
  label: string;
};

export type Block = {
  id: string;
  heading: string;
  prompt: string;
  body: string[];
  citationIds?: { refId: string; label: string }[];
  /** Catatan jujur yang ditampilkan di samping blok. */
  caution?: string;
  origin: "ai" | "user";
};

export type Chapter = {
  id: string;
  number: string;
  title: string;
  status: ChapterStatus;
  blocks: Block[];
};

export type Project = {
  id: string;
  title: string;
  type: ProjectType;
  campus?: string;
  field?: string;
  updatedAt: string;
  progress: number;
  chapters: Chapter[];
  createdAt: string;
  /** Ringkasan poin revisi yang disimpan dari Lab Revisi. */
  revisions?: string[];
};

export const CHAPTER_STATUS_LABEL: Record<ChapterStatus, string> = {
  draft: "Draf",
  needs_review: "Perlu ditinjau",
  reviewed: "Sudah ditinjau",
  empty: "Belum ada",
};

export function countCitationsInProject(project: Project): number {
  let n = 0;
  for (const ch of project.chapters) {
    for (const b of ch.blocks) {
      n += b.citationIds?.length ?? 0;
    }
  }
  return n;
}

export function uniqueRefsInProject(project: Project): string[] {
  const set = new Set<string>();
  for (const ch of project.chapters) {
    for (const b of ch.blocks) {
      for (const c of b.citationIds ?? []) set.add(c.refId);
    }
  }
  return [...set];
}

export function projectProgress(project: Project): number {
  const all = project.chapters.length;
  if (!all) return 0;
  let score = 0;
  for (const ch of project.chapters) {
    if (ch.status === "reviewed") score += 1;
    else if (ch.status === "draft" || ch.status === "needs_review") score += 0.5;
  }
  return Math.round((score / all) * 100);
}
