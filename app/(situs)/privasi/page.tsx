import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privasi",
  description:
    "Kebijakan privasi versi demo Risetra: proyek dan profil tersimpan di perambanmu (localStorage), tidak ada data yang dikirim ke server.",
};

const POINTS = [
  {
    title: "Data yang kamu buat tidak dikirim ke server",
    body: [
      "Versi demo ini berjalan sepenuhnya di peramban. Proyek, bab, catatan revisi, kredit demo, dan profil singkat disimpan di localStorage perangkatmu, lalu dibaca kembali oleh peramban yang sama.",
      "Karena tidak ada server yang menyimpan, tidak ada basis data pengguna di sisi kami pada tahap demo ini.",
    ],
  },
  {
    title: "Apa yang tersimpan di perangkatmu",
    body: [
      "Daftar proyek beserta isi babnya, poin revisi yang kamu simpan, jumlah kredit demo yang tersisa, referensi manual, serta profil singkat (nama, email, kampus) bila kamu mengisinya di halaman Daftar.",
      "Data ini hanya terbaca di perangkat dan peramban yang sama. Membersihkan data situs atau memakai mode privat akan menghapusnya.",
    ],
  },
  {
    title: "Email dan kata sandi",
    body: [
      "Di demo ini tidak ada kata sandi dan tidak ada email yang dikirim atau diverifikasi. Kolom email di halaman Daftar hanya disimpan di perambanmu untuk menyapa kamu di ruang kerja.",
    ],
  },
  {
    title: "Kapan layanan online dibuka",
    body: [
      "Saat versi online tersedia, data proyek akan disimpan ke akunmu dan kebijakan ini akan kami perbarui sebelum datamu mulai dikirim ke server. Kami akan meminta persetujuanmu lebih dulu.",
    ],
  },
];

export default function PrivasiPage() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-line">
        <div className="absolute inset-0 -z-10 bg-dots opacity-50" aria-hidden="true" />
        <div className="wrap py-14 sm:py-18">
          <p className="text-xs font-semibold uppercase tracking-widest text-clay-600">Privasi</p>
          <h1 className="mt-2 max-w-3xl font-display text-4xl font-semibold leading-tight text-ink sm:text-5xl">
            Datamu tinggal di perangkatmu.
          </h1>
          <p className="mt-4 max-w-2xl text-[1rem] leading-relaxed text-ink-2">
            Versi demo Risetra tidak memiliki server penyimpanan. Ini hal-hal yang perlu kamu tahu
            tentang data yang kamu buat di sini.
          </p>
        </div>
      </section>

      <section className="wrap py-12 sm:py-16">
        <div className="grid gap-5 lg:grid-cols-2">
          {POINTS.map((p) => (
            <article key={p.title} className="rounded-2xl border border-line bg-white p-6 shadow-card">
              <h2 className="font-display text-[1.4rem] font-semibold text-ink">{p.title}</h2>
              <div className="mt-3 space-y-2.5 text-[0.95rem] leading-relaxed text-ink-2">
                {p.body.map((t, i) => (
                  <p key={i}>{t}</p>
                ))}
              </div>
            </article>
          ))}
        </div>

        <div className="mt-8 rounded-2xl border border-gold-400/50 bg-gold-100/60 p-6">
          <h2 className="font-display text-xl font-semibold text-gold-700">Catatan jujur</h2>
          <p className="mt-2 text-[0.92rem] leading-relaxed text-gold-700">
            Ini bukan nasihat hukum dan bukan kebijakan privasi layanan komersial. Ini penjelasan
            apa adanya tentang cara kerja demo lokal. Bila ada yang belum jelas, lihat halaman{" "}
            <Link href="/kontak" className="font-semibold underline underline-offset-2">
              Kontak
            </Link>
            .
          </p>
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href="/ruang-kerja"
            className="rounded-full bg-clay-500 px-5 py-2.5 text-sm font-semibold text-white hover:bg-clay-600"
          >
            Buka ruang kerja demo
          </Link>
          <Link
            href="/syarat"
            className="rounded-full border border-ink/15 bg-white px-5 py-2.5 text-sm font-semibold text-ink hover:border-ink/30"
          >
            Baca syarat &amp; ketentuan
          </Link>
        </div>
      </section>
    </>
  );
}
