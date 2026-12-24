import type { Block } from "@/data/types";
import { REFERENCE_BY_ID, type Reference } from "@/data/references";

/**
 * Temuan verifikasi sitasi untuk demo (tanpa AI).
 * - sitasi tanpa rujukan di pustaka -> "hilang"
 * - klaim angka/tahun tanpa sitasi -> "perlu dicek"
 * - referensi status needs-review -> "tinjau"
 */
export type Issue = {
  id: string;
  blockHeading: string;
  kind: "missing" | "review" | "claim";
  title: string;
  detail: string;
  refId?: string;
};

const NUMBER_CLAIM = /\b\d+(?:[.,]\d+)?\s?(?:%|persen|juta|ribu|orang|responden|tahun)\b/i;

export function scanProjectIssues(blocks: { block: Block }[]): Issue[] {
  const issues: Issue[] = [];
  for (const { block } of blocks) {
    for (const c of block.citationIds ?? []) {
      const ref: Reference | undefined = REFERENCE_BY_ID[c.refId];
      if (!ref) {
        issues.push({
          id: `missing-${block.id}-${c.refId}`,
          blockHeading: block.heading,
          kind: "missing",
          title: `Sitasi ${c.label} tidak ada di pustaka`,
          detail: "Tambahkan referensi yang benar atau hapus sitasi ini dari teks.",
        });
      } else if (ref.status === "needs-review") {
        issues.push({
          id: `review-${block.id}-${ref.id}`,
          blockHeading: block.heading,
          kind: "review",
          title: `${c.label} perlu ditinjau`,
          detail: ref.note,
          refId: ref.id,
        });
      }
    }
    for (const para of block.body) {
      if (NUMBER_CLAIM.test(para) && !para.includes("(") && !para.includes("dkk")) {
        issues.push({
          id: `claim-${block.id}-${para.slice(0, 16)}`,
          blockHeading: block.heading,
          kind: "claim",
          title: "Ada angka tanpa sumber",
          detail: "Paragraf ini memuat angka/statistik tanpa sitasi. Tambahkan sumber resmi atau hapus angkanya.",
        });
      }
    }
  }
  return issues;
}
