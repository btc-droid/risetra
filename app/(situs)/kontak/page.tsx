import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Kontak",
  description:
    "Cara menghubungi tim Risetra versi demo: lewat repositori GitHub proyek. Belum ada layanan dukungan berbayar di tahap demo.",
};

const CHANNELS = [
  {
    title: "Laporkan bug atau usulan fitur",
    body: "Buka issue di repositori GitHub Risetra. Ceritakan langkah yang kamu lakukan, browser yang dipakai, dan apa yang kamu harapkan terjadi.",
    cta: { label: "Buka GitHub Risetra ↗", href: "https://github.com/btc-droid/risetra/issues", external: true },
  },
  {
    title: "Pertanyaan tentang demo",
    body: "Untuk tahap demo ini belum ada email dukungan atau nomor telepon resmi. Kami tidak mencantumkan kontak palsu. Semua masukan masuk lewat GitHub.",
    cta: null,
  },
];

export default function KontakPage() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-line">
        <div className="absolute inset-0 -z-10 bg-dots opacity-50" aria-hidden="true" />
        <div className="wrap py-14 sm:py-18">
          <p className="text-xs font-semibold uppercase tracking-widest text-clay-600">Kontak</p>
          <h1 className="mt-2 max-w-3xl font-display text-4xl font-semibold leading-tight text-ink sm:text-5xl">
            Ada pertanyaan atau temuan?
          </h1>
          <p className="mt-4 max-w-2xl text-[1rem] leading-relaxed text-ink-2">
            Risetra masih versi demo. Karena itu kontaknya juga sederhana — lewat repositori
            proyek, bukan email layanan yang belum benar-benar ada.
          </p>
        </div>
      </section>

      <section className="wrap py-12 sm:py-16">
        <div className="grid gap-5 lg:grid-cols-2">
          {CHANNELS.map((c) => (
            <article key={c.title} className="flex flex-col rounded-2xl border border-line bg-white p-6 shadow-card">
              <h2 className="font-display text-[1.4rem] font-semibold text-ink">{c.title}</h2>
              <p className="mt-3 flex-1 text-[0.95rem] leading-relaxed text-ink-2">{c.body}</p>
              {c.cta && (
                <a
                  href={c.cta.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex w-fit items-center rounded-full bg-clay-500 px-5 py-2.5 text-sm font-semibold text-white hover:bg-clay-600"
                >
                  {c.cta.label}
                </a>
              )}
            </article>
          ))}
        </div>

        <div className="mt-8 rounded-2xl border border-gold-400/50 bg-gold-100/60 p-6">
          <h2 className="font-display text-xl font-semibold text-gold-700">Catatan jujur</h2>
          <p className="mt-2 text-[0.92rem] leading-relaxed text-gold-700">
            Di tahap demo tidak ada email, nomor telepon, atau jam layanan resmi. Kalau nanti layanan
            online dibuka, kanal kontak resmi akan dicantumkan di halaman ini.
          </p>
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href="/#faq"
            className="rounded-full border border-ink/15 bg-white px-5 py-2.5 text-sm font-semibold text-ink hover:border-ink/30"
          >
            Baca FAQ
          </Link>
          <Link
            href="/privasi"
            className="rounded-full border border-ink/15 bg-white px-5 py-2.5 text-sm font-semibold text-ink hover:border-ink/30"
          >
            Kebijakan privasi
          </Link>
        </div>
      </section>
    </>
  );
}
