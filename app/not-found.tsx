import type { Metadata, Route } from "next";
import Link from "next/link";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";

export const metadata: Metadata = {
  title: "Halaman tidak ditemukan",
};

export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main className="wrap flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
        <p className="font-mono text-sm font-semibold text-clay-600">404</p>
        <h1 className="mt-2 font-display text-4xl font-semibold text-ink">
          Halaman ini belum ditulis.
        </h1>
        <p className="mt-3 max-w-md text-sm leading-relaxed text-ink-2">
          Mungkin tautannya salah ketik, atau halaman sudah dipindahkan. Kembali ke beranda atau
          langsung buka ruang kerja.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link
            href={"/" as Route}
            className="rounded-full bg-clay-500 px-5 py-2.5 text-sm font-semibold text-white hover:bg-clay-600"
          >
            Ke beranda
          </Link>
          <Link
            href={"/ruang-kerja" as Route}
            className="rounded-full border border-ink/15 bg-white px-5 py-2.5 text-sm font-semibold text-ink hover:border-ink/30"
          >
            Ruang kerja
          </Link>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
