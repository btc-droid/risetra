"use client";

import { useMemo, useState } from "react";
import type { Project } from "@/data/types";
import { useProjects } from "@/lib/use-projects";
import { DEMO_COST, useCredits } from "@/lib/use-credits";
import { useStoredJson, writeStoredJson } from "@/lib/use-storage";

type RevItem = { id: string; text: string; hint: string; done: boolean };

type StoredRevision = {
  items: RevItem[];
  savedAt: string;
};

const EMPTY_REVISION: StoredRevision = { items: [], savedAt: "" };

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

/**
 * Lab Revisi: tempel catatan pembimbing, pecah jadi poin, lalu simpan poin
 * yang sudah dicentang ke proyek. Poin tersimpan per proyek di localStorage
 * sehingga tetap ada setelah pindah tab atau muat ulang.
 */
export function RevisiTab({ project }: { project: Project }) {
  const { updateProject } = useProjects();
  const { credits, spend } = useCredits();
  const [raw, setRaw] = useState("");
  const [items, setItems] = useState<RevItem[]>([]);
  const [kurangKredit, setKurangKredit] = useState(false);
  const [savedAt, setSavedAt] = useState<string | null>(null);
  const [simpanMsg, setSimpanMsg] = useState<string | null>(null);

  // Poin revisi yang sudah tersimpan untuk proyek ini (nilai awal dari localStorage).
  const storedKey = `risetra.revisi.${project.id}`;
  const stored = useStoredJson<StoredRevision>("local", storedKey, EMPTY_REVISION, EMPTY_REVISION);
  const savedItems = Array.isArray(stored?.items) ? stored.items : [];
  const projectSaved = Array.isArray(project.revisions) ? project.revisions : [];

  const allBlocks = useMemo(
    () => project.chapters.flatMap((c) => c.blocks.map((b) => ({ id: b.id, label: `${c.number} · ${b.heading}`, chapterId: c.id }))),
    [project.chapters],
  );
  const [targets, setTargets] = useState<Record<string, string>>({});

  const doneCount = items.filter((i) => i.done).length;

  function pecah() {
    if (!spend(DEMO_COST.revisi)) {
      setKurangKredit(true);
      return;
    }
    setKurangKredit(false);
    setSavedAt(null);
    setSimpanMsg(null);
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

  /** Simpan poin revisi yang sudah dicentang ke proyek. */
  function simpanRevisi() {
    const done = items.filter((i) => i.done);
    if (done.length === 0) {
      setSimpanMsg("Centang minimal satu poin dulu sebelum menyimpan.");
      return;
    }
    const now = new Date().toISOString();
    const merged = [
      ...savedItems.filter((s) => !done.some((d) => d.text === s.text)),
      ...done.map((d) => ({ ...d, id: `sim-${Date.now()}-${d.id}`, done: true })),
    ];
    writeStoredJson<StoredRevision>("local", storedKey, { items: merged, savedAt: now });
    // Catat ringkasan revisi di proyek agar ikut tersimpan di data proyek.
    updateProject(project.id, (p) => ({
      ...p,
      revisions: merged.map((r) => r.text),
    }));
    setSavedAt(now);
    setSimpanMsg(
      `${done.length} poin revisi disimpan ke proyek ini (total ${merged.length} poin tersimpan).`,
    );
    // Tandai poin yang sudah disimpan, tapi biarkan tetap tampil.
    setItems((prev) => prev.map((it) => (it.done ? { ...it, done: true } : it)));
  }

  function kirimKeEditor(item: RevItem) {
    const blockId = targets[item.id];
    if (!blockId) return;
    const found = allBlocks.find((b) => b.id === blockId);
    if (!found) return;
    updateProject(project.id, (p) => ({
      ...p,
      chapters: p.chapters.map((ch) =>
        ch.id !== found.chapterId
          ? ch
          : {
              ...ch,
              status: ch.status === "empty" ? "draft" : ch.status,
              blocks: ch.blocks.map((b) =>
                b.id === blockId
                  ? { ...b, origin: "ai", body: [...b.body, `[Catatan revisi] ${item.text}`] }
                  : b,
              ),
            },
      ),
    }));
    setItems((prev) => prev.map((it) => (it.id === item.id ? { ...it, done: true } : it)));
    setSimpanMsg(`Catatan revisi disisipkan ke ${found.label}.`);
  }

  const savedLabel = savedAt
    ? `Tersimpan ${new Date(savedAt).toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" })}`
    : stored?.savedAt
      ? `Tersimpan ${new Date(stored.savedAt).toLocaleDateString("id-ID", { day: "numeric", month: "short", year: "numeric" })}`
      : null;

  return (
    <div className="space-y-5">
      <div>
        <h3 className="font-display text-lg font-semibold text-ink">Lab Revisi</h3>
        <p className="mt-1 text-sm leading-relaxed text-ink-2">
          Tempel catatan pembimbing atau komentar penguji. Risetra memecahnya menjadi poin yang bisa
          dikerjakan satu per satu, lalu kamu centang yang sudah beres dan simpan.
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
          id="pecah-revisi"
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
        <div className="rounded-2xl border border-line bg-white p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-sm font-semibold text-ink">
              {items.length} poin revisi · {doneCount} dicentang
            </p>
            <button
              type="button"
              id="simpan-revisi"
              onClick={simpanRevisi}
              disabled={doneCount === 0}
              title={doneCount === 0 ? "Centang minimal satu poin dulu" : "Simpan poin yang sudah dicentang ke proyek"}
              className="rounded-full bg-moss-600 px-4 py-1.5 text-xs font-semibold text-white transition hover:bg-moss-700 disabled:cursor-not-allowed disabled:opacity-40"
            >
              Simpan revisi
            </button>
          </div>
          {savedLabel && (
            <p className="mt-2 text-xs font-medium text-moss-700">
              {savedLabel} · {Math.max(savedItems.length, projectSaved.length)} poin tersimpan di proyek ini.
            </p>
          )}
        </div>
      )}

      {simpanMsg && (
        <p
          role="status"
          aria-live="polite"
          className="rounded-xl border border-moss-200 bg-moss-50 px-3.5 py-2.5 text-xs font-medium leading-relaxed text-moss-700"
        >
          {simpanMsg}
        </p>
      )}

      {items.length > 0 && (
        <ul className="space-y-3" data-testid="daftar-poin-revisi">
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

      {(savedItems.length > 0 || projectSaved.length > 0) && (
        <div className="rounded-2xl border border-moss-200 bg-moss-50 p-4" data-testid="revisi-tersimpan">
          <p className="text-sm font-semibold text-moss-700">
            Revisi tersimpan di proyek ini ({Math.max(savedItems.length, projectSaved.length)} poin)
          </p>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-xs leading-relaxed text-moss-700">
            {(savedItems.length > 0
              ? savedItems.map((s) => ({ id: s.id, text: s.text }))
              : projectSaved.map((text, i) => ({ id: `proj-${i}`, text }))
            ).map((s) => (
              <li key={s.id}>{s.text}</li>
            ))}
          </ul>
        </div>
      )}

      <p className="rounded-xl border border-gold-400/50 bg-gold-100/60 px-3.5 py-2.5 text-xs leading-relaxed text-gold-600">
        Lab Revisi demo hanya memecah catatan dan menyisipkan pengingat. Ia tidak menulis ulang bab
        untukmu — perbaikan tetap kamu kerjakan di editor.
      </p>
    </div>
  );
}
