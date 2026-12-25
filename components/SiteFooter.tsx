import Link from "next/link";
import { Logo } from "./Logo";

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-line bg-paper-2/70">
      <div className="wrap grid gap-10 py-14 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <Logo />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-ink-2">
            Ruang kerja riset untuk mahasiswa Indonesia. Kamu tetap penulisnya;
            Risetra bantu kerangkanya, referensinya, dan ketelitiannya.
          </p>
          <p className="mt-4 text-xs leading-relaxed text-ink-3">
            Dibangun dengan semangat untuk mahasiswa di Makassar dan Indonesia Timur.
          </p>
        </div>

        <div>
          <h3 className="font-sans text-xs font-semibold uppercase tracking-wider text-ink-3">
            Produk
          </h3>
          <ul className="mt-3 space-y-2 text-sm text-ink-2">
            <li><Link href="/fitur" className="hover:text-clay-600">Fitur</Link></li>
            <li><Link href="/harga" className="hover:text-clay-600">Harga</Link></li>
            <li><Link href="/ruang-kerja" className="hover:text-clay-600">Ruang Kerja</Link></li>
            <li><Link href="/#cara-kerja" className="hover:text-clay-600">Cara kerja</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="font-sans text-xs font-semibold uppercase tracking-wider text-ink-3">
            Jujur &amp; transparan
          </h3>
          <ul className="mt-3 space-y-2 text-sm text-ink-2">
            <li><Link href="/aturan" className="hover:text-clay-600">Aturan sitasi jujur</Link></li>
            <li><Link href="/aturan#bukan-joki" className="hover:text-clay-600">Bukan jasa joki</Link></li>
            <li><Link href="/#faq" className="hover:text-clay-600">FAQ</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="font-sans text-xs font-semibold uppercase tracking-wider text-ink-3">
            Mulai
          </h3>
          <ul className="mt-3 space-y-2 text-sm text-ink-2">
            <li><Link href="/masuk" className="hover:text-clay-600">Masuk</Link></li>
            <li><Link href="/daftar" className="hover:text-clay-600">Daftar gratis</Link></li>
            <li><Link href="/ruang-kerja" className="hover:text-clay-600">Buka ruang kerja</Link></li>
            <li><Link href="/harga#kredit" className="hover:text-clay-600">Cara kerja kredit</Link></li>
          </ul>
        </div>
      </div>

      <div className="border-t border-line">
        <div className="wrap flex flex-col gap-3 py-5 text-xs text-ink-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5">
            <span>© 2026 Risetra. Nama sementara, versi demo.</span>
            <Link href="/privasi" className="font-semibold text-ink-2 hover:text-clay-600">Privasi</Link>
            <Link href="/syarat" className="font-semibold text-ink-2 hover:text-clay-600">Syarat</Link>
            <Link href="/kontak" className="font-semibold text-ink-2 hover:text-clay-600">Kontak</Link>
            <Link href="/masuk" className="font-semibold text-ink-2 hover:text-clay-600">Masuk</Link>
          </div>
          <p>
            Demo ini menyimpan proyek hanya di perambanmu. Tidak ada data yang dikirim ke server.
          </p>
        </div>
      </div>
    </footer>
  );
}
