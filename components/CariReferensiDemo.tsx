"use client";

import { useMemo, useState } from "react";
import { REFERENCES, REFERENCE_BY_ID, type Reference } from "@/data/references";
import { doiUrl } from "@/lib/export";

const EXAMPLE_QUERIES = ["literasi digital", "umkm", "stunting", "self efficacy", "pelayanan publik", "pariwisata"];

function matchRef(ref: Reference, q: string): boolean {
  const needle = q.trim().toLowerCase();
  if (!needle) return true;
  const haystack = [
    ref.title,
    ref.journal,
    ref.publisher ?? "",
    String(ref.year),
    ref.doi,
    ...ref.topics,
    ...ref.authors.map((a) => `${a.given} ${a.family}`),
  ]
    .join(" ")
    .toLowerCase();
  return needle.split(/\s+/).every((part) => haystack.includes(part));
}

export default function CariReferensiDemo() {
  const [query, setQuery] = useState("");
  const [openId, setOpenId] = useState<string | null>(null);
  const [onlyVerified, setOnlyVerified] = useState(false);
  const [added, setAdded] = useState<Set<string>>(new Set());

  const results = useMemo(() => {
    return REFERENCES.filter((r) => matchRef(r, query)).filter((r) =>
      onlyVerified ? r.status === "verified" : true,
    );
  }, [query, onlyVerified]);

  const openRef = openId ? REFERENCE_BY_ID[openId] : null;

  function tambah(ref: Reference) {
    setAdded((prev) => {
      if (prev.has(ref.id)) {
        const next = new Set(prev);
        next.delete(ref.id);
        return next;
      }
      const next = new Set(prev);
      next.add(ref.id);
      return next;
    });
  }

  return (
    <div className="grid gap-5 lg:grid-cols-[1.25fr_1fr]">
      <div>
        <div className="flex flex-col gap-2 sm:flex-row">
          <div className="relative flex-1">
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
              className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-3"
            >
              <circle cx="11" cy="11" r="6.5" stroke="currentColor" strokeWidth="1.8" />
              <path d="M16 16l4.5 4.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            </svg>
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Cari topik, judul, penulis, atau DOI…"
              aria-label="Cari referensi demo"
              className="w-full rounded-full border border-line bg-white py-2.5 pl-10 pr-4 text-sm text-ink outline-none placeholder:text-ink-3 focus:border-clay-400 focus:ring-2 focus:ring-clay-100"
            />
          </div>
          <label className="inline-flex cursor-pointer items-center gap-2 self-start rounded-full border border-line bg-white px-3.5 py-2.5 text-sm text-ink-2 sm:self-auto">
            <input
              type="checkbox"
              checked={onlyVerified}
              onChange={(e) => setOnlyVerified(e.target.checked)}
              className="accent-clay-500"
            />
            Hanya terverifikasi
          </label>
        </div>

        <div className="mt-3 flex flex-wrap items-center gap-2">
          <span className="text-xs text-ink-3">Coba:</span>
          {EXAMPLE_QUERIES.map((ex) => (
            <button
              key={ex}
              type="button"
              onClick={() => setQuery(ex)}
              className={`rounded-full border px-2.5 py-1 text-xs transition ${
                query.trim().toLowerCase() === ex
                  ? "border-clay-400 bg-clay-100 font-semibold text-clay-700"
                  : "border-line bg-paper-2 text-ink-2 hover:border-clay-400 hover:text-clay-600"
              }`}
            >
              {ex}
            </button>
          ))}
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-2">
          <span className="rounded-full border border-gold-400/60 bg-gold-100/70 px-2.5 py-1 text-[0.68rem] font-semibold text-gold-600">
            Demo · {REFERENCES.length} artikel contoh
          </span>
          <p className="text-xs text-ink-3">
            {query.trim()
              ? `Menampilkan ${results.length} dari ${REFERENCES.length} referensi contoh untuk “${query.trim()}”.`
              : `Menampilkan ${results.length} dari ${REFERENCES.length} referensi contoh.`}{" "}
            Pencarian ini hanya menyaring pustaka demo di peramban, bukan kueri Crossref langsung.
            Semua metadata diambil dari catatan Crossref; tidak ada DOI yang dikarang.
          </p>
        </div>

        <ul className="mt-3 divide-y divide-line overflow-hidden rounded-2xl border border-line bg-white" data-testid="hasil-referensi">
          {results.length === 0 && (
            <li className="px-4 py-8 text-center text-sm text-ink-3">
              Belum ada referensi contoh yang cocok dengan &ldquo;{query}&rdquo;. Di produk penuh,
              pencarian akan diteruskan ke sumber metadata resmi.
            </li>
          )}
          {results.map((ref) => {
            const isOpen = openId === ref.id;
            const isAdded = added.has(ref.id);
            return (
              <li key={ref.id} className="px-4 py-3.5 sm:px-5">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-[0.95rem] font-semibold leading-snug text-ink">
                      {ref.title}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-ink-2">
                      {ref.authors.map((a) => a.family).join(", ")} · {ref.journal} · {ref.year}
                      {ref.volume ? ` · ${ref.volume}${ref.issue ? `(${ref.issue})` : ""}` : ""}
                      {ref.pages ? `, ${ref.pages}` : ""}
                    </p>
                    <p className="mt-1 font-mono text-[0.7rem] text-ink-3">doi:{ref.doi}</p>
                  </div>
                  <span
                    className={`shrink-0 rounded-full px-2 py-0.5 text-[0.68rem] font-semibold ${
                      ref.status === "verified"
                        ? "bg-moss-100 text-moss-700"
                        : "bg-gold-100 text-gold-600"
                    }`}
                  >
                    {ref.status === "verified" ? "Terverifikasi" : "Perlu ditinjau"}
                  </span>
                </div>
                <div className="mt-2.5 flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setOpenId(isOpen ? null : ref.id)}
                    aria-expanded={isOpen}
                    className="rounded-full border border-line bg-paper px-3 py-1 text-xs font-semibold text-ink-2 hover:border-ink/25"
                  >
                    {isOpen ? "Tutup bukti" : "Lihat bukti"}
                  </button>
                  <a
                    href={doiUrl(ref.doi)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-full border border-line bg-paper px-3 py-1 text-xs font-semibold text-ink-2 hover:border-ink/25"
                  >
                    Buka di doi.org ↗
                  </a>
                  <button
                    type="button"
                    onClick={() => tambah(ref)}
                    aria-pressed={isAdded}
                    className={`rounded-full px-3 py-1 text-xs font-semibold transition ${
                      isAdded
                        ? "bg-moss-100 text-moss-700"
                        : "bg-clay-500 text-white hover:bg-clay-600"
                    }`}
                  >
                    {isAdded ? "Ditambahkan ke pustaka" : "Tambah ke pustaka"}
                  </button>
                </div>
              </li>
            );
          })}
        </ul>
      </div>

      <aside className="lg:sticky lg:top-24 lg:self-start">
        <div className="rounded-2xl border border-line bg-paper-2/60 p-5">
          <h3 className="text-sm font-semibold uppercase tracking-wide text-ink-3">
            Kartu bukti sitasi
          </h3>
          {openRef ? (
            <div className="mt-3">
              <p className="font-display text-lg leading-snug text-ink">{openRef.title}</p>
              <p className="mt-1 text-xs text-ink-2">
                {openRef.authors.map((a) => (a.given ? `${a.family}, ${a.given}` : a.family)).join("; ")}
              </p>
              <dl className="mt-3 grid grid-cols-[auto_1fr] gap-x-3 gap-y-1.5 text-xs">
                <dt className="text-ink-3">Jurnal</dt>
                <dd className="text-ink-2">{openRef.journal}</dd>
                <dt className="text-ink-3">Tahun</dt>
                <dd className="text-ink-2">{openRef.year}</dd>
                <dt className="text-ink-3">Volume</dt>
                <dd className="text-ink-2">
                  {openRef.volume ?? "—"}
                  {openRef.issue ? ` (${openRef.issue})` : ""}
                  {openRef.pages ? `, ${openRef.pages}` : ""}
                </dd>
                <dt className="text-ink-3">DOI</dt>
                <dd className="break-all font-mono text-[0.68rem] text-ink-2">{openRef.doi}</dd>
                <dt className="text-ink-3">Status</dt>
                <dd className={openRef.status === "verified" ? "text-moss-700" : "text-gold-600"}>
                  {openRef.status === "verified" ? "Metadata terverifikasi" : "Perlu ditinjau"}
                </dd>
              </dl>
              <div className="mt-3 rounded-xl border border-line bg-white p-3">
                <p className="text-[0.7rem] font-semibold uppercase tracking-wide text-ink-3">
                  Ringkasan pendukung (demo, bukan abstrak resmi)
                </p>
                <p className="mt-1 text-[0.85rem] leading-relaxed text-ink-2">{openRef.excerpt}</p>
              </div>
              <div className="mt-2 rounded-xl border border-gold-400/50 bg-gold-100/70 p-3">
                <p className="text-[0.7rem] font-semibold uppercase tracking-wide text-gold-600">
                  Catatan batasan
                </p>
                <p className="mt-1 text-[0.85rem] leading-relaxed text-gold-600">{openRef.note}</p>
              </div>
            </div>
          ) : (
            <p className="mt-3 text-sm leading-relaxed text-ink-3">
              Pilih &ldquo;Lihat bukti&rdquo; pada salah satu referensi. Di sini akan muncul metadata,
              tautan DOI, status pengecekan, dan catatan batasan — supaya kamu bisa menilai sendiri
              sebelum mengutipnya.
            </p>
          )}
        </div>
      </aside>
    </div>
  );
}
