import { FEATURES } from "@/data/features";

/**
 * Halaman /fitur menampilkan tiap fitur sebagai kartu dengan contoh keluaran.
 * Contoh disusun dari data/features.ts — bukan hasil AI sungguhan.
 */
export function FeatDemoCards() {
  return (
    <div className="space-y-6">
      {FEATURES.map((f, i) => (
        <article
          key={f.id}
          id={f.id}
          className="grid gap-5 rounded-[1.5rem] border border-line bg-white p-5 shadow-card sm:p-7 lg:grid-cols-[1fr_1.05fr] lg:items-center"
        >
          <div className={i % 2 === 1 ? "lg:order-2" : ""}>
            <span className="text-xs font-semibold uppercase tracking-widest text-clay-600">
              Fitur {String(i + 1).padStart(2, "0")}
            </span>
            <h2 className="mt-1.5 font-display text-2xl font-semibold text-ink">{f.name}</h2>
            <p className="mt-2 text-[0.95rem] leading-relaxed text-ink-2">{f.description}</p>
            <ul className="mt-3 space-y-1.5 text-[0.88rem] text-ink-2">
              {f.points.map((p) => (
                <li key={p} className="flex gap-2">
                  <span className="mt-[0.42rem] h-1.5 w-1.5 shrink-0 rounded-full bg-moss-500" />
                  {p}
                </li>
              ))}
            </ul>
          </div>

          <div className={i % 2 === 1 ? "lg:order-1" : ""}>
            <div className="rounded-2xl border border-line bg-paper-2/50 p-4">
              <div className="flex items-center justify-between gap-2">
                <span className="rounded-full bg-white px-2.5 py-1 text-[0.7rem] font-semibold text-ink-2">
                  {f.demo.label}
                </span>
                <span className="text-[0.68rem] text-ink-3">contoh demo</span>
              </div>
              <div className="mt-3 space-y-2">
                {f.demo.lines.map((line, j) => (
                  <p
                    key={j}
                    className="rounded-xl border border-line bg-white px-3.5 py-2.5 text-[0.86rem] leading-relaxed text-ink-2"
                  >
                    {line}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
