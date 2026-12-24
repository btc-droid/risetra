"use client";

import { useState } from "react";
import Link from "next/link";
import {
  CREDIT_COST,
  PERIODS,
  PLANS,
  formatIDR,
  monthlyEquivalent,
  type Period,
} from "@/data/pricing";

/**
 * Tabel harga dengan pemilih periode dan catatan kredit yang transparan.
 * Semua angka adalah simulasi demo — tidak ada tagihan nyata.
 */
export function PricingSection({ compact = false }: { compact?: boolean }) {
  const [period, setPeriod] = useState<Period>("3-bulan");

  return (
    <div>
      <div
        className="inline-flex flex-wrap gap-1 rounded-full border border-line bg-white p-1"
        role="group"
        aria-label="Pilih periode paket"
      >
        {PERIODS.map((p) => (
          <button
            key={p.id}
            type="button"
            onClick={() => setPeriod(p.id)}
            aria-pressed={period === p.id}
            className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
              period === p.id
                ? "bg-clay-500 text-white"
                : "text-ink-2 hover:bg-paper-2"
            }`}
          >
            {p.short}
          </button>
        ))}
      </div>

      <div className="mt-5 grid gap-4 lg:grid-cols-2">
        {PLANS.map((plan) => {
          const price = plan.prices[period];
          const credits = plan.credits[period];
          const bonus = plan.bonus[period];
          const popular = plan.popularPeriod === period;
          const monthly = monthlyEquivalent(price, period);
          return (
            <article
              key={plan.id}
              className={`relative flex flex-col rounded-[1.5rem] border bg-white p-6 ${
                popular ? "border-clay-400 shadow-lift" : "border-line shadow-card"
              }`}
            >
              {popular && (
                <span className="absolute -top-3 left-6 rounded-full bg-clay-500 px-3 py-1 text-[0.68rem] font-semibold text-white">
                  Paling sering dipilih
                </span>
              )}
              <h3 className="font-display text-2xl font-semibold text-ink">{plan.name}</h3>
              <p className="mt-1 text-sm text-ink-2">{plan.for}</p>
              <p className="mt-1 text-[0.85rem] italic text-ink-3">{plan.blurb}</p>

              <div className="mt-5 flex items-end gap-2">
                <span className="font-display text-4xl font-semibold text-ink">
                  {formatIDR(price)}
                </span>
                <span className="pb-1.5 text-sm text-ink-3">/ {PERIODS.find((p) => p.id === period)?.label}</span>
              </div>
              <p className="mt-1 text-xs text-ink-3">
                Setara {formatIDR(monthly)} per bulan · bayar sekali, bukan langganan otomatis
              </p>

              <div className="mt-4 rounded-xl border border-line bg-paper-2/60 px-3.5 py-3">
                <p className="text-sm font-semibold text-ink">
                  {credits} kredit + {bonus} bonus = {credits + bonus} kredit
                </p>
                <p className="mt-1 text-xs leading-relaxed text-ink-2">{plan.estimate}</p>
              </div>

              <ul className="mt-4 flex-1 space-y-2 text-[0.88rem] text-ink-2">
                {plan.features.map((f) => (
                  <li key={f} className="flex gap-2">
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true" className="mt-1 shrink-0 text-moss-500">
                      <path d="M2.5 7.3l2.8 2.8 6.2-6.4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    {f}
                  </li>
                ))}
              </ul>

              <Link
                href={`/daftar?paket=${plan.id}&periode=${period}`}
                className={`mt-5 block rounded-full px-5 py-2.5 text-center text-sm font-semibold transition ${
                  popular
                    ? "bg-clay-500 text-white hover:bg-clay-600"
                    : "border border-ink/15 bg-white text-ink hover:border-ink/30"
                }`}
              >
                Mulai dengan paket {plan.name.replace("Paket ", "")}
              </Link>
            </article>
          );
        })}
      </div>

      <p className="mt-3 text-xs leading-relaxed text-ink-3">
        Versi demo: semua harga adalah rancangan simulasi dan belum ada pembayaran yang diproses.
        Kredit gratis 20 tetap bisa dipakai tanpa memilih paket. Di ruang kerja demo, kredit
        berkurang sesuai biaya di tabel bawah (judul 2, draf sub-bab 2, parafrase 1, pasang sitasi
        1, revisi 2, kerangka PPT 4); ekspor Word dan referensi manual tidak memotong kredit.
      </p>

      {!compact && (
        <div id="kredit" className="mt-10 scroll-mt-24">
          <h3 className="font-display text-2xl font-semibold text-ink">Kredit dipakai untuk apa?</h3>
          <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-ink-2">
            Satu kredit = satu aksi AI. Kami cantumkan biayanya terbuka supaya tidak ada kejutan
            saat kamu menekan tombol.
          </p>
          <div className="overflow-hidden rounded-2xl border border-line bg-white">
            <table className="w-full text-left text-sm">
              <thead className="bg-paper-2/70 text-xs uppercase tracking-wide text-ink-3">
                <tr>
                  <th scope="col" className="px-4 py-3 font-semibold">Aksi</th>
                  <th scope="col" className="px-4 py-3 font-semibold">Biaya</th>
                  <th scope="col" className="hidden px-4 py-3 font-semibold sm:table-cell">Catatan</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {CREDIT_COST.map((c) => (
                  <tr key={c.action}>
                    <td className="px-4 py-3 font-medium text-ink">
                      {c.action}
                      <span className="mt-0.5 block text-xs font-normal text-ink-3 sm:hidden">
                        {c.note}
                      </span>
                    </td>
                    <td className="whitespace-nowrap px-4 py-3 align-top font-semibold text-clay-600">
                      {c.cost}
                    </td>
                    <td className="hidden px-4 py-3 text-ink-2 sm:table-cell">{c.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-2 text-xs text-ink-3">
            Biaya dapat menyesuaikan panjang teks dan jumlah rujukan; perkiraan selalu ditampilkan
            sebelum aksi dijalankan.
          </p>
        </div>
      )}
    </div>
  );
}
