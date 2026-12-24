import type { DocxParagraph } from "./docx";
import { collectUsedRefs, formatAPA, safeFileName, citationLabel } from "./export";
import type { Project } from "@/data/types";
import { PROJECT_TYPE_META } from "@/data/types";

/** Susun paragraf untuk ekspor Word dari proyek. */
export function projectToParagraphs(project: Project): DocxParagraph[] {
  const out: DocxParagraph[] = [];

  out.push({ text: project.title.toUpperCase(), bold: true, size: 28, align: "center", spaceAfter: 120 });
  if (project.campus) {
    out.push({ text: project.campus, size: 22, align: "center", spaceAfter: 60 });
  }
  out.push({
    text: `${PROJECT_TYPE_META[project.type].label}${project.field ? " · " + project.field : ""}`,
    italic: true,
    size: 20,
    align: "center",
    spaceAfter: 240,
  });

  for (const ch of project.chapters) {
    out.push({
      text: `${ch.number} ${ch.title.toUpperCase()}`,
      bold: true,
      size: 26,
      align: "center",
      spaceBefore: 240,
      spaceAfter: 160,
      pageBreakBefore: out.length > 3,
    });

    if (ch.blocks.every((b) => b.body.length === 0)) {
      out.push({
        text: "[Bab ini belum diisi. Susun drafnya di Risetra, lalu ekspor ulang.]",
        italic: true,
        align: "center",
        spaceAfter: 160,
      });
      continue;
    }

    for (const b of ch.blocks) {
      if (b.body.length === 0) continue;
      out.push({ text: b.heading, bold: true, size: 24, spaceBefore: 120, spaceAfter: 80 });
      for (const para of b.body) {
        out.push({ text: para, align: "justify", firstLineIndent: 720, spaceAfter: 80 });
      }
    }
  }

  const refs = collectUsedRefs(project);
  out.push({
    text: "DAFTAR PUSTAKA",
    bold: true,
    size: 26,
    align: "center",
    spaceBefore: 240,
    spaceAfter: 160,
    pageBreakBefore: true,
  });

  if (refs.length === 0) {
    out.push({
      text: "[Belum ada referensi yang disitasi di teks.]",
      italic: true,
      align: "center",
      spaceAfter: 120,
    });
  } else {
    for (const ref of refs) {
      out.push({ text: formatAPA(ref), align: "justify", spaceAfter: 120 });
    }
  }

  out.push({
    text:
      "Dokumen ini diekspor dari demo Risetra. Sebelum dikumpulkan, periksa kembali isi, sitasi, dan format sesuai pedoman kampusmu.",
    italic: true,
    size: 18,
    align: "center",
    spaceBefore: 240,
  });

  return out;
}

export function docxFilename(project: Project): string {
  return `${safeFileName(project.title)}.docx`;
}

/** Daftar sitasi unik dengan label tampil, untuk ringkasan editor. */
export function citationListForChapter(chapter: Project["chapters"][number]) {
  const list: { refId: string; label: string; blockHeading: string }[] = [];
  for (const b of chapter.blocks) {
    for (const c of b.citationIds ?? []) {
      list.push({ ...c, blockHeading: b.heading });
    }
  }
  return list;
}

export { citationLabel };
