"use client";

import { REFERENCE_BY_ID } from "@/data/references";
import { formatAPA } from "@/lib/export";

/**
 * Mini "pustaka" proyek: tambah referensi dari data contoh yang sudah punya
 * metadata Crossref, atau ketik manual (akan ditandai belum terverifikasi).
 */
export function PustakaTab({
  citedIds,
  manualRefs,
  onAddManual,
  onRemoveManual,
  onOpenRef,
}: {
  citedIds: string[];
  manualRefs: { id: string; text: string }[];
  onAddManual: (text: string) => void;
  onRemoveManual: (id: string) => void;
  onOpenRef: (refId: string) => void;
}) {
  return (
    <div className="space-y-5">
      <div>
        <h3 className="font-display text-lg font-semibold text-ink">Rujukan terpakai di proyek ini</h3>
        <p className="mt-1 text-sm text-ink-2">
          Daftar pustaka disusun otomatis dari sitasi yang ada di teks. Klik judul untuk melihat bukti
          dan format APA lengkapnya.
        </p>
        {citedIds.length === 0 ? (
          <p className="mt-3 rounded-xl border border-dashed border-line bg-white/60 px-4 py-5 text-sm text-ink-3">
            Belum ada referensi yang disitasi. Buka menu <strong>Referensi</strong> untuk menambahkan.
          </p>
        ) : (
          <ul className="mt-3 space-y-2">
            {citedIds.map((id) => {
              const ref = REFERENCE_BY_ID[id];
              return (
                <li key={id}>
                  <button
                    type="button"
                    onClick={() => onOpenRef(id)}
                    className="w-full rounded-xl border border-line bg-white px-4 py-3 text-left transition hover:border-clay-400"
                  >
                    {ref ? (
                      <>
                        <span className="block text-sm font-medium leading-snug text-ink">
                          {ref.title}
                        </span>
                        <span className="mt-1 block text-xs text-ink-2">
                          {ref.authors.map((a) => a.family).join(", ")} · {ref.journal} · {ref.year}
                        </span>
                        <span className="mt-1 block break-all font-mono text-[0.68rem] text-ink-3">
                          doi:{ref.doi}
                          <span className="ml-1.5 font-sans font-semibold text-clay-600">
                            Lihat bukti &amp; format APA →
                          </span>
                        </span>
                      </>
                    ) : (
                      <>
                        <span className="block text-sm font-medium text-clay-700">
                          Rujukan tidak ditemukan di pustaka contoh
                        </span>
                        <span className="mt-1 block text-xs text-ink-2">
                          Sitasi ini menyimpan ID <span className="font-mono">{id}</span> yang tidak
                          ada padanannya. Hapus dari teks atau ganti dengan referensi yang benar.
                        </span>
                      </>
                    )}
                  </button>
                </li>
              );
            })}
          </ul>
        )}
        {citedIds.some((id) => REFERENCE_BY_ID[id]) && (
          <details className="mt-3 rounded-xl border border-line bg-paper-2/50 px-4 py-3">
            <summary className="cursor-pointer text-xs font-semibold text-ink-2">
              Lihat pratinjau format APA
            </summary>
            <ul className="mt-2 space-y-2">
              {citedIds
                .map((id) => REFERENCE_BY_ID[id])
                .filter(Boolean)
                .map((ref) => (
                  <li
                    key={ref.id}
                    className="break-words rounded-lg bg-white px-3 py-2 font-mono text-[0.68rem] leading-relaxed text-ink-2"
                  >
                    {formatAPA(ref)}
                  </li>
                ))}
            </ul>
          </details>
        )}
      </div>

      <div>
        <h3 className="font-display text-lg font-semibold text-ink">Catatan referensi manual</h3>
        <p className="mt-1 text-sm text-ink-2">
          Referensi yang kamu ketik sendiri akan selalu ditandai belum terverifikasi. Jangan pakai
          referensi yang tidak bisa kamu buka sumbernya.
        </p>
        <ManualRefForm onAdd={onAddManual} />
        {manualRefs.length > 0 && (
          <ul className="mt-3 space-y-2">
            {manualRefs.map((r) => (
              <li
                key={r.id}
                className="flex items-start justify-between gap-3 rounded-xl border border-gold-400/50 bg-gold-100/50 px-4 py-3"
              >
                <div>
                  <span className="block text-[0.68rem] font-semibold uppercase tracking-wide text-gold-600">
                    Belum terverifikasi
                  </span>
                  <span className="mt-0.5 block text-sm text-ink">{r.text}</span>
                </div>
                <button
                  type="button"
                  onClick={() => onRemoveManual(r.id)}
                  className="shrink-0 rounded-full border border-line bg-white px-2.5 py-1 text-xs font-semibold text-ink-2"
                >
                  Hapus
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

import { useState } from "react";

function ManualRefForm({ onAdd }: { onAdd: (text: string) => void }) {
  const [text, setText] = useState("");
  return (
    <form
      className="mt-3 flex flex-col gap-2 sm:flex-row"
      onSubmit={(e) => {
        e.preventDefault();
        if (text.trim().length < 12) return;
        onAdd(text.trim());
        setText("");
      }}
    >
      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Tulis referensi lengkap atau tempel DOI…"
        aria-label="Referensi manual"
        className="flex-1 rounded-xl border border-line bg-white px-3.5 py-2.5 text-sm text-ink outline-none placeholder:text-ink-3 focus:border-clay-400 focus:ring-2 focus:ring-clay-100"
      />
      <button
        type="submit"
        className="rounded-full border border-ink/15 bg-white px-4 py-2.5 text-sm font-semibold text-ink hover:border-ink/30"
      >
        Tambah manual
      </button>
    </form>
  );
}
