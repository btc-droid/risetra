import Link from "next/link";
import { FEATURES } from "@/data/features";
import { FAQS } from "@/data/faq";
import { REFERENCES, referenceStats } from "@/data/references";
import { FaqAccordion } from "@/components/FaqAccordion";
import { PricingSection } from "@/components/PricingSection";
import { ReferensiSection, WorkspacePreview } from "@/components/landing/WorkspacePreview";
import { RulesSection } from "@/components/landing/RulesSection";

const STEPS = [
  {
    n: "01",
    title: "Isi topik",
    body: "Tulis topik kasarmu, pilih jenis karya (skripsi, tesis, artikel), dan sebut lokasi penelitian bila ada. Tidak perlu paham prompt.",
    detail: "Contoh: \"literasi digital mahasiswa Makassar\"",
  },
  {
    n: "02",
    title: "Risetra menyusun",
    body: "Kerangka bab disiapkan. Untuk tiap sub-bab, Risetra memberi draf awal, pertanyaan pemandu, dan referensi yang metadatanya bisa dicek.",
    detail: "Bab 1-5 atau IMRAD, tergantung jenis karya",
  },
  {
    n: "03",
    title: "Tinjau, edit, ekspor",
    body: "Baca dan sunting setiap bagian. Klik sitasi untuk melihat bukti. Kalau sudah yakin, ekspor ke Word dan lanjut diskusi dengan pembimbing.",
    detail: "Ekspor .docx siap kamu rapikan",
  },
];

