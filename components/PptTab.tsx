"use client";

import { useEffect, useRef, useState } from "react";
import { buildDefenseSlides, type Slide } from "@/lib/slides";
import type { Project } from "@/data/types";
import { DEMO_COST, useCredits } from "@/lib/use-credits";

function slidesToText(slides: Slide[], meta: { title: string; name: string; nim: string; program: string }): string {
  // Ekspor berupa berkas teks (.txt) berisi kerangka slide + catatan bicara,
  // yang bisa disalin ke PowerPoint. Bukan berkas .pptx.
  const lines: string[] = [];
  lines.push(`KERANGKA PRESENTASI SIDANG — ${meta.title}`);
  if (meta.name) lines.push(`Penyaji: ${meta.name}${meta.nim ? ` (${meta.nim})` : ""}`);
  if (meta.program) lines.push(`Program studi: ${meta.program}`);
  lines.push("");
  slides.forEach((s, i) => {
    lines.push(`Slide ${i + 1}: ${s.title}`);
    s.bullets.forEach((b) => lines.push(`  • ${b}`));
    lines.push(`  Catatan bicara: ${s.note}`);
    lines.push("");
  });
  return lines.join("\r\n");
}

type Phase = "idle" | "working" | "done";

export function PptTab({ project }: { project: Project }) {
  const { credits, spend } = useCredits();
  const [name, setName] = useState("");
  const [nim, setNim] = useState("");
  const [program, setProgram] = useState(project.field ?? "");
  const [slides, setSlides] = useState<Slide[] | null>(null);
  const [kurangKredit, setKurangKredit] = useState(false);
  const [phase, setPhase] = useState<Phase>("idle");
  const [step, setStep] = useState(0);
  const [downloaded, setDownloaded] = useState(false);
  const timers = useRef<number[]>([]);

  // Bersihkan timer bila komponen dilepas sebelum animasi selesai.
  useEffect(() => {
    return () => {
      timers.current.forEach((t) => window.clearTimeout(t));
      timers.current = [];
    };
  }, []);

  function generate() {
    if (!spend(DEMO_COST.ppt)) {
      setKurangKredit(true);
      return;
    }
    setKurangKredit(false);
    setDownloaded(false);
    timers.current.forEach((t) => window.clearTimeout(t));
    timers.current = [];

    const result = buildDefenseSlides({
      title: project.title,
      name,
      nim,
      program,
      chapters: project.chapters,
    });
    const total = result.length;
    setSlides(null);
    setPhase("working");
    setStep(0);

    // Progres bertahap supaya terlihat jelas apa yang sedang disusun.
    for (let i = 1; i <= total; i++) {
      const t = window.setTimeout(() => {
        setStep(i);
        if (i === total) {
          setSlides(result);
          setPhase("done");
        }
      }, i * 180);
      timers.current.push(t);
    }
  }

  function download() {
    if (!slides) return;
    const text = slidesToText(slides, { title: project.title, name, nim, program });
    const blob = new Blob(["\uFEFF" + text], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "kerangka-ppt-sidang.txt";
    a.rel = "noopener";
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 4000);
    setDownloaded(true);
  }

  const totalSlides = 8; // buildDefenseSlides selalu menghasilkan 8 slide
  const progressPct = phase === "done" ? 100 : Math.round((step / totalSlides) * 100);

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
          id="susun-slide"
          onClick={generate}
          disabled={phase === "working"}
          className="rounded-full bg-clay-500 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-clay-600 disabled:cursor-wait disabled:opacity-70"
        >
          {phase === "working" ? "Menyusun slide…" : slides ? "Susun ulang kerangka" : "Susun kerangka slide"}
        </button>
        {slides && (
          <button
            type="button"
            id="unduh-ppt"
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

      {(phase === "working" || phase === "done") && (
        <div className="rounded-2xl border border-line bg-white p-4" aria-live="polite">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold text-ink-2">
            <span>
              {phase === "done"
                ? `Selesai · ${slides?.length ?? 0} slide siap`
                : `Menyusun slide ${Math.min(step, totalSlides)}/${totalSlides}…`}
            </span>
            <span>{progressPct}%</span>
          </div>
          <div
            className="mt-2 h-2 overflow-hidden rounded-full bg-paper-3"
            role="progressbar"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={progressPct}
            aria-label="Kemajuan penyusunan kerangka PPT"
          >
            <div
              className="h-full rounded-full bg-moss-500 transition-all duration-150"
              style={{ width: `${progressPct}%` }}
            />
          </div>
          {phase === "done" && (
            <p className="mt-2 text-xs text-ink-3">
              {downloaded
                ? "Berkas kerangka-ppt-sidang.txt sudah diunduh. Periksa isinya sebelum dipakai."
                : "Kerangka siap. Unduh sebagai .txt lalu tempel ke PowerPoint, atau salin tiap slide di bawah."}
            </p>
          )}
        </div>
      )}

      {slides && (
        <div>
          <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-ink-3">
            Daftar slide ({slides.length})
          </p>
          <ol className="grid gap-3 sm:grid-cols-2" data-testid="daftar-slide">
            {slides.map((s, i) => (
              <li key={i} className="rounded-2xl border border-line bg-white p-4 shadow-card">
                <div className="flex items-center gap-2">
                  <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-paper-2 text-xs font-semibold text-ink-2">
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
        </div>
      )}
    </div>
  );
}
