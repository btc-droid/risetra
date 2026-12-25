"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import { LogoLink } from "./Logo";

const LINKS = [
  { href: "/fitur", label: "Fitur" },
  { href: "/harga", label: "Harga" },
  { href: "/aturan", label: "Aturan Main" },
  { href: "/#faq", label: "FAQ" },
];

function isActive(pathname: string, href: string) {
  return href.startsWith("/") && !href.includes("#") && pathname === href;
}

function linkClass(active: boolean) {
  return `rounded-full px-3.5 py-1.5 text-[0.95rem] font-medium transition-colors ${
    active ? "bg-paper-3 text-ink" : "text-ink-2 hover:bg-paper-2 hover:text-ink"
  }`;
}

/** Navigasi desktop: memakai usePathname, jadi dibungkus Suspense oleh induknya. */
function NavLinksWithActive() {
  const pathname = usePathname() ?? "/";
  return (
    <>
      {LINKS.map((l) => (
        <Link key={l.href} href={l.href} className={linkClass(isActive(pathname, l.href))}>
          {l.label}
        </Link>
      ))}
    </>
  );
}

/** Cadangan statis saat pathname belum tersedia (prerender). */
function NavLinksStatic() {
  return (
    <>
      {LINKS.map((l) => (
        <Link key={l.href} href={l.href} className={linkClass(false)}>
          {l.label}
        </Link>
      ))}
    </>
  );
}

function MobileLinks({ onNavigate }: { onNavigate: () => void }) {
  return (
    <>
      {LINKS.map((l) => (
        <Link
          key={l.href}
          href={l.href}
          onClick={onNavigate}
          className="rounded-full px-3.5 py-2 text-[0.95rem] font-medium text-ink-2 hover:bg-paper-2 hover:text-ink"
        >
          {l.label}
        </Link>
      ))}
    </>
  );
}

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  // Tutup menu saat ukuran layar berubah ke desktop.
  useEffect(() => {
    if (!open) return;
    const onResize = () => {
      if (window.innerWidth >= 768) setOpen(false);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [open]);

  return (
    <header className="sticky top-0 z-40 border-b border-line/80 bg-paper/90 backdrop-blur-md">
      <div className="wrap flex h-16 items-center justify-between gap-4">
        <LogoLink />

        <nav className="hidden items-center gap-1 md:flex" aria-label="Navigasi utama">
          <Suspense fallback={<NavLinksStatic />}>
            <NavLinksWithActive />
          </Suspense>
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          <Link
            href="/ruang-kerja"
            className="rounded-full border border-ink/15 bg-white px-4 py-2 text-[0.9rem] font-semibold text-ink transition hover:border-ink/30 hover:bg-paper-2"
          >
            Ruang Kerja
          </Link>
          <Link
            href="/masuk"
            className="px-2 py-2 text-[0.9rem] font-semibold text-ink-2 transition hover:text-clay-600"
          >
            Masuk
          </Link>
          <Link
            href="/daftar"
            className="rounded-full bg-clay-500 px-4 py-2 text-[0.9rem] font-semibold text-white shadow-sm transition hover:bg-clay-600"
          >
            Mulai gratis
          </Link>
        </div>

        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line bg-white text-ink md:hidden"
          aria-label={open ? "Tutup menu" : "Buka menu"}
          aria-expanded={open}
          aria-controls="menu-hp"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          ) : (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          )}
        </button>
      </div>

      {open && (
        <div id="menu-hp" className="border-t border-line bg-paper md:hidden">
          <div className="wrap flex flex-col gap-1 py-3">
            <MobileLinks onNavigate={() => setOpen(false)} />
            <div className="mt-2 flex flex-col gap-2 border-t border-line pt-3">
              <Link
                href="/ruang-kerja"
                onClick={() => setOpen(false)}
                className="rounded-full border border-ink/15 bg-white px-4 py-2.5 text-center text-sm font-semibold text-ink"
              >
                Ruang Kerja
              </Link>
              <Link
                href="/masuk"
                onClick={() => setOpen(false)}
                className="rounded-full border border-line bg-white px-4 py-2.5 text-center text-sm font-semibold text-ink"
              >
                Masuk
              </Link>
              <Link
                href="/daftar"
                onClick={() => setOpen(false)}
                className="rounded-full bg-clay-500 px-4 py-2.5 text-center text-sm font-semibold text-white"
              >
                Mulai gratis
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
