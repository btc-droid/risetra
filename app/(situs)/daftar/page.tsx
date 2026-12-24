"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { PROJECT_TYPE_META, type ProjectType } from "@/data/types";
import { useCredits } from "@/lib/use-credits";
import { useProjects } from "@/lib/use-projects";
import { useStoredJson, writeStoredJson } from "@/lib/use-storage";

type Profile = { name?: string; email?: string; campus?: string };

const NO_PROFILE: Profile = {};

/** Navigasi lunak ke ruang kerja; store lokal sudah diperbarui sebelumnya. */
function navigateWithToast(router: ReturnType<typeof useRouter>, href: string) {
  router.push(href);
}

export default function DaftarPage() {
  const router = useRouter();
  const { createProject } = useProjects();
  const { credits } = useCredits();

  // Isian tersimpan dipulihkan saat komponen dipasang di klien (tanpa efek).
  const saved = useStoredJson<Profile>("local", "risetra.profile.v1", NO_PROFILE, NO_PROFILE);
  const [name, setName] = useState<string | null>(null);
  const [email, setEmail] = useState<string | null>(null);
  const [campus, setCampus] = useState<string | null>(null);
  const [topic, setTopic] = useState("");
  const [type, setType] = useState<ProjectType>("skripsi");
  const [agree, setAgree] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const nameValue = name ?? saved.name ?? "";
  const emailValue = email ?? saved.email ?? "";
  const campusValue = campus ?? saved.campus ?? "";

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (nameValue.trim().length < 2) {
      setError("Tulis nama panggilanmu dulu, ya.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailValue.trim())) {
      setError("Alamat email belum valid. Contoh: nama@kampus.ac.id");
      return;
    }
    if (!agree) {
      setError("Centang persetujuan aturan sitasi jujur dulu agar kita satu pemahaman.");
      return;
    }
    setError(null);
    const profile: Profile = {
      name: nameValue.trim(),
      email: emailValue.trim(),
      campus: campusValue.trim(),
    };
    writeStoredJson<Profile>("local", "risetra.profile.v1", profile);

    if (topic.trim().length >= 6) {
      const p = createProject({
        title: topic.trim(),
        type,
        campus: campusValue.trim() || undefined,
      });
      navigateWithToast(router, `/ruang-kerja/${encodeURIComponent(p.id)}`);
      return;
    }
    navigateWithToast(router, "/ruang-kerja");
  }
  return (
    <div className="wrap grid gap-10 py-10 lg:grid-cols-[1.05fr_0.95fr] lg:py-16">
      <div>
        <p className="text-xs font-semibold uppercase tracking-widest text-clay-600">
          Mulai gratis
        </p>
        <h1 className="mt-2 font-display text-3xl font-semibold leading-tight text-ink sm:text-[2.6rem]">
          Bikin akun demo, lalu langsung buka ruang kerja.
        </h1>
        <p className="mt-4 max-w-lg text-[0.98rem] leading-relaxed text-ink-2">
          Versi ini masih demo lokal: tidak ada server yang menyimpan datamu, jadi email tidak
          dikirim ke mana pun. Isian ini hanya untuk menyapa kamu di ruang kerja dan menyimpan
          profil singkat di peramban ini.
        </p>

        <div className="mt-6 space-y-3">
          {[
            {
              t: `Kamu dapat ${credits?.remaining ?? 20} kredit gratis untuk mencoba`,
              d: "Cukup untuk beberapa kali brainstorming judul, draf contoh, dan parafrase.",
            },
            {
              t: "Proyek tersimpan di peramban ini",
              d: "Tidak perlu daftar ulang tiap buka. Membersihkan data situs akan menghapus proyek.",
            },
            {
              t: "Bukan joki, bukan mesin penghasil skripsi",
              d: "Risetra bantu kerangka dan referensi. Kamu tetap menulis, meninjau, dan bertanggung jawab.",
            },
          ].map((b) => (
            <div key={b.t} className="flex gap-3 rounded-2xl border border-line bg-white p-4">
              <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-moss-100 text-moss-700">
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                  <path d="M2.5 6.2l2.3 2.3 4.7-5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
              <div>
                <p className="text-sm font-semibold text-ink">{b.t}</p>
                <p className="mt-0.5 text-[0.85rem] leading-relaxed text-ink-2">{b.d}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <form
        onSubmit={submit}
        className="rounded-[1.75rem] border border-line bg-white p-6 shadow-card sm:p-7"
      >
        <h2 className="font-display text-2xl font-semibold text-ink">Akun demo</h2>
        <p className="mt-1 text-sm text-ink-2">Cukup tiga isian. Tidak ada kata sandi.</p>

        <div className="mt-5 space-y-4">
          <div>
            <label htmlFor="reg-name" className="text-sm font-medium text-ink">
              Nama panggilan
            </label>
            <input
              id="reg-name"
              value={nameValue}
              onChange={(e) => setName(e.target.value)}
              placeholder="Mis. Andi"
              autoComplete="given-name"
              className="mt-1.5 w-full rounded-xl border border-line bg-paper/50 px-3.5 py-2.5 text-sm outline-none placeholder:text-ink-3 focus:border-clay-400 focus:bg-white focus:ring-2 focus:ring-clay-100"
            />
          </div>
          <div>
            <label htmlFor="reg-email" className="text-sm font-medium text-ink">
              Email
            </label>
            <input
              id="reg-email"
              type="email"
              value={emailValue}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="nama@kampus.ac.id"
              autoComplete="email"
              className="mt-1.5 w-full rounded-xl border border-line bg-paper/50 px-3.5 py-2.5 text-sm outline-none placeholder:text-ink-3 focus:border-clay-400 focus:bg-white focus:ring-2 focus:ring-clay-100"
            />
            <p className="mt-1 text-xs text-ink-3">Tidak dikirim ke mana pun di demo ini.</p>
          </div>
          <div>
            <label htmlFor="reg-campus" className="text-sm font-medium text-ink">
              Kampus <span className="font-normal text-ink-3">(opsional)</span>
            </label>
            <input
              id="reg-campus"
              value={campusValue}
              onChange={(e) => setCampus(e.target.value)}
              placeholder="Mis. Universitas Hasanuddin"
              className="mt-1.5 w-full rounded-xl border border-line bg-paper/50 px-3.5 py-2.5 text-sm outline-none placeholder:text-ink-3 focus:border-clay-400 focus:bg-white focus:ring-2 focus:ring-clay-100"
            />
          </div>

          <div className="rounded-2xl border border-line bg-paper/50 p-4">
            <label htmlFor="reg-topic" className="text-sm font-medium text-ink">
              Topik atau judul awal <span className="font-normal text-ink-3">(opsional)</span>
            </label>
            <input
              id="reg-topic"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              placeholder="Belum pasti? Tulis topik kasarnya saja"
              className="mt-1.5 w-full rounded-xl border border-line bg-white px-3.5 py-2.5 text-sm outline-none placeholder:text-ink-3 focus:border-clay-400 focus:ring-2 focus:ring-clay-100"
            />
            <p className="mt-2 text-xs text-ink-3">Jenis karya:</p>
            <div className="mt-1.5 flex flex-wrap gap-1.5">
              {(Object.keys(PROJECT_TYPE_META) as ProjectType[]).map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setType(t)}
                  aria-pressed={type === t}
                  className={`rounded-full border px-3 py-1.5 text-xs font-semibold transition ${
                    type === t
                      ? "border-clay-500 bg-clay-500 text-white"
                      : "border-line bg-white text-ink-2 hover:border-ink/25"
                  }`}
                >
                  {PROJECT_TYPE_META[t].label}
                </button>
              ))}
            </div>
          </div>

          <label className="flex items-start gap-2.5 text-sm text-ink-2">
            <input
              type="checkbox"
              checked={agree}
              onChange={(e) => setAgree(e.target.checked)}
              className="mt-1 accent-clay-500"
            />
            <span>
              Saya paham Risetra adalah alat bantu: saya tetap membaca, memeriksa, dan menulis
              sendiri isi skripsi, serta tidak mengarang sitasi.{" "}
              <Link href="/aturan" className="font-semibold text-clay-600 underline underline-offset-2">
                Baca aturan main
              </Link>
            </span>
          </label>

          {error && (
            <p role="alert" className="rounded-xl border border-clay-200 bg-clay-50 px-3.5 py-2.5 text-sm font-medium text-clay-700">
              {error}
            </p>
          )}

          <button
            type="submit"
            className="w-full rounded-full bg-clay-500 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-clay-600"
          >
            Mulai gratis &amp; buka ruang kerja
          </button>
          <p className="text-center text-xs text-ink-3">
            Sudah punya proyek sebelumnya?{" "}
            <Link href="/ruang-kerja" className="font-semibold text-clay-600 underline underline-offset-2">
              Langsung ke ruang kerja
            </Link>
          </p>
        </div>
      </form>
    </div>
  );
}
