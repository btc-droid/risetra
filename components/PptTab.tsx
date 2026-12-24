"use client";

import { useState } from "react";
import { buildDefenseSlides, type Slide } from "@/lib/slides";
import type { Project } from "@/data/types";
import { DEMO_COST, useCredits } from "@/lib/use-credits";

function slidesToPptxLike(slides: Slide[], meta: { title: string; name: string }): string {
  // Ekspor teks kerangka (.pptx sederhana bukan zip pptx penuh di demo ini);
  // unduhan berupa berkas .txt yang bisa ditempel ke PowerPoint.
  const lines: string[] = [];
  lines.push(`KERANGKA PRESENTASI SIDANG — ${meta.title}`);
  if (meta.name) lines.push(`Penyaji: ${meta.name}`);
  lines.push("");
  slides.forEach((s, i) => {
    lines.push(`Slide ${i + 1}: ${s.title}`);
    s.bullets.forEach((b) => lines.push(`  • ${b}`));
    lines.push(`  Catatan bicara: ${s.note}`);
    lines.push("");
  });
  return lines.join("\r\n");
}

export function PptTab({ project }: { project: Project }) {
  const { credits, spend } = useCredits();
  const [name, setName] = useState("");
  const [nim, setNim] = useState("");
  const [program, setProgram] = useState(project.field ?? "");
  const [slides, setSlides] = useState<Slide[] | null>(null);
  const [kurangKredit, setKurangKredit] = useState(false);

  function generate() {
    if (!spend(DEMO_COST.ppt)) {
      setKurangKredit(true);
      return;
    }
    setKurangKredit(false);
    setSlides(
      buildDefenseSlides({
        title: project.title,
        name,
        nim,
        program,
        chapters: project.chapters,
      }),
    );
  }

  function download() {
    if (!slides) return;
    const text = slidesToPptxLike(slides, { title: project.title, name });
    const blob = new Blob(["\uFEFF" + text], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "kerangka-ppt-sidang.txt";
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 3000);
  }

  return (
    <div className="space-y-5">
      <div>
        <h3 className="font-display text-lg font-semibold text-ink">Kerangka PPT sidang</h3>
        <p className="mt-1 text-sm leading-relaxed text-ink-2">
          Kerangka disusun dari bab yang sudah kamu isi. Bagian yang belum diisi akan tampil sebagai
          penanda. Demo ini mengekspor kerangka teks (bukan berkas .pptx), yang bisa kamu salin ke
          PowerPoint.
        </p>
      </div>

      <div className="grid gap-3 sm:grid-cols-3">
        <div>
          <label htmlFor="ppt-name" className="text-sm font-medium text-ink">Nama penyaji</label>
          <input
            id="ppt-name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Nama lengkap"
            className="mt-1 w-full rounded-xl border border-line bg-white px-3.5 py-2.5 text-sm outline-none focus:border-clay-400 focus:ring-2 focus:ring-clay-100"
          />
        </div>
        <div>
          <label htmlFor="ppt-nim" className="text-sm font-medium text-ink">NIM</label>
          <input
            id="ppt-nim"
            value={nim}
            onChange={(e) => setNim(e.target.value)}
            placeholder="Nomor induk"
            className="mt-1 w-full rounded-xl border border-line bg-white px-3.5 py-2.5 text-sm outline-none focus:border-clay-400 focus:ring-2 focus:ring-clay-100"
          />
        </div>
        <div>
          <label htmlFor="ppt-prog" className="text-sm font-medium text-ink">Program studi</label>
          <input
            id="ppt-prog"
            value={program}
            onChange={(e) => setProgram(e.target.value)}
            placeholder="Program studi"
            className="mt-1 w-full rounded-xl border border-line bg-white px-3.5 py-2.5 text-sm outline-none focus:border-clay-400 focus:ring-2 focus:ring-clay-100"
          />
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={generate}
          className="rounded-full bg-clay-500 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-clay-600"
        >
          Susun kerangka slide
        </button>
        {slides && (
          <button
            type="button"
            onClick={download}
            className="rounded-full border border-ink/15 bg-white px-4 py-2.5 text-sm font-semibold text-ink hover:border-ink/30"
          >
            Unduh kerangka (.txt)
          </button>
        )}
        <span className="text-xs text-ink-3">
          Biaya demo: {DEMO_COST.ppt} kredit · sisa {credits.remaining}
        </span>
      </div>
      {kurangKredit && (
        <p className="rounded-xl border border-gold-400/50 bg-gold-100/70 px-3.5 py-2.5 text-xs leading-relaxed text-gold-600">
          Kredit demo tidak cukup untuk menyusun kerangka (butuh {DEMO_COST.ppt}, sisa{" "}
          {credits.remaining}).
        </p>
      )}

      {slides && (
        <ol className="grid gap-3 sm:grid-cols-2">
          {slides.map((s, i) => (
            <li key={i} className="rounded-2xl border border-line bg-white p-4 shadow-card">
              <div className="flex items-center gap-2">
                <span className="grid h-6 w-6 place-items-center rounded-full bg-paper-2 text-xs font-semibold text-ink-2">
                  {i + 1}
                </span>
                <h4 className="font-display text-base font-semibold text-ink">{s.title}</h4>
              </div>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-ink-2">
                {s.bullets.map((b, j) => (
                  <li key={j}>{b}</li>
                ))}
              </ul>
              <p className="mt-2 rounded-lg bg-paper-2/70 px-2.5 py-1.5 text-xs italic text-ink-3">
                Catatan bicara: {s.note}
              </p>
            </li>
          ))}
        </ol>
      )}
    </div>
  );
}
