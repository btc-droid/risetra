"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { CHAPTER_STATUS_LABEL, PROJECT_TYPE_META, type ProjectType } from "@/data/types";
import { useProjects } from "@/lib/use-projects";

export default function RuangKerjaPage() {
  const router = useRouter();
  const { projects, loading, createProject, deleteProject, resetDemo } = useProjects();

  const [showForm, setShowForm] = useState(false);
  const [title, setTitle] = useState("");
  const [type, setType] = useState<ProjectType>("skripsi");
  const [campus, setCampus] = useState("");
  const [field, setField] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [confirmDelete, setConfirmDelete] = useState<string | null>(null);
  const titleRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (showForm) titleRef.current?.focus();
  }, [showForm]);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (title.trim().length < 6) {
      setError("Judul proyek minimal 6 karakter. Belum punya judul pasti? Tulis topik kasarnya dulu.");
      return;
    }
    setError(null);
    const p = createProject({ title, type, campus, field });
    router.push(`/ruang-kerja/${encodeURIComponent(p.id)}`);
  }

  return (
    <div className="wrap py-10">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-clay-600">
            Ruang kerja demo
          </p>
          <h1 className="mt-1 font-display text-3xl font-semibold text-ink sm:text-4xl">
            Proyek risetmu
          </h1>
          <p className="mt-2 max-w-xl text-[0.95rem] leading-relaxed text-ink-2">
            Pilih proyek untuk lanjut menulis, atau mulai proyek baru. Semua yang kamu ubah
            tersimpan di peramban ini saja.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setShowForm((v) => !v)}
          aria-expanded={showForm}
          className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-clay-500 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-clay-600"
        >
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
            <path d="M7 2v10M2 7h10" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          </svg>
          Proyek baru
        </button>
      </div>

      {showForm && (
        <form
          onSubmit={submit}
          className="animate-rise mt-6 rounded-2xl border border-line bg-white p-5 shadow-card sm:p-6"
        >
          <h2 className="font-display text-xl font-semibold text-ink">Mulai proyek baru</h2>
          <p className="mt-1 text-sm text-ink-2">
            Pilih jenis karya dulu; kerangka bab akan disiapkan otomatis.
          </p>

          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label htmlFor="np-title" className="text-sm font-medium text-ink">
                Judul atau topik proyek
              </label>
              <input
                ref={titleRef}
                id="np-title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Contoh: Pengaruh Literasi Digital terhadap Kesiapan Kerja Mahasiswa di Makassar"
                className="mt-1.5 w-full rounded-xl border border-line bg-paper/50 px-3.5 py-2.5 text-sm text-ink outline-none placeholder:text-ink-3 focus:border-clay-400 focus:bg-white focus:ring-2 focus:ring-clay-100"
              />
              {error && (
                <p role="alert" className="mt-1.5 text-xs font-medium text-clay-700">
                  {error}
                </p>
              )}
            </div>

            <fieldset className="sm:col-span-2">
              <legend className="text-sm font-medium text-ink">Jenis karya</legend>
              <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-5">
                {(Object.keys(PROJECT_TYPE_META) as ProjectType[]).map((t) => {
                  const meta = PROJECT_TYPE_META[t];
                  const active = type === t;
                  return (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setType(t)}
                      aria-pressed={active}
                      className={`rounded-xl border px-3 py-2.5 text-left transition ${
                        active
                          ? "border-clay-500 bg-clay-50 ring-1 ring-clay-500"
                          : "border-line bg-white hover:border-ink/25"
                      }`}
                    >
                      <span className="block text-sm font-semibold text-ink">{meta.label}</span>
                      <span className="mt-0.5 block text-[0.7rem] text-ink-3">{meta.short}</span>
                    </button>
                  );
                })}
              </div>
              <p className="mt-2 text-xs text-ink-3">{PROJECT_TYPE_META[type].scope}</p>
            </fieldset>

            <div>
              <label htmlFor="np-campus" className="text-sm font-medium text-ink">
                Kampus <span className="font-normal text-ink-3">(opsional)</span>
              </label>
              <input
                id="np-campus"
                value={campus}
                onChange={(e) => setCampus(e.target.value)}
                placeholder="Mis. Universitas Hasanuddin"
                className="mt-1.5 w-full rounded-xl border border-line bg-paper/50 px-3.5 py-2.5 text-sm text-ink outline-none placeholder:text-ink-3 focus:border-clay-400 focus:bg-white focus:ring-2 focus:ring-clay-100"
              />
            </div>
            <div>
              <label htmlFor="np-field" className="text-sm font-medium text-ink">
                Bidang ilmu <span className="font-normal text-ink-3">(opsional)</span>
              </label>
              <input
                id="np-field"
                value={field}
                onChange={(e) => setField(e.target.value)}
                placeholder="Mis. Manajemen, Pendidikan, Kesehatan"
                className="mt-1.5 w-full rounded-xl border border-line bg-paper/50 px-3.5 py-2.5 text-sm text-ink outline-none placeholder:text-ink-3 focus:border-clay-400 focus:bg-white focus:ring-2 focus:ring-clay-100"
              />
            </div>
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-3">
            <button
              type="submit"
              className="rounded-full bg-clay-500 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-clay-600"
            >
              Buat proyek &amp; buka editor
            </button>
            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="rounded-full px-4 py-2.5 text-sm font-medium text-ink-2 hover:bg-paper-2"
            >
              Batal
            </button>
          </div>
        </form>
      )}

      <section className="mt-8" aria-labelledby="daftar-proyek">
        <h2 id="daftar-proyek" className="text-sm font-semibold uppercase tracking-wider text-ink-3">
          {loading ? "Memuat proyek…" : `Proyek terakhir (${projects?.length ?? 0})`}
        </h2>

        {loading && (
          <div className="mt-3 grid gap-3 md:grid-cols-2">
            {[0, 1].map((i) => (
              <div key={i} className="h-36 animate-pulse rounded-2xl border border-line bg-white/60" />
            ))}
          </div>
        )}

        {!loading && projects && projects.length === 0 && (
          <div className="mt-3 rounded-2xl border border-dashed border-line bg-white/60 p-8 text-center">
            <p className="font-display text-xl text-ink">Belum ada proyek.</p>
            <p className="mx-auto mt-1 max-w-md text-sm text-ink-2">
              Mulai dari satu topik kasar pun tidak apa-apa. Kamu bisa memakai Brainstorming Judul
              untuk mencari arah judul yang lebih jelas.
            </p>
            <button
              type="button"
              onClick={resetDemo}
              className="mt-4 rounded-full border border-line bg-white px-4 py-2 text-sm font-semibold text-ink-2 hover:border-ink/25"
            >
              Isi ulang dengan 2 proyek contoh
            </button>
          </div>
        )}

        {!loading && projects && projects.length > 0 && (
          <ul className="mt-3 grid gap-3 md:grid-cols-2">
            {projects.map((p) => {
              const totalCit = p.chapters.reduce(
                (n, c) => n + c.blocks.reduce((m, b) => m + (b.citationIds?.length ?? 0), 0),
                0,
              );
              const reviewed = p.chapters.filter((c) => c.status === "reviewed").length;
              return (
                <li key={p.id} className="relative">
                  <a
                    href={`/ruang-kerja/${p.id}`}
                    className="group block h-full rounded-2xl border border-line bg-white p-5 shadow-card transition hover:-translate-y-0.5 hover:shadow-lift"
                  >
                    <div className="flex items-center gap-2">
                      <span className="rounded-full bg-paper-2 px-2.5 py-0.5 text-[0.7rem] font-semibold text-ink-2">
                        {PROJECT_TYPE_META[p.type].label}
                      </span>
                      {p.campus && (
                        <span className="truncate text-[0.72rem] text-ink-3">{p.campus}</span>
                      )}
                    </div>
                    <h3 className="mt-2.5 font-display text-lg font-semibold leading-snug text-ink group-hover:text-clay-600">
                      {p.title}
                    </h3>
                    <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-ink-2">
                      <span>{reviewed}/{p.chapters.length} bab ditinjau</span>
                      <span>{totalCit} sitasi</span>
                      <span className="text-ink-3">{p.updatedAt}</span>
                    </div>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {p.chapters.map((c) => (
                        <span
                          key={c.id}
                          title={`${c.number} · ${CHAPTER_STATUS_LABEL[c.status]}`}
                          className={`h-1.5 flex-1 rounded-full ${
                            c.status === "reviewed"
                              ? "bg-moss-500"
                              : c.status === "needs_review"
                                ? "bg-gold-400"
                                : c.status === "draft"
                                  ? "bg-clay-400"
                                  : "bg-paper-3"
                          }`}
                        />
                      ))}
                    </div>
                  </a>
                  <button
                    type="button"
                    onClick={() => setConfirmDelete(p.id)}
                    aria-label={`Hapus proyek ${p.title}`}
                    className="absolute right-3 top-3 grid h-7 w-7 place-items-center rounded-full border border-transparent text-ink-3 opacity-70 transition hover:border-line hover:bg-paper hover:text-clay-600"
                  >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                      <path d="M5 7h14M10 7V5h4v2M7 7l1 12h8l1-12" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </button>
                  {confirmDelete === p.id && (
                    <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-3 rounded-2xl bg-paper/95 p-4 text-center">
                      <p className="text-sm font-semibold text-ink">Hapus proyek ini?</p>
                      <p className="text-xs text-ink-2">Teks yang sudah kamu tulis di proyek ini akan hilang dari peramban.</p>
                      <div className="flex gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            deleteProject(p.id);
                            setConfirmDelete(null);
                          }}
                          className="rounded-full bg-clay-600 px-4 py-1.5 text-xs font-semibold text-white hover:bg-clay-700"
                        >
                          Ya, hapus
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmDelete(null)}
                          className="rounded-full border border-line bg-white px-4 py-1.5 text-xs font-semibold text-ink-2"
                        >
                          Batal
                        </button>
                      </div>
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
        )}
      </section>

      <p className="mt-8 text-xs leading-relaxed text-ink-3">
        Catatan demo: proyek tersimpan di localStorage peramban ini. Membersihkan data situs akan
        menghapus proyekmu. Versi online nanti akan menyimpan proyek ke akunmu.
      </p>
    </div>
  );
}
