import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "@/components/SiteHeader";

export const metadata: Metadata = {
  title: "Ruang Kerja",
  description:
    "Ruang kerja Risetra: daftar proyek risetmu, mulai proyek baru, dan lanjut menulis bab per bab.",
};

export default function RuangKerjaLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <SiteHeader />
      <main className="min-h-[70vh]">{children}</main>
      <footer className="border-t border-line bg-paper-2/60">
        <div className="wrap flex flex-col gap-2 py-5 text-xs text-ink-3 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Risetra · demo lokal</p>
          <Link href="/" className="font-semibold text-ink-2 hover:text-clay-600">
            ← Kembali ke beranda
          </Link>
        </div>
      </footer>
    </>
  );
}
