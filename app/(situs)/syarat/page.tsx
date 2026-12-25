import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Syarat & Ketentuan",
  description:
    "Syarat dan ketentuan pemakaian demo Risetra: alat bantu belajar, bukan jasa joki, hasil tetap perlu ditinjau pengguna dan pembimbing.",
};

const POINTS = [
  {
    title: "Risetra adalah alat bantu, bukan jasa joki",
    body: [
      "Risetra membantu kamu menyusun kerangka, draf awal, dan menelusuri referensi. Ia tidak menjual skripsi, tidak menulis atas nama kamu untuk dikumpulkan, dan tidak menerima pesanan judul atau bab siap pakai.",
      "Keputusan isi, metode, dan pertanggungjawaban akademik tetap milikmu bersama dosen pembimbing.",
    ],
  },
  {
    title: "Kamu tetap meninjau dan menulis sendiri",
    body: [
      "Draf dan hasil parafrase adalah titik mulai. Baca ulang, cek angkanya, buka tautan DOI, dan tulis dengan bahasamu sendiri sebelum dipakai.",
      "Risetra tidak menjamin bebas plagiarisme, bebas kesalahan faktual, atau lolos standar kampus tertentu. Periksa sesuai pedoman kampusmu.",
    ],
  },
  {
    title: "Versi demo dan kredit",
    body: [
      "Versi ini adalah demo lokal. Harga dan kredit yang tampil adalah simulasi; tidak ada pembayaran nyata yang diproses dan tidak ada langganan otomatis.",
      "Kredit demo gratis bersifat percobaan dan dapat diatur ulang dengan membersihkan data situs di peramban.",
    ],
  },
  {
    title: "Batasan tanggung jawab",
    body: [
      "Demo ini disediakan sebagaimana adanya untuk keperluan belajar dan evaluasi. Kami tidak bertanggung jawab atas kerugian yang timbul dari pemakaian tanpa peninjauan.",
      "Nama dan tampilan Risetra pada versi ini masih sementara dan dapat berubah saat layanan online dibuka.",
    ],
  },
];

export default function SyaratPage() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-line">
        <div className="absolute inset-0 -z-10 bg-dots opacity-50" aria-hidden="true" />
        <div className="wrap py-14 sm:py-18">
          <p className="text-xs font-semibold uppercase tracking-widest text-clay-600">
            Syarat &amp; ketentuan
          </p>
          <h1 className="mt-2 max-w-3xl font-display text-4xl font-semibold leading-tight text-ink sm:text-5xl">
            Aturan main saat memakai demo.
          </h1>
          <p className="mt-4 max-w-2xl text-[1rem] leading-relaxed text-ink-2">
            Dengan memakai Risetra versi demo, kamu memahami dan menyetujui hal-hal berikut.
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

        <div className="mt-8 rounded-2xl border border-moss-200 bg-moss-50 p-6">
          <h2 className="font-display text-xl font-semibold text-moss-700">
            Lihat juga
          </h2>
          <p className="mt-2 text-[0.92rem] leading-relaxed text-moss-700">
            Aturan sitasi jujur kami ada di halaman{" "}
            <Link href="/aturan" className="font-semibold underline underline-offset-2">
              Aturan Main
            </Link>
            , dan penjelasan penyimpanan data ada di halaman{" "}
            <Link href="/privasi" className="font-semibold underline underline-offset-2">
              Privasi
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
            href="/kontak"
            className="rounded-full border border-ink/15 bg-white px-5 py-2.5 text-sm font-semibold text-ink hover:border-ink/30"
          >
            Hubungi kami
          </Link>
        </div>
      </section>
    </>
  );
}
