"use client";

import { useMemo, useState } from "react";
import { FEATURES } from "@/data/features";

const TYPE_FILTERS = [
  { id: "semua", label: "Semua" },
  { id: "skripsi", label: "Skripsi" },
  { id: "tesis", label: "Tesis & Disertasi" },
  { id: "sinta", label: "Artikel Jurnal" },
] as const;

export function FeatureGrid() {
  const [filter, setFilter] = useState<(typeof TYPE_FILTERS)[number]["id"]>("semua");

  const list = useMemo(() => {
    if (filter === "semua") return FEATURES;
    if (filter === "skripsi") return FEATURES.filter((f) => f.forTypes.includes("skripsi"));
    if (filter === "tesis")
      return FEATURES.filter((f) => f.forTypes.includes("tesis") || f.forTypes.includes("disertasi"));
    return FEATURES.filter((f) => f.forTypes.includes("sinta") || f.forTypes.includes("scopus"));
  }, [filter]);

  return (
    <div>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Filter jenis karya">
        {TYPE_FILTERS.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setFilter(t.id)}
            aria-pressed={filter === t.id}
            className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition ${
              filter === t.id
                ? "border-ink bg-ink text-paper"
                : "border-line bg-white text-ink-2 hover:border-ink/30"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        {list.map((f, i) => (
          <article
            key={f.id}
            className={`rounded-2xl border border-line bg-white p-5 shadow-card transition hover:-translate-y-0.5 hover:shadow-lift ${
              i === 0 && filter === "semua" ? "sm:col-span-2" : ""
            }`}
          >
            <div className="flex items-start gap-3">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-clay-50 text-clay-600">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path
                    d="M6 4h9l4 4v12H6a1 1 0 01-1-1V5a1 1 0 011-1z"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinejoin="round"
                  />
                  <path d="M15 4v4h4M8.5 13h7M8.5 16.5h5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
              </span>
              <div className="min-w-0">
                <h3 className="font-display text-[1.15rem] font-semibold text-ink">{f.name}</h3>
                <p className="mt-1 text-sm leading-relaxed text-ink-2">{f.tagline}</p>
              </div>
            </div>
            <ul className="mt-3.5 space-y-1.5 border-t border-dashed border-line pt-3 text-[0.85rem] text-ink-2">
              {f.points.map((p) => (
                <li key={p} className="flex gap-2">
                  <span className="mt-[0.4rem] h-1.5 w-1.5 shrink-0 rounded-full bg-moss-500" />
                  {p}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
      <p className="mt-4 text-xs text-ink-3">
        Menampilkan {list.length} dari {FEATURES.length} fitur. Semua fitur di versi demo memakai data
        lokal; tidak ada aksi AI berbayar yang berjalan.
      </p>
    </div>
  );
}
