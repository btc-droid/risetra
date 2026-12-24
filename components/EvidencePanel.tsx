"use client";

import { REFERENCE_BY_ID } from "@/data/references";
import { doiUrl, formatAPA } from "@/lib/export";

/**
 * Panel bukti sitasi: tampil di samping editor saat pengguna mengklik sitasi.
 * Semua informasi berasal dari metadata yang tersimpan di data/references.ts.
 */
export function EvidencePanel({
  refId,
  onClose,
}: {
  refId: string | null;
  onClose: () => void;
}) {
  if (!refId) return null;
  const ref = REFERENCE_BY_ID[refId];

  return (
    <aside
      aria-label="Bukti sitasi"
      className="rounded-2xl border border-line bg-white p-4 shadow-card"
    >
      <div className="flex items-start justify-between gap-3">
        <p className="text-[0.7rem] font-semibold uppercase tracking-wider text-ink-3">
          Bukti sitasi
        </p>
        <button
          type="button"
          onClick={onClose}
          aria-label="Tutup bukti sitasi"
          className="grid h-7 w-7 place-items-center rounded-full border border-line text-ink-2 hover:bg-paper-2"
        >
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
            <path d="M2.5 2.5l7 7M9.5 2.5l-7 7" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          </svg>
        </button>
      </div>

      {!ref ? (
        <div className="mt-3 rounded-xl border border-clay-200 bg-clay-50 p-3">
          <p className="text-sm font-semibold text-clay-700">Sitasi tidak ada di pustaka</p>
          <p className="mt-1 text-xs leading-relaxed text-clay-700">
            Rujukan ini tidak ditemukan di daftar pustaka proyek. Tambahkan referensi yang benar dari
            sumber resmi, atau hapus sitasinya dari teks.
          </p>
        </div>
      ) : (
        <div className="mt-3">
          <p className="font-display text-[1.1rem] font-semibold leading-snug text-ink">
            {ref.title}
          </p>
          <p className="mt-1.5 text-xs leading-relaxed text-ink-2">
            {ref.authors.map((a) => (a.given ? `${a.family}, ${a.given}` : a.family)).join("; ")}
          </p>
          <p className="mt-1 text-xs text-ink-3">
            {ref.journal} · {ref.year}
            {ref.volume ? ` · Vol. ${ref.volume}${ref.issue ? `(${ref.issue})` : ""}` : ""}
            {ref.pages ? `, hlm. ${ref.pages}` : ""}
          </p>

          <div className="mt-3 flex flex-wrap items-center gap-2">
            <span
              className={`rounded-full px-2.5 py-0.5 text-[0.7rem] font-semibold ${
                ref.status === "verified"
                  ? "bg-moss-100 text-moss-700"
                  : "bg-gold-100 text-gold-600"
              }`}
            >
              {ref.status === "verified" ? "✓ Metadata terverifikasi" : "! Perlu ditinjau"}
            </span>
            <a
              href={doiUrl(ref.doi)}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-line bg-paper px-2.5 py-0.5 font-mono text-[0.7rem] text-ink-2 hover:border-clay-400 hover:text-clay-600"
            >
              doi:{ref.doi} ↗
            </a>
          </div>

          <div className="mt-3 rounded-xl border border-line bg-paper-2/50 p-3">
            <p className="text-[0.68rem] font-semibold uppercase tracking-wider text-ink-3">
              Ringkasan pendukung
            </p>
            <p className="mt-1 text-[0.85rem] leading-relaxed text-ink-2">{ref.excerpt}</p>
            <p className="mt-2 text-[0.68rem] leading-relaxed text-ink-3">
              Ringkasan ini disusun untuk demo antarmuka, bukan abstrak resmi. Baca artikel aslinya
              sebelum mengutip langsung.
            </p>
          </div>

          <div className="mt-2 rounded-xl border border-gold-400/50 bg-gold-100/70 p-3">
            <p className="text-[0.68rem] font-semibold uppercase tracking-wider text-gold-600">
              Catatan batasan
            </p>
            <p className="mt-1 text-[0.85rem] leading-relaxed text-gold-600">{ref.note}</p>
          </div>

          <div className="mt-3">
            <p className="text-[0.68rem] font-semibold uppercase tracking-wider text-ink-3">
              Format daftar pustaka (APA 7)
            </p>
            <p className="mt-1 break-words rounded-lg bg-paper px-2.5 py-2 font-mono text-[0.7rem] leading-relaxed text-ink-2">
              {formatAPA(ref)}
            </p>
          </div>
        </div>
      )}
    </aside>
  );
}
