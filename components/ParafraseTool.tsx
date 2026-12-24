"use client";

import { useState } from "react";
import { DEMO_COST, useCredits } from "@/lib/use-credits";

type Tone = "akademik" | "ringkas" | "mengalir";

const TONES: { id: Tone; label: string; hint: string }[] = [
  { id: "akademik", label: "Akademik", hint: "Kalimat lebih formal dan berhati-hati." },
  { id: "ringkas", label: "Ringkas", hint: "Kalimat dipadatkan, tanpa mengubah makna." },
  { id: "mengalir", label: "Mengalir", hint: "Kalimat lebih luwes dibaca, tetap baku." },
];

/**
 * Parafrase demo berbasis aturan sederhana (tanpa AI sungguhan).
 * Sengaja dibikin transparan: kalau tidak bisa memparafrase dengan aman,
 * hasilnya dikembalikan apa adanya dengan catatan.
 */
function parafraseDemo(text: string, tone: Tone): { output: string; note?: string } {
  const clean = text.replace(/\s+/g, " ").trim();
  if (!clean) return { output: "", note: "Tulis dulu kalimat yang ingin diparafrase." };
  if (clean.split(" ").length < 6) {
    return {
      output: clean,
      note: "Kalimat terlalu pendek untuk diparafrase dengan aman. Tambahkan konteks.",
    };
  }

  let out = clean;

  const replacements: [RegExp, string][] = [
    [/\bdianggap penting karena\b/gi, "memegang peranan penting sebab"],
    [/\bkarena\b/gi, "sebab"],
    [/\bsehingga\b/gi, "agar"],
    [/\bnamun\b/gi, "akan tetapi"],
    [/\btetapi\b/gi, "akan tetapi"],
    [/\bsangat\b/gi, "amat"],
    [/\bdapat\b/gi, "mampu"],
    [/\bmemengaruhi\b/gi, "memberi pengaruh terhadap"],
    [/\bmempengaruhi\b/gi, "memberi pengaruh terhadap"],
    [/\bmenunjukkan\b/gi, "memperlihatkan"],
    [/\bdigunakan\b/gi, "dimanfaatkan"],
    [/\bmembantu\b/gi, "menunjang"],
    [/\bpenting\b/gi, "krusial"],
    [/\bselain itu\b/gi, "di samping itu"],
  ];

  for (const [re, rep] of replacements) out = out.replace(re, rep);

  if (tone === "ringkas") {
    out = out
      .replace(/\b yang bertujuan untuk \b/gi, " untuk ")
      .replace(/\b pada dasarnya \b/gi, " ")
      .replace(/\bhal ini\b/gi, "ini");
  }
  if (tone === "mengalir") {
    out = out.replace(/\bakan tetapi\b/gi, "namun");
  }

  // Rapikan spasi ganda dan kapital awal.
  out = out.replace(/\s{2,}/g, " ").trim();
  out = out.charAt(0).toUpperCase() + out.slice(1);

  const note =
    out === clean
      ? "Belum ada perubahan yang aman untuk parafrase demo ini. Di produk penuh, AI akan menyusun ulang kalimat dengan struktur baru; hasilnya tetap wajib kamu baca ulang."
      : "Parafrase demo ini hanya penggantian kata terbatas, tanpa AI. Periksa ulang makna, istilah teknis, dan sitasi sebelum dipakai.";
  return { output: out, note };
}

export default function ParafraseTool() {
  const { credits, spend } = useCredits();
  const [text, setText] = useState(
    "Literasi digital dianggap penting karena memengaruhi cara mahasiswa mencari informasi dan menyiapkan diri untuk bekerja (Musafa & Shofiyuddin, 2025).",
  );
  const [tone, setTone] = useState<Tone>("akademik");
  const [result, setResult] = useState<{ output: string; note?: string } | null>(null);
  const [copied, setCopied] = useState(false);
  const [kurangKredit, setKurangKredit] = useState(false);

  const words = text.trim() ? text.trim().split(/\s+/).length : 0;

  function run() {
    if (!spend(DEMO_COST.parafrase)) {
      setKurangKredit(true);
      return;
    }
    setKurangKredit(false);
    setResult(parafraseDemo(text, tone));
    setCopied(false);
  }

  async function copy() {
    if (!result?.output) return;
    try {
      await navigator.clipboard.writeText(result.output);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="grid gap-4 md:grid-cols-2">
      <div>
        <label htmlFor="parafrase-input" className="text-sm font-medium text-ink">
          Kalimatmu
        </label>
        <textarea
          id="parafrase-input"
          value={text}
          onChange={(e) => setText(e.target.value)}
          rows={6}
          maxLength={1000}
          className="mt-1.5 w-full resize-y rounded-xl border border-line bg-white px-3.5 py-3 text-[0.95rem] leading-relaxed text-ink outline-none focus:border-clay-400 focus:ring-2 focus:ring-clay-100"
        />
        <div className="mt-1 flex items-center justify-between text-xs text-ink-3">
          <span>
            {words} kata · biaya demo {DEMO_COST.parafrase} kredit · sisa {credits.remaining}
          </span>
          <span>{text.length}/1000</span>
        </div>
        <div className="mt-3 flex flex-wrap gap-2">
          {TONES.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTone(t.id)}
              aria-pressed={tone === t.id}
              title={t.hint}
              className={`rounded-full border px-3 py-1.5 text-xs font-semibold transition ${
                tone === t.id
                  ? "border-clay-500 bg-clay-500 text-white"
                  : "border-line bg-white text-ink-2 hover:border-ink/25"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
        <p className="mt-2 text-xs text-ink-3">{TONES.find((t) => t.id === tone)?.hint}</p>
        <button
          type="button"
          onClick={run}
          className="mt-3 rounded-full bg-clay-500 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-clay-600"
        >
          Parafrase sekarang
        </button>
        {kurangKredit && (
          <p className="mt-2 rounded-lg border border-gold-400/50 bg-gold-100/70 px-3 py-2 text-xs leading-relaxed text-gold-600">
            Kredit demo tidak cukup untuk parafrase (butuh {DEMO_COST.parafrase}, sisa{" "}
            {credits.remaining}). Parafrase demo ini memang belum memakai AI; kamu bisa menyunting
            kalimatnya sendiri di editor.
          </p>
        )}
      </div>

      <div className="rounded-xl border border-line bg-paper-2/60 p-4">
        <div className="flex items-center justify-between">
          <span className="text-sm font-medium text-ink">Hasil</span>
          {result?.output && (
            <button
              type="button"
              onClick={copy}
              className="rounded-full border border-line bg-white px-3 py-1 text-xs font-semibold text-ink-2 hover:border-ink/25"
            >
              {copied ? "Tersalin" : "Salin"}
            </button>
          )}
        </div>
        {result ? (
          <>
            <p className="mt-2 whitespace-pre-wrap text-[0.95rem] leading-relaxed text-ink">
              {result.output || "—"}
            </p>
            {result.note && (
              <p className="mt-3 rounded-lg border border-gold-400/50 bg-gold-100/70 px-3 py-2 text-xs leading-relaxed text-gold-600">
                {result.note}
              </p>
            )}
          </>
        ) : (
          <p className="mt-2 text-sm text-ink-3">
            Hasil parafrase akan muncul di sini. Kamu tetap perlu membacanya ulang.
          </p>
        )}
      </div>
    </div>
  );
}
