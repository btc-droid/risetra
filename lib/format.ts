/** Utilitas kecil untuk format tanggal dan angka berbahasa Indonesia. */

/**
 * Format tanggal relatif tanpa bergantung pada waktu server.
 * `now` diisi oleh pemanggil (client) agar tidak ada hidrasi berbeda.
 */
export function relativeTime(iso: string, nowMs: number, fallbackLabel?: string): string {
  if (fallbackLabel) return fallbackLabel;
  const t = Date.parse(iso);
  if (Number.isNaN(t)) return fallbackLabel ?? "Baru saja";
  return relativeFromMs(t, nowMs);
}

export function relativeFromMs(thenMs: number, nowMs: number): string {
  const diff = Math.max(0, nowMs - thenMs);
  const menit = Math.floor(diff / 60000);
  if (menit < 1) return "Baru saja";
  if (menit < 60) return `${menit} menit lalu`;
  const jam = Math.floor(menit / 60);
  if (jam < 24) return `${jam} jam lalu`;
  const hari = Math.floor(jam / 24);
  if (hari < 30) return `${hari} hari lalu`;
  const bulan = Math.floor(hari / 30);
  if (bulan < 12) return `${bulan} bulan lalu`;
  return `${Math.floor(bulan / 12)} tahun lalu`;
}

export function formatTanggal(iso: string): string {
  const t = Date.parse(iso);
  if (Number.isNaN(t)) return "";
  return new Intl.DateTimeFormat("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(t));
}

/** Hitung jumlah kata sederhana (untuk statistik proyek). */
export function countWords(text: string): number {
  const trimmed = text.trim();
  if (!trimmed) return 0;
  return trimmed.split(/\s+/).length;
}
