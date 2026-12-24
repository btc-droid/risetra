import type { Metadata } from "next";
import Link from "next/link";
import { FeatDemoCards } from "@/components/FeatDemoCards";

export const metadata: Metadata = {
  title: "Fitur",
  description:
    "Contoh nyata tiap fitur Risetra: brainstorming judul, studio proposal bab per bab, parafrase, referensi dan verifikasi sitasi, lab revisi, dan PPT sidang.",
};

export default function FiturPage() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-line">
        <div className="absolute inset-0 -z-10 bg-dots opacity-50" aria-hidden="true" />
        <div className="wrap py-14 sm:py-18">
          <p className="text-xs font-semibold uppercase tracking-widest text-clay-600">
            Fitur Risetra
          </p>
          <h1 className="mt-2 max-w-3xl font-display text-4xl font-semibold leading-tight text-ink sm:text-5xl">
            Alat yang menemani dari judul sampai siap sidang.
          </h1>
          <p className="mt-4 max-w-2xl text-[1rem] leading-relaxed text-ink-2">
            Setiap fitur di bawah ini disertai contoh nyata dari data demo lokal. Bentuk hasil di
            produk penuh mungkin berbeda; yang tetap sama: kamu selalu bisa meninjau dan menyunting.
          </p>
        </div>
      </section>

      <section className="wrap py-12 sm:py-16">
        <FeatDemoCards />
      </section>

      <section className="border-t border-line bg-paper-2/50 py-14">
        <div className="wrap flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-center">
          <div>
            <h2 className="font-display text-2xl font-semibold text-ink sm:text-3xl">
              Coba semuanya di ruang kerja demo.
            </h2>
            <p className="mt-1.5 max-w-lg text-sm leading-relaxed text-ink-2">
              Tanpa daftar, tanpa kartu kredit. Proyekmu tersimpan di peramban ini saja.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/ruang-kerja"
              className="rounded-full bg-clay-500 px-5 py-2.5 text-sm font-semibold text-white hover:bg-clay-600"
            >
              Buka ruang kerja
            </Link>
            <Link
              href="/harga"
              className="rounded-full border border-ink/15 bg-white px-5 py-2.5 text-sm font-semibold text-ink hover:border-ink/30"
            >
              Lihat harga
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
