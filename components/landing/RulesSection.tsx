import Link from "next/link";

const POINTS = [
  {
    icon: "search",
    title: "DOI hanya dari catatan yang nyata",
    body: "Setiap referensi diambil dari metadata Crossref, lalu dicek ulang. Kalau tidak bisa dipastikan, ditandai \"perlu ditinjau\" — bukan dikarang.",
  },
  {
    icon: "hand",
    title: "Bukan jasa joki skripsi",
    body: "Risetra tidak menulis skripsi untuk dijual atau diwakilkan. Kamu tetap membaca, meninjau, menyunting, dan mempertanggungjawabkan isinya.",
  },
  {
    icon: "eye",
    title: "Sitasi bisa dicek sendiri",
    body: "Klik sitasi di teks untuk melihat bukti: judul, penulis, DOI, status, dan catatan batasan. Kamu yang memutuskan layak atau tidaknya.",
  },
  {
    icon: "heart",
    title: "Bahasa yang hangat",
    body: "Kami menulis dengan bahasa manusia, bukan perintah. Risetra menyapa seperti kakak tingkat yang pernah stuck di Bab I.",
  },
];

function Icon({ name }: { name: string }) {
  if (name === "search")
    return (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <circle cx="11" cy="11" r="6.5" stroke="currentColor" strokeWidth="1.8" />
        <path d="M16 16l4.5 4.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    );
  if (name === "hand")
    return (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M8 12V6.5a1.5 1.5 0 013 0V11m0-5.5V5a1.5 1.5 0 013 0v6m0-4.5a1.5 1.5 0 013 0V15a6 6 0 01-6 6h-1a6 6 0 01-6-6v-3.5a1.5 1.5 0 013 0V12" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  if (name === "eye")
    return (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
        <circle cx="12" cy="12" r="2.6" stroke="currentColor" strokeWidth="1.7" />
      </svg>
    );
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M12 20s-7-4.4-7-9.5A4 4 0 0112 8a4 4 0 017 2.5C19 15.6 12 20 12 20z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
    </svg>
  );
}

export function RulesSection() {
  return (
    <section id="aturan" className="scroll-mt-24 border-y border-line bg-paper-2/60 py-16 sm:py-20">
      <div className="wrap">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-clay-600">
              Aturan main
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold leading-tight text-ink sm:text-4xl">
              Jujur dulu, baru cepat.
            </h2>
            <p className="mt-3 text-[0.98rem] leading-relaxed text-ink-2">
              Kami tidak mau jadi alasan skripsi yang rapuh. Empat hal ini yang kami pegang, dan
              kami tulis terbuka supaya kamu bisa menagih kami kalau melenceng.
            </p>
          </div>
          <Link
            href="/aturan"
            className="shrink-0 self-start rounded-full border border-ink/15 bg-white px-4 py-2 text-sm font-semibold text-ink hover:border-ink/30 sm:self-auto"
          >
            Baca lengkap
          </Link>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {POINTS.map((p) => (
            <div key={p.title} className="rounded-2xl border border-line bg-white p-5 shadow-card">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-moss-100 text-moss-700">
                <Icon name={p.icon} />
              </span>
              <h3 className="mt-3 font-display text-[1.12rem] font-semibold text-ink">{p.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-ink-2">{p.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
