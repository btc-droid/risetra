"use client";

import { useState } from "react";
import { brainstormTitles, type TitleIdea } from "@/lib/brainstorm";
import type { Project } from "@/data/types";
import { useProjects } from "@/lib/use-projects";
import { DEMO_COST, FREE_CREDITS, useCredits } from "@/lib/use-credits";

export function JudulTab({ project }: { project: Project }) {
  const { updateProject } = useProjects();
  const { credits, spend } = useCredits();
  const [topic, setTopic] = useState("");
  const [result, setResult] = useState<{ topic: string; ideas: TitleIdea[] } | null>(null);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);
  const [kurangKredit, setKurangKredit] = useState(false);

  function run() {
    if (!spend(DEMO_COST.judul)) {
      setKurangKredit(true);
      return;
    }
    setKurangKredit(false);
    setResult(brainstormTitles(topic));
    setCopiedIndex(null);
  }

  async function copy(title: string, i: number) {
    try {
      await navigator.clipboard.writeText(title);
      setCopiedIndex(i);
      setTimeout(() => setCopiedIndex(null), 1500);
    } catch {
      setCopiedIndex(null);
    }
  }

  function pakaiJudul(title: string) {
    updateProject(project.id, (p) => ({ ...p, title }));
  }

  return (
    <div className="space-y-5">
      <div>
        <h3 className="font-display text-lg font-semibold text-ink">Brainstorming Judul</h3>
        <p className="mt-1 text-sm leading-relaxed text-ink-2">
          Tulis topik kasarmu — satu frasa pun cukup. Demo ini memakai templat aturan sederhana untuk
          memberi beberapa arah judul. Anggap semuanya bahan diskusi dengan dosen, bukan judul final.
        </p>
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          run();
        }}
        className="flex flex-col gap-2 sm:flex-row"
      >
        <label htmlFor="judul-topik" className="sr-only">
          Topik penelitian
        </label>
        <input
          id="judul-topik"
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          placeholder="Mis. literasi digital mahasiswa Makassar"
          className="flex-1 rounded-xl border border-line bg-white px-3.5 py-2.5 text-sm outline-none placeholder:text-ink-3 focus:border-clay-400 focus:ring-2 focus:ring-clay-100"
        />
        <button
          type="submit"
          disabled={!topic.trim()}
          className="rounded-full bg-clay-500 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-clay-600 disabled:opacity-50"
        >
          Cari arah judul
        </button>
      </form>
      <p className="-mt-2 text-xs text-ink-3">
        Biaya demo: {DEMO_COST.judul} kredit · sisa {credits.remaining}
      </p>
      {kurangKredit && (
        <p className="rounded-xl border border-gold-400/50 bg-gold-100/70 px-3.5 py-2.5 text-xs leading-relaxed text-gold-600">
          Kredit demo habis untuk aksi ini. Di versi demo, hapus data situs di peramban untuk
          mengembalikan {FREE_CREDITS} kredit gratis, atau lanjut menulis manual di editor.
        </p>
      )}

      {result && (
        <div className="space-y-3">
          {result.ideas.length === 0 ? (
            <p className="text-sm text-ink-3">Tulis topik dulu untuk melihat beberapa arah judul.</p>
          ) : (
            <>
              <p className="text-xs text-ink-3">
                {result.ideas.length} arah judul untuk topik &ldquo;{result.topic}&rdquo;. Ganti bagian
                dalam kurung siku sesuai konteksmu.
              </p>
              <ol className="space-y-2.5">
                {result.ideas.map((idea, i) => (
                  <li key={i} className="rounded-2xl border border-line bg-white p-4">
                    <p className="font-display text-base font-semibold leading-snug text-ink">
                      {idea.title}
                    </p>
                    <p className="mt-1.5 text-xs font-semibold text-clay-600">{idea.method}</p>
                    <p className="mt-1 text-xs leading-relaxed text-ink-2">{idea.reason}</p>
                    <div className="mt-2.5 flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={() => copy(idea.title, i)}
                        className="rounded-full border border-line bg-paper px-3 py-1 text-xs font-semibold text-ink-2 hover:border-ink/25"
                      >
                        {copiedIndex === i ? "Tersalin" : "Salin judul"}
                      </button>
                      <button
                        type="button"
                        onClick={() => pakaiJudul(idea.title)}
                        className="rounded-full border border-line bg-paper px-3 py-1 text-xs font-semibold text-ink-2 hover:border-clay-400 hover:text-clay-600"
                      >
                        Jadikan judul proyek
                      </button>
                    </div>
                  </li>
                ))}
              </ol>
            </>
          )}
        </div>
      )}

      <p className="rounded-xl border border-gold-400/50 bg-gold-100/60 px-3.5 py-2.5 text-xs leading-relaxed text-gold-600">
        Judul yang dihasilkan templat bisa terasa kaku dan belum tentu layak. Tunjukkan ke pembimbing
        dan sesuaikan dengan variabel serta metode yang benar-benar bisa kamu kerjakan.
      </p>
    </div>
  );
}
