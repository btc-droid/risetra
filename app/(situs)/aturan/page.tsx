import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Aturan Main",
  description:
    "Aturan sitasi jujur Risetra: tidak mengarang DOI, bukan jasa joki skripsi, pengguna tetap menulis dan meninjau.",
};

const RULES = [
  {
    n: "01",
    title: "Kami tidak pernah mengarang DOI",
    body: [
      "Setiap referensi diambil dari metadata penerbit yang tercatat di sumber seperti Crossref, lalu dicocokkan ulang. Kalau DOI tidak ditemukan di catatan resmi, kami tidak menampilkannya sebagai rujukan.",
      "Kalau metadata sebuah rujukan belum lengkap (misalnya nama penulis hanya inisial atau halaman hanya awal), rujukan itu diberi tanda “perlu ditinjau”. Kami lebih suka terlihat kurang rapi daripada menipu kamu.",
    ],
  },
  {
    n: "02",
    title: "Ini bukan jasa joki skripsi",
    body: [
      "Risetra tidak menjual skripsi, tidak menulis atas nama kamu untuk dikumpulkan, dan tidak menerima pesanan judul atau bab siap pakai.",
      "Alat ini membantu kamu berpikir dan menulis lebih runtut. Keputusan isi, metode, dan pertanggungjawaban akademik tetap milikmu bersama dosen pembimbing.",
    ],
  },
  {
    n: "03",
    title: "Kamu tetap menulis dan meninjau",
    body: [
      "Draf awal dari Risetra adalah titik mulai, bukan hasil akhir. Baca setiap paragraf, cek angkanya, buka tautan DOI-nya, dan tulis ulang dengan bahasamu sendiri.",
      "Parafrase membantu mengubah struktur kalimat, tetapi tidak menjamin bebas dari kemiripan. Cek dengan alat resmi kampus dan perbaiki bagian yang masih terlalu dekat dengan sumbernya.",
    ],
  },
  {
    n: "04",
    title: "Bahasa yang hangat, bukan menghakimi",
    body: [
      "Kami menulis dengan bahasa yang wajar untuk mahasiswa: tidak menggurui, tidak menakut-nakuti, tidak menjanjikan keajaiban.",
      "Kalau kamu sedang stuck, itu normal. Tugas kami membantu kamu melangkah satu sub-bab demi satu sub-bab.",
    ],
  },
];

export default function AturanPage() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-line">
        <div className="absolute inset-0 -z-10 bg-dots opacity-50" aria-hidden="true" />
        <div className="wrap py-14 sm:py-18">
          <p className="text-xs font-semibold uppercase tracking-widest text-clay-600">
            Aturan main
          </p>
          <h1 className="mt-2 max-w-3xl font-display text-4xl font-semibold leading-tight text-ink sm:text-5xl">
            Jujur dulu, baru cepat.
          </h1>
          <p className="mt-4 max-w-2xl text-[1rem] leading-relaxed text-ink-2">
            Ini janji yang kami pegang. Kalau suatu saat Risetra melenceng dari salah satunya, tagih
            kami.
          </p>
        </div>
      </section>

      <section className="wrap py-12 sm:py-16">
        <div className="grid gap-5 lg:grid-cols-2">
          {RULES.map((r) => (
            <article
              key={r.n}
              id={r.n === "02" ? "bukan-joki" : undefined}
              className="scroll-mt-24 rounded-2xl border border-line bg-white p-6 shadow-card"
            >
              <span className="font-mono text-sm font-semibold text-clay-500">{r.n}</span>
              <h2 className="mt-1.5 font-display text-[1.4rem] font-semibold text-ink">
                {r.title}
              </h2>
              <div className="mt-3 space-y-2.5 text-[0.95rem] leading-relaxed text-ink-2">
                {r.body.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
            </article>
          ))}
        </div>

        <div className="mt-8 rounded-2xl border border-moss-200 bg-moss-50 p-6">
          <h2 className="font-display text-xl font-semibold text-moss-700">
            Cara jujur memakai Risetra
          </h2>
          <ol className="mt-3 grid gap-2.5 text-[0.92rem] leading-relaxed text-moss-700 sm:grid-cols-2">
            <li>1. Mulai dari topik yang benar-benar ingin kamu teliti.</li>
            <li>2. Baca dan pahami setiap draf sebelum memakainya.</li>
            <li>3. Klik sitasi, buka DOI-nya, pastikan isinya sesuai kutipanmu.</li>
            <li>4. Tulis ulang dengan bahasamu sendiri, lalu minta masukan pembimbing.</li>
            <li>5. Periksa format akhir sesuai pedoman kampusmu.</li>
            <li>6. Cek kemiripan dengan alat resmi kampus sebelum submit.</li>
          </ol>
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href="/ruang-kerja"
            className="rounded-full bg-clay-500 px-5 py-2.5 text-sm font-semibold text-white hover:bg-clay-600"
          >
            Buka ruang kerja demo
          </Link>
          <Link
            href="/#faq"
            className="rounded-full border border-ink/15 bg-white px-5 py-2.5 text-sm font-semibold text-ink hover:border-ink/30"
          >
            Baca FAQ
          </Link>
        </div>
      </section>
    </>
  );
}
