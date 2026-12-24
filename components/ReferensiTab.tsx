"use client";

import { useState } from "react";
import {
  REFERENCES,
  REFERENCE_BY_ID,
  type Reference,
} from "@/data/references";
import { doiUrl } from "@/lib/export";
import { EvidencePanel } from "./EvidencePanel";

function scoreRef(ref: Reference, keywords: string[], raw: string): number {
  const hay = [
    ref.title,
    ref.journal,
    ...ref.topics,
    ref.authors.map((a) => a.family).join(" "),
  ]
    .join(" ")
    .toLowerCase();
  let score = 0;
  for (const k of keywords) {
    if (hay.includes(k)) score += 2;
  }
  if (raw && hay.includes(raw.toLowerCase())) score += 1;
  return score;
}

/**
 * Tab Referensi di ruang kerja: pecarian di data contoh, tambah/menghapus
 * sitasi pada blok yang sedang dipilih.
 */
export function ReferensiTab({
  topic,
  activeBlockHeading,
  activeBlockId,
  blockOptions,
  onSelectBlock,
  attachedIds,
  onAttach,
  onDetach,
  onCloseEvidence,
}: {
  topic: string;
  activeBlockHeading: string | null;
  activeBlockId: string | null;
  blockOptions: { id: string; label: string }[];
  onSelectBlock: (blockId: string) => void;
  attachedIds: string[];
  onAttach: (ref: Reference) => void;
  onDetach: (refId: string) => void;
  onCloseEvidence: () => void;
}) {
  const [query, setQuery] = useState("");
  const [evidenceId, setEvidenceId] = useState<string | null>(null);
  const [showAll, setShowAll] = useState(false);

  const keywords = topic
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s]/gu, " ")
    .split(/\s+/)
    .filter((w) => w.length > 3);

  const ranked = [...REFERENCES]
    .map((r) => ({ ref: r, score: scoreRef(r, keywords, query) }))
    .sort((a, b) => b.score - a.score);

  const filtered = query.trim()
    ? ranked.filter(({ ref }) =>
        [ref.title, ref.journal, ref.doi, ...ref.topics]
          .join(" ")
          .toLowerCase()
          .includes(query.trim().toLowerCase()),
      )
    : showAll
      ? ranked
      : ranked.filter((r) => r.score > 0);

  const suggestions = (query.trim() ? filtered : filtered.length ? filtered : ranked).slice(0, 8);

  return (
    <div className="space-y-5">
      <div>
        <h3 className="font-display text-lg font-semibold text-ink">Cari referensi contoh</h3>
        <p className="mt-1 text-sm leading-relaxed text-ink-2">
          {activeBlockHeading ? (
            <>
              Menambahkan sitasi ke <strong className="text-ink">{activeBlockHeading}</strong>. Tombol
              &ldquo;Sitasi di blok ini&rdquo; menyisipkan rujukan ke sub-bab tersebut.
            </>
          ) : (
            "Pilih sub-bab tujuan di bawah bila ingin sitasi langsung disisipkan ke blok itu."
          )}
        </p>
        <div className="mt-3">
          <label htmlFor="ref-blok" className="text-xs font-semibold text-ink-2">
            Sub-bab tujuan sitasi
          </label>
          <select
            id="ref-blok"
            value={activeBlockId ?? ""}
            onChange={(e) => onSelectBlock(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-line bg-white px-3 py-2.5 text-sm text-ink outline-none focus:border-clay-400 focus:ring-2 focus:ring-clay-100"
          >
            <option value="">— Pilih sub-bab —</option>
            {blockOptions.map((b) => (
              <option key={b.id} value={b.id}>
                {b.label}
              </option>
            ))}
          </select>
          {!activeBlockId && (
            <p className="mt-1.5 text-xs text-gold-600">
              Belum ada sub-bab yang dipilih, jadi tombol sitasi masih nonaktif.
            </p>
          )}
        </div>
        <div className="relative mt-3">
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cari topik, penulis, atau DOI…"
            aria-label="Cari referensi"
            className="w-full rounded-full border border-line bg-white py-2.5 pl-4 pr-4 text-sm text-ink outline-none placeholder:text-ink-3 focus:border-clay-400 focus:ring-2 focus:ring-clay-100"
          />
        </div>
        <button
          type="button"
          onClick={() => setShowAll((v) => !v)}
          className="mt-2 text-xs font-semibold text-clay-600 underline-offset-2 hover:underline"
        >
          {showAll ? "Sembunyikan daftar penuh" : "Tampilkan semua referensi contoh"}
        </button>
      </div>

      <ul className="space-y-2.5">
        {suggestions.length === 0 && (
          <li className="rounded-xl border border-dashed border-line bg-white/60 px-4 py-5 text-sm text-ink-3">
            Tidak ada referensi contoh yang cocok. Coba kata kunci lain atau tampilkan semua.
          </li>
        )}
        {suggestions.map(({ ref }) => {
          const attached = attachedIds.includes(ref.id);
          return (
            <li key={ref.id} className="rounded-xl border border-line bg-white p-3.5">
              <div className="flex items-start justify-between gap-2">
                <p className="text-sm font-semibold leading-snug text-ink">{ref.title}</p>
                <span
                  className={`shrink-0 rounded-full px-2 py-0.5 text-[0.65rem] font-semibold ${
                    ref.status === "verified"
                      ? "bg-moss-100 text-moss-700"
                      : "bg-gold-100 text-gold-600"
                  }`}
                >
                  {ref.status === "verified" ? "Terverifikasi" : "Tinjau"}
                </span>
              </div>
              <p className="mt-1 text-xs leading-relaxed text-ink-2">
                {ref.authors.map((a) => a.family).join(", ")} · {ref.journal} · {ref.year}
                {ref.volume ? ` · ${ref.volume}${ref.issue ? `(${ref.issue})` : ""}` : ""}
                {ref.pages ? `, ${ref.pages}` : ""}
              </p>
              <p className="mt-1 break-all font-mono text-[0.68rem] text-ink-3">doi:{ref.doi}</p>
              <div className="mt-2.5 flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => onAttach(ref)}
                  disabled={attached || !activeBlockId}
                  title={!activeBlockId ? "Pilih sub-bab tujuan dulu" : undefined}
                  className={`rounded-full px-3 py-1 text-xs font-semibold transition ${
                    attached
                      ? "cursor-default bg-moss-100 text-moss-700"
                      : !activeBlockId
                        ? "cursor-not-allowed bg-paper-3 text-ink-3"
                        : "bg-clay-500 text-white hover:bg-clay-600"
                  }`}
                >
                  {attached ? "Tersitasi di blok ini" : "Sitasi di blok ini"}
                </button>
                {attached && (
                  <button
                    type="button"
                    onClick={() => onDetach(ref.id)}
                    className="rounded-full border border-line bg-paper px-3 py-1 text-xs font-semibold text-ink-2 hover:border-ink/25"
                  >
                    Lepas
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setEvidenceId(evidenceId === ref.id ? null : ref.id)}
                  className="rounded-full border border-line bg-paper px-3 py-1 text-xs font-semibold text-ink-2 hover:border-ink/25"
                >
                  {evidenceId === ref.id ? "Tutup bukti" : "Lihat bukti"}
                </button>
                <a
                  href={doiUrl(ref.doi)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border border-line bg-paper px-3 py-1 text-xs font-semibold text-ink-2 hover:border-ink/25"
                >
                  doi.org ↗
                </a>
              </div>
              {evidenceId === ref.id && (
                <div className="mt-3">
                  <EvidencePanel
                    refId={REFERENCE_BY_ID[ref.id] ? ref.id : null}
                    onClose={() => {
                      setEvidenceId(null);
                      onCloseEvidence();
                    }}
                  />
                </div>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
