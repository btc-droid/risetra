import Link from "next/link";
import { REFERENCES } from "@/data/references";
import CariReferensiDemo from "../CariReferensiDemo";

/** Pratinjau ruang kerja di landing: kartu editor mini + panel bukti. */
export function WorkspacePreview() {
  return (
    <div className="overflow-hidden rounded-[1.75rem] border border-line bg-white shadow-lift">
      <div className="flex items-center justify-between border-b border-line bg-paper-2/70 px-4 py-3">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-clay-400" />
          <span className="h-2.5 w-2.5 rounded-full bg-gold-400" />
          <span className="h-2.5 w-2.5 rounded-full bg-moss-500" />
        </div>
        <span className="font-mono text-[0.68rem] text-ink-3">risetra / ruang-kerja</span>
        <span className="rounded-full bg-moss-100 px-2 py-0.5 text-[0.62rem] font-semibold text-moss-700">
          Demo lokal
        </span>
      </div>

      <div className="grid gap-0 md:grid-cols-[160px_minmax(0,1fr)]">
        <aside className="hidden border-r border-line bg-paper/60 p-3 md:block">
          <p className="px-1 pb-2 text-[0.62rem] font-semibold uppercase tracking-wider text-ink-3">
            Bab
          </p>
          <ul className="space-y-1 text-[0.78rem]">
            {[
              { num: "BAB I", label: "Pendahuluan", color: "bg-moss-500", active: true },
              { num: "BAB II", label: "Tinjauan Pustaka", color: "bg-gold-400" },
              { num: "BAB III", label: "Metode", color: "bg-moss-500" },
              { num: "BAB IV", label: "Hasil", color: "bg-paper-3" },
              { num: "BAB V", label: "Penutup", color: "bg-paper-3" },
            ].map((c) => (
              <li
                key={c.num}
                className={`flex items-center gap-2 rounded-lg px-2 py-1.5 ${
                  c.active ? "bg-paper-3 font-semibold text-ink" : "text-ink-2"
                }`}
              >
                <span className={`h-1.5 w-1.5 rounded-full ${c.color}`} />
                <span>
                  <span className="block text-[0.58rem] uppercase tracking-wide text-ink-3">{c.num}</span>
                  <span className="block truncate">{c.label}</span>
                </span>
              </li>
            ))}
          </ul>
        </aside>

        <div className="p-4 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className="text-[0.62rem] font-semibold uppercase tracking-widest text-clay-600">
                BAB I · 1.1 Latar belakang
              </p>
              <p className="mt-0.5 font-display text-[0.98rem] font-semibold leading-snug text-ink sm:text-[1.05rem]">
                Pengaruh Literasi Digital terhadap Kesiapan Kerja Mahasiswa Akhir di Kota Makassar
              </p>
            </div>
            <span className="rounded-full bg-gold-100 px-2 py-0.5 text-[0.62rem] font-semibold text-gold-600">
              1 catatan jujur
            </span>
          </div>

          <div className="mt-3 rounded-xl border border-line bg-paper/40 p-3.5 text-[0.82rem] leading-relaxed text-ink-2">
            <p>
              Persiapan kerja mahasiswa tingkat akhir semakin sering dikaitkan dengan kemampuan
              memahami dan menggunakan teknologi. Sejumlah studi di Indonesia menemukan hubungan
              antara literasi digital dan kesiapan kerja Generasi Z{" "}
              <span className="inline-flex items-baseline gap-0.5 rounded bg-moss-50 px-1 font-medium text-moss-700 underline decoration-dotted underline-offset-2">
                (Musafa &amp; Shofiyuddin, 2025) ↗
              </span>
              , sementara efikasi diri juga sering dianggap sebagai determinan kesiapan kerja{" "}
              <span className="inline-flex items-baseline gap-0.5 rounded bg-moss-50 px-1 font-medium text-moss-700 underline decoration-dotted underline-offset-2">
                (Bandura, 1977) ↗
              </span>
              .
            </p>
          </div>

          <div className="mt-3 grid gap-2 sm:grid-cols-[1fr_auto] sm:items-center">
            <div className="rounded-xl border border-gold-400/50 bg-gold-100/60 px-3 py-2 text-[0.72rem] leading-relaxed text-gold-600">
              <span className="font-semibold">Catatan jujur: </span>klaim pembuka belum punya rujukan.
              Tambahkan data resmi atau perbaiki kalimatnya sebelum dipakai.
            </div>
            <Link
              href="/ruang-kerja"
              className="inline-flex items-center justify-center gap-1.5 rounded-full bg-clay-500 px-3.5 py-2 text-[0.72rem] font-semibold text-white transition hover:bg-clay-600"
            >
              Buka ruang kerja
            </Link>
          </div>

          <p className="mt-3 px-0.5 text-[0.68rem] leading-relaxed text-ink-3">
            Pratinjau statis dari proyek contoh. Sitasi yang bisa diklik ada di ruang kerja dan di
            bagian cari referensi di halaman ini.
          </p>
        </div>
      </div>
    </div>
  );
}

/** Bagian "coba sekarang" untuk halaman utama: pencarian referensi demo. */
export function ReferensiSection() {
  return (
    <section id="referensi" className="wrap scroll-mt-24 py-16 sm:py-20">
      <div className="max-w-2xl">
        <p className="text-xs font-semibold uppercase tracking-widest text-clay-600">
          Coba langsung, tanpa daftar
        </p>
        <h2 className="mt-2 font-display text-3xl font-semibold leading-tight text-ink sm:text-4xl">
          Cari referensi. Klik untuk lihat buktinya.
        </h2>
        <p className="mt-3 text-[0.98rem] leading-relaxed text-ink-2">
          Ini data contoh dari proyek Risetra:{" "}
          <span className="font-semibold text-ink">{REFERENCES.length} artikel jurnal</span> dengan metadata yang
          diambil dari catatan Crossref. Coba cari topik, lalu buka kartu buktinya. Kalau metadata
          belum bisa dipastikan, kami tandai &ldquo;perlu ditinjau&rdquo; — bukan disembunyikan.
        </p>
      </div>
      <div className="mt-7">
        <CariReferensiDemo />
      </div>
    </section>
  );
}