function Arrow() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M3 8h10m0 0l-3.5-3.5M13 8l-3.5 3.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function HomePage() {
  const stats = referenceStats();

  return (
    <main>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-line">
        <div className="absolute inset-0 -z-10 bg-dots opacity-60" aria-hidden="true" />
        <div
          className="absolute -right-24 -top-24 -z-10 h-72 w-72 rounded-full bg-clay-100 blur-3xl"
          aria-hidden="true"
        />
        <div className="wrap grid items-center gap-10 py-14 sm:py-20 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12">
          <div className="animate-rise">
            <span className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-3.5 py-1.5 text-xs font-semibold text-ink-2">
              <span className="h-1.5 w-1.5 rounded-full bg-moss-500" />
              Untuk mahasiswa S1 — dimulai dari Makassar &amp; Indonesia Timur
            </span>
            <p className="mt-3 inline-flex max-w-xl items-start gap-2 rounded-xl border border-gold-400/60 bg-gold-100/70 px-3.5 py-2.5 text-[0.82rem] font-medium leading-relaxed text-gold-700">
              <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-gold-500" aria-hidden="true" />
              <span>
                <strong className="font-semibold">Versi demo lokal.</strong> Data contoh 18 artikel,
                proyek tersimpan di peramban ini saja, belum ada login atau pembayaran nyata.
              </span>
            </p>
            <h1 className="mt-5 font-display text-[2.5rem] font-semibold leading-[1.08] tracking-tight text-ink sm:text-6xl">
              Stuck di judul dan proposal?{" "}
              <span className="relative inline-block text-clay-600">
                Mari susun bertahap.
                <svg
                  className="absolute -bottom-1.5 left-0 h-2.5 w-full text-clay-200"
                  viewBox="0 0 200 10"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <path d="M2 7C40 2 80 9 120 4s60-1 78 3" stroke="currentColor" strokeWidth="3" fill="none" strokeLinecap="round" />
                </svg>
              </span>
            </h1>
            <p className="mt-6 max-w-xl text-[1.05rem] leading-relaxed text-ink-2">
              Risetra membantumu menyusun proposal dan skripsi dengan referensi jurnal yang
              metadatanya benar-benar ada dan bisa kamu verifikasi sendiri. Setiap sitasi bisa
              diklik untuk melihat buktinya.
            </p>
            <p className="mt-3 max-w-xl text-[0.95rem] leading-relaxed text-ink-3">
              Kamu tetap penulisnya. Risetra bantu kerangka, referensi, dan ketelitiannya — bukan
              menggantikanmu atau dosen pembimbing.
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/daftar"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-clay-500 px-6 py-3 text-[0.95rem] font-semibold text-white shadow-sm transition hover:bg-clay-600"
              >
                Mulai gratis
                <Arrow />
              </Link>
              <Link
                href="/ruang-kerja"
                className="inline-flex items-center justify-center rounded-full border border-ink/15 bg-white px-6 py-3 text-[0.95rem] font-semibold text-ink transition hover:border-ink/30 hover:bg-paper-2"
              >
                Buka ruang kerja (demo)
              </Link>
            </div>
            <p className="mt-3 text-xs text-ink-3">
              20 kredit gratis di demo · tanpa kartu kredit · proyek tersimpan di perambanmu
            </p>
          </div>

          <div className="animate-rise [animation-delay:120ms]">
            <WorkspacePreview />
          </div>
        </div>
      </section>

      {/* Statistik jujur */}
      <section className="border-b border-line bg-white">
        <div className="wrap grid gap-6 py-8 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="font-display text-3xl font-semibold text-ink">
              {stats.total} <span className="text-base font-normal text-ink-3">referensi</span>
            </p>
            <p className="mt-1 text-xs leading-relaxed text-ink-2">
              Artikel jurnal contoh di pustaka demo ini, semuanya dengan DOI yang bisa dicek di
              doi.org.
            </p>
          </div>
          <div>
            <p className="font-display text-3xl font-semibold text-ink">
              {stats.verified}{" "}
              <span className="text-base font-normal text-ink-3">terverifikasi</span>
            </p>
            <p className="mt-1 text-xs leading-relaxed text-ink-2">
              Metadatanya cocok dengan catatan Crossref. {stats.review} sisanya ditandai &ldquo;perlu
              ditinjau&rdquo; karena ada data yang belum lengkap.
            </p>
          </div>
          <div>
            <p className="font-display text-3xl font-semibold text-ink">
              {stats.oldest}–{stats.newest}
            </p>
            <p className="mt-1 text-xs leading-relaxed text-ink-2">
              Rentang tahun terbit rujukan demo. Kami tidak mengklaim jumlah pengguna atau angka
              pencapaian yang belum bisa dibuktikan.
            </p>
          </div>
          <div>
            <p className="font-display text-3xl font-semibold text-ink">
              1–2<span className="text-base font-normal text-ink-3"> menit</span>
            </p>
            <p className="mt-1 text-xs leading-relaxed text-ink-2">
              Perkiraan waktu untuk mencoba alur &ldquo;isi topik → lihat arah judul&rdquo; di demo
              ini, diukur dari jumlah langkah, bukan klaim riset.
            </p>
          </div>
        </div>
      </section>

      {/* Cara kerja */}
      <section id="cara-kerja" className="wrap scroll-mt-24 py-16 sm:py-20">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-widest text-clay-600">Cara kerja</p>
          <h2 className="mt-2 font-display text-3xl font-semibold leading-tight text-ink sm:text-4xl">
            Tiga langkah, tidak bikin pusing.
          </h2>
          <p className="mt-3 text-[0.98rem] leading-relaxed text-ink-2">
            Kamu fokus pada isi pikiranmu. Risetra mengurus kerangka, penelusuran rujukan, dan
            kerapian format.
          </p>
        </div>

        <ol className="mt-9 grid gap-4 md:grid-cols-3">
          {STEPS.map((s, i) => (
            <li
              key={s.n}
              className="relative rounded-2xl border border-line bg-white p-6 shadow-card"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-sm font-semibold text-clay-500">{s.n}</span>
                {i < STEPS.length - 1 && (
                  <span className="hidden text-ink-3 md:block" aria-hidden="true">
                    <Arrow />
                  </span>
                )}
              </div>
              <h3 className="mt-3 font-display text-[1.35rem] font-semibold text-ink">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-2">{s.body}</p>
              <p className="mt-3 rounded-lg bg-paper-2/70 px-3 py-2 font-mono text-[0.72rem] text-ink-3">
                {s.detail}
              </p>
            </li>
          ))}
        </ol>
      </section>

      {/* Fitur */}
      <section id="fitur" className="scroll-mt-24 border-y border-line bg-paper-2/40 py-16 sm:py-20">
        <div className="wrap">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-clay-600">Fitur</p>
            <h2 className="mt-2 font-display text-3xl font-semibold leading-tight text-ink sm:text-4xl">
              Semua yang kamu butuhkan untuk menulis dengan tenang.
            </h2>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map((f) => (
              <article key={f.id} className="rounded-2xl border border-line bg-white p-5 shadow-card">
                <h3 className="font-display text-[1.15rem] font-semibold text-ink">{f.name}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-2">{f.tagline}</p>
                <ul className="mt-3 space-y-1.5 text-[0.82rem] text-ink-2">
                  {f.points.map((p) => (
                    <li key={p} className="flex gap-2">
                      <span className="mt-[0.4rem] h-1.5 w-1.5 shrink-0 rounded-full bg-clay-400" />
                      {p}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>

          <div className="mt-6">
            <Link
              href="/fitur"
              className="inline-flex items-center gap-2 text-sm font-semibold text-clay-600 underline-offset-4 hover:underline"
            >
              Lihat contoh tiap fitur <Arrow />
            </Link>
          </div>
        </div>
      </section>

      {/* Cari referensi demo */}
      <ReferensiSection />

      {/* Aturan */}
      <RulesSection />

      {/* Harga */}
      <section id="harga" className="wrap scroll-mt-24 py-16 sm:py-20">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-widest text-clay-600">Harga</p>
          <h2 className="mt-2 font-display text-3xl font-semibold leading-tight text-ink sm:text-4xl">
            Mulai gratis, naik paket saat butuh.
          </h2>
          <p className="mt-3 text-[0.98rem] leading-relaxed text-ink-2">
            Paket mahasiswa untuk satu skripsi, paket profesor untuk membimbing banyak mahasiswa
            sekaligus. Semuanya berbasis kredit yang bisa kamu hitung sendiri.
          </p>
        </div>
        <div className="mt-7">
          <PricingSection compact />
        </div>
        <div className="mt-5">
          <Link
            href="/harga"
            className="inline-flex items-center gap-2 text-sm font-semibold text-clay-600 underline-offset-4 hover:underline"
          >
            Lihat rincian paket dan biaya kredit <Arrow />
          </Link>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="scroll-mt-24 border-t border-line bg-paper-2/40 py-16 sm:py-20">
        <div className="wrap grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-clay-600">FAQ</p>
            <h2 className="mt-2 font-display text-3xl font-semibold leading-tight text-ink sm:text-4xl">
              Pertanyaan yang sering diajukan.
            </h2>
            <p className="mt-3 text-[0.95rem] leading-relaxed text-ink-2">
              Belum terjawab? Sampaikan ke pembimbing atau tim kami saat layanan online dibuka.
            </p>
          </div>
          <FaqAccordion items={FAQS.slice(0, 7)} />
        </div>
      </section>

      {/* CTA */}
      <section className="wrap py-16 sm:py-20">
        <div className="relative overflow-hidden rounded-[2rem] border border-line bg-ink px-6 py-12 text-center shadow-lift sm:px-12">
          <div className="absolute inset-0 -z-0 bg-grid opacity-[0.07]" aria-hidden="true" />
          <div className="relative z-10 mx-auto max-w-2xl">
            <h2 className="font-display text-3xl font-semibold leading-tight text-paper sm:text-[2.6rem]">
              Mulai dari satu topik kasar. Sisanya kita susun bareng.
            </h2>
            <p className="mt-4 text-[0.98rem] leading-relaxed text-paper/75">
              Daftar gratis, dapat 20 kredit untuk mencoba, lalu buka ruang kerja. Tidak perlu kartu
              kredit dan tidak ada langganan otomatis.
            </p>
            <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
              <Link
                href="/daftar"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-clay-400 px-6 py-3 text-[0.95rem] font-semibold text-ink transition hover:bg-clay-200"
              >
                Daftar gratis sekarang <Arrow />
              </Link>
              <Link
                href="/ruang-kerja"
                className="inline-flex items-center justify-center rounded-full border border-paper/25 px-6 py-3 text-[0.95rem] font-semibold text-paper transition hover:bg-paper/10"
              >
                Intip ruang kerja
              </Link>
            </div>
          </div>
        </div>
      </section>

      <p className="wrap pb-4 text-center text-xs text-ink-3">
        Pustaka demo memuat {REFERENCES.length} referensi contoh dengan metadata dari Crossref.
      </p>
    </main>
  );
}
