"use client";

import { useMemo, useState } from "react";
import type { Project } from "@/data/types";
import { useProjects } from "@/lib/use-projects";
import { DEMO_COST, useCredits } from "@/lib/use-credits";

type RevItem = { id: string; text: string; done: boolean; hint: string };

/** Pecah catatan dosen menjadi poin-poin revisi (aturan sederhana, demo lokal). */
function splitNotes(raw: string): { text: string; hint: string }[] {
  const cleaned = raw
    .replace(/\r/g, "")
    .split(/\n+|(?<=[.!?])\s+(?=[A-Z0-9"'])/)
    .map((s) => s.replace(/^\s*[-•*\d.)]+\s*/, "").trim())
    .filter((s) => s.length > 3);
  return cleaned.map((text) => {
    const low = text.toLowerCase();
    let hint = "Tandai sub-bab yang terdampak, lalu perbaiki kalimatnya di editor.";
    if (low.includes("judul")) hint = "Cek keselarasan judul dengan variabel di Bab I dan II.";
    else if (low.includes("rumusan") || low.includes("tujuan")) hint = "Pastikan rumusan masalah dan tujuan berurutan dan selaras.";
    else if (low.includes("metode") || low.includes("sampel") || low.includes("populasi")) hint = "Cek kesesuaian Bab III: desain, sampel, dan analisis.";
    else if (low.includes("referensi") || low.includes("pustaka") || low.includes("sitasi")) hint = "Buka tab Pustaka dan tinjau referensi yang ditandai belum terverifikasi.";
    else if (low.includes("bahasa") || low.includes("kalimat") || low.includes("parafrase")) hint = "Gunakan fitur Parafrase, lalu baca ulang hasilnya.";
    return { text, hint };
  });
}

export function RevisiTab({ project }: { project: Project }) {
  const { updateBlock } = useProjects();
  const { credits, spend } = useCredits();
  const [raw, setRaw] = useState("");
  const [items, setItems] = useState<RevItem[]>([]);
  const [kurangKredit, setKurangKredit] = useState(false);

  const allBlocks = useMemo(
    () => project.chapters.flatMap((c) => c.blocks.map((b) => ({ id: b.id, label: `${c.number} · ${b.heading}`, chapterId: c.id }))),
    [project.chapters],
  );
  const [targets, setTargets] = useState<Record<string, string>>({});

  function pecah() {
    if (!spend(DEMO_COST.revisi)) {
      setKurangKredit(true);
      return;
    }
    setKurangKredit(false);
    const parts = splitNotes(raw);
    setItems(
      parts.map((p, i) => ({
        id: `rev-${Date.now()}-${i}`,
        text: p.text,
        hint: p.hint,
        done: false,
      })),
    );
  }

  function kirimKeEditor(item: RevItem) {
    const blockId = targets[item.id];
    if (!blockId) return;
    const found = allBlocks.find((b) => b.id === blockId);
    if (!found) return;
    updateBlock(project.id, found.chapterId, blockId, (b) => ({
      ...b,
      origin: "ai",
      body: [...b.body, `[Catatan revisi] ${item.text}`],
    }));
    setItems((prev) => prev.map((it) => (it.id === item.id ? { ...it, done: true } : it)));
  }

  return (
    <div className="space-y-5">
      <div>
        <h3 className="font-display text-lg font-semibold text-ink">Lab Revisi</h3>
        <p className="mt-1 text-sm leading-relaxed text-ink-2">
          Tempel catatan pembimbing atau komentar penguji. Risetra memecahnya menjadi poin yang bisa
          dikerjakan satu per satu, lalu kamu teruskan ke sub-bab yang relevan.
        </p>
      </div>

      <div>
        <label htmlFor="rev-notes" className="text-sm font-medium text-ink">
          Catatan dosen
        </label>
        <textarea
          id="rev-notes"
          value={raw}
          onChange={(e) => setRaw(e.target.value)}
          rows={4}
          placeholder="Contoh: Rumusan masalah belum selaras dengan tujuan. Tambahkan referensi terbaru di latar belakang. Metode sampel kurang jelas."
          className="mt-1.5 w-full resize-y rounded-xl border border-line bg-white px-3.5 py-3 text-sm leading-relaxed outline-none placeholder:text-ink-3 focus:border-clay-400 focus:ring-2 focus:ring-clay-100"
        />
        <button
          type="button"
          onClick={pecah}
          disabled={raw.trim().length < 5}
          className="mt-2 rounded-full bg-clay-500 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-clay-600 disabled:cursor-not-allowed disabled:opacity-50"
        >
          Pecah jadi poin revisi
        </button>
        <p className="mt-2 text-xs text-ink-3">
          Biaya demo: {DEMO_COST.revisi} kredit · sisa {credits.remaining}
        </p>
        {kurangKredit && (
          <p className="mt-2 rounded-lg border border-gold-400/50 bg-gold-100/70 px-3 py-2 text-xs leading-relaxed text-gold-600">
            Kredit demo tidak cukup untuk memecah catatan (butuh {DEMO_COST.revisi}, sisa{" "}
            {credits.remaining}).
          </p>
        )}
      </div>

      {items.length > 0 && (
        <ul className="space-y-3">
          {items.map((item) => (
            <li
              key={item.id}
              className={`rounded-2xl border p-4 ${
                item.done ? "border-moss-200 bg-moss-50" : "border-line bg-white"
              }`}
            >
              <label className="flex items-start gap-2.5">
                <input
                  type="checkbox"
                  checked={item.done}
                  onChange={() =>
                    setItems((prev) =>
                      prev.map((it) => (it.id === item.id ? { ...it, done: !it.done } : it)),
                    )
                  }
                  className="mt-1 accent-moss-500"
                />
                <span className={`text-sm font-medium ${item.done ? "text-moss-700 line-through" : "text-ink"}`}>
                  {item.text}
                </span>
              </label>
              <p className="mt-1.5 pl-6 text-xs text-ink-3">{item.hint}</p>
              <div className="mt-2.5 flex flex-wrap items-center gap-2 pl-6">
                <select
                  value={targets[item.id] ?? ""}
                  onChange={(e) => setTargets((t) => ({ ...t, [item.id]: e.target.value }))}
                  aria-label="Pilih sub-bab tujuan"
                  className="rounded-full border border-line bg-paper px-3 py-1.5 text-xs text-ink-2"
                >
                  <option value="">Pilih sub-bab…</option>
                  {allBlocks.map((b) => (
                    <option key={b.id} value={b.id}>
                      {b.label}
                    </option>
                  ))}
                </select>
                <button
                  type="button"
                  disabled={!targets[item.id]}
                  onClick={() => kirimKeEditor(item)}
                  className="rounded-full border border-ink/15 bg-white px-3 py-1.5 text-xs font-semibold text-ink hover:border-ink/30 disabled:opacity-40"
                >
                  Sisipkan sebagai catatan di sub-bab
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}

      <p className="rounded-xl border border-gold-400/50 bg-gold-100/60 px-3.5 py-2.5 text-xs leading-relaxed text-gold-600">
        Lab Revisi demo hanya memecah catatan dan menyisipkan pengingat. Ia tidak menulis ulang bab
        untukmu — perbaikan tetap kamu kerjakan di editor.
      </p>
    </div>
  );
}
