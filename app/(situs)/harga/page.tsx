import type { Metadata } from "next";
import Link from "next/link";
import { PricingSection } from "@/components/PricingSection";
import { FaqAccordion } from "@/components/FaqAccordion";
import { FAQS } from "@/data/faq";

export const metadata: Metadata = {
  title: "Harga",
  description:
    "Harga paket mahasiswa dan paket profesor di Risetra, berbasis kredit dengan rincian biaya yang terbuka. Harga demo.",
};

export default function HargaPage() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-line">
        <div className="absolute inset-0 -z-10 bg-dots opacity-50" aria-hidden="true" />
        <div className="wrap py-14 sm:py-18">
          <p className="text-xs font-semibold uppercase tracking-widest text-clay-600">Harga</p>
          <h1 className="mt-2 max-w-3xl font-display text-4xl font-semibold leading-tight text-ink sm:text-5xl">
            Mulai gratis, naik paket saat butuh.
          </h1>
          <p className="mt-4 max-w-2xl text-[1rem] leading-relaxed text-ink-2">
            Tanpa langganan otomatis. Kamu pilih paket, kredit aktif untuk jangka waktu yang
            ditentukan, dan tidak ada tagihan diam-diam.
          </p>
          <p className="mt-3 inline-block rounded-full border border-gold-400/50 bg-gold-100/70 px-3.5 py-1.5 text-xs font-semibold text-gold-600">
            Versi demo: semua harga di halaman ini adalah rancangan simulasi.
          </p>
        </div>
      </section>

      <section className="wrap py-12 sm:py-14">
        <PricingSection />
      </section>

      <section className="border-y border-line bg-paper-2/50 py-14">
        <div className="wrap grid gap-8 lg:grid-cols-2">
          <div>
            <h2 className="font-display text-2xl font-semibold text-ink sm:text-3xl">
              Pertanyaan soal harga &amp; kredit
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-ink-2">
              Kami berusaha transparan. Kalau ada yang belum jelas, tanyakan sebelum memutuskan.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <Link
                href="/daftar"
                className="rounded-full bg-clay-500 px-5 py-2.5 text-sm font-semibold text-white hover:bg-clay-600"
              >
                Mulai gratis dulu
              </Link>
              <Link
                href="/aturan"
                className="rounded-full border border-ink/15 bg-white px-5 py-2.5 text-sm font-semibold text-ink hover:border-ink/30"
              >
                Aturan main
              </Link>
            </div>
          </div>
          <FaqAccordion items={FAQS.slice(3, 7)} />
        </div>
      </section>
    </>
  );
}
