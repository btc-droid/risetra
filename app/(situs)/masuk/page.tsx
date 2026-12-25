import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Masuk",
  description:
    "Masuk ke ruang kerja demo Risetra. Belum ada kata sandi di versi demo: proyekmu tersimpan di peramban ini.",
};

export default function MasukPage() {
  return (
    <div className="wrap grid gap-10 py-10 lg:grid-cols-[1.05fr_0.95fr] lg:py-16">
      <div>
        <p className="text-xs font-semibold uppercase tracking-widest text-clay-600">Masuk</p>
        <h1 className="mt-2 font-display text-3xl font-semibold leading-tight text-ink sm:text-[2.6rem]">
          Langsung lanjut ke proyekmu.
        </h1>
        <p className="mt-4 max-w-lg text-[0.98rem] leading-relaxed text-ink-2">
          Versi demo ini belum memakai akun dengan kata sandi. Proyek, catatan revisi, dan kredit
          demomu tersimpan di peramban ini, jadi cukup buka ruang kerja untuk melanjutkan.
        </p>
        <p className="mt-3 max-w-lg text-[0.92rem] leading-relaxed text-ink-3">
          Belum pernah mencoba? Isi topik di halaman Daftar untuk membuat proyek pertamamu, atau
          langsung lihat contoh proyek di ruang kerja.
        </p>
      </div>

      <div className="rounded-[1.75rem] border border-line bg-white p-6 shadow-card sm:p-7">
        <h2 className="font-display text-2xl font-semibold text-ink">Masuk ke ruang kerja</h2>
        <p className="mt-1 text-sm text-ink-2">
          Tanpa kata sandi di versi demo. Data tetap di perangkatmu.
        </p>

        <div className="mt-5 space-y-3">
          <Link
            href="/ruang-kerja"
            className="block w-full rounded-full bg-clay-500 px-5 py-3 text-center text-sm font-semibold text-white shadow-sm transition hover:bg-clay-600"
          >
            Buka ruang kerja
          </Link>
          <Link
            href="/daftar"
            className="block w-full rounded-full border border-ink/15 bg-white px-5 py-3 text-center text-sm font-semibold text-ink transition hover:border-ink/30 hover:bg-paper-2"
          >
            Bikin akun demo baru
          </Link>
        </div>

        <div className="mt-5 rounded-2xl border border-gold-400/50 bg-gold-100/60 p-4">
          <p className="text-xs font-semibold uppercase tracking-wide text-gold-700">Catatan jujur</p>
          <p className="mt-1 text-[0.85rem] leading-relaxed text-gold-700">
            Belum ada login email atau Google di tahap demo. Kalau kamu membuka di peramban lain atau
            membersihkan data situs, proyek di peramban lama tidak ikut berpindah.
          </p>
        </div>

        <p className="mt-4 text-center text-xs text-ink-3">
          Dengan lanjut, kamu memahami{" "}
          <Link href="/privasi" className="font-semibold text-clay-600 underline underline-offset-2">
            kebijakan privasi
          </Link>{" "}
          dan{" "}
          <Link href="/syarat" className="font-semibold text-clay-600 underline underline-offset-2">
            syarat &amp; ketentuan
          </Link>
          .
        </p>
      </div>
    </div>
  );
}
