export type Period = "1-bulan" | "3-bulan" | "6-bulan" | "12-bulan";

export const PERIODS: { id: Period; label: string; short: string }[] = [
  { id: "1-bulan", label: "1 bulan", short: "Bulanan" },
  { id: "3-bulan", label: "3 bulan", short: "3 Bulan" },
  { id: "6-bulan", label: "6 bulan", short: "Semester" },
  { id: "12-bulan", label: "12 bulan", short: "Tahunan" },
];

export type PlanTier = {
  id: "mahasiswa" | "profesor";
  name: string;
  for: string;
  blurb: string;
  popularPeriod: Period;
  prices: Record<Period, number>;
  credits: Record<Period, number>;
  bonus: Record<Period, number>;
  /** Estimasi perkiraan dari pemakaian kredit rata-rata (dijelaskan jujur di UI). */
  estimate: string;
  features: string[];
};

/**
 * Harga simulasi demo. Semua angka di sini adalah contoh rancangan produk
 * dan biaya kredit yang sudah ditetapkan di muka — bukan harga yang sudah
 * ditagihkan. Ganti saat pembayaran nyata sudah dihubungkan.
 */
export const PLANS: PlanTier[] = [
  {
    id: "mahasiswa",
    name: "Paket Mahasiswa",
    for: "Mahasiswa S1 yang sedang menyusun proposal dan skripsi",
    blurb: "Cukup untuk satu skripsi penuh, dari judul sampai daftar pustaka.",
    popularPeriod: "3-bulan",
    prices: {
      "1-bulan": 49000,
      "3-bulan": 129000,
      "6-bulan": 239000,
      "12-bulan": 439000,
    },
    credits: {
      "1-bulan": 100,
      "3-bulan": 330,
      "6-bulan": 700,
      "12-bulan": 1500,
    },
    bonus: {
      "1-bulan": 10,
      "3-bulan": 50,
      "6-bulan": 120,
      "12-bulan": 300,
    },
    estimate:
      "Perkiraan kasar: 1 kredit = 1 aksi AI (tulis sub-bab, parafrase, cek sitasi, susun slide). Di demo, biayanya tetap: judul 2, draf sub-bab 2, parafrase 1, pasang sitasi 1, revisi 2, kerangka PPT 4. Angka di produk penuh bisa menyesuaikan panjang teks.",
    features: [
      "Brainstorming judul",
      "Studio proposal bab 1-5",
      "Parafrase",
      "Referensi jurnal dan verifikasi sitasi",
      "Lab revisi",
      "Kerangka PPT sidang",
      "Ekspor Word (.docx)",
      "Unduh ulang kapan pun selama masa aktif",
    ],
  },
  {
    id: "profesor",
    name: "Paket Profesor",
    for: "Dosen pembimbing, peneliti, dan pengelola jurnal",
    blurb: "Untuk membimbing banyak mahasiswa dan menyusun artikel sendiri.",
    popularPeriod: "12-bulan",
    prices: {
      "1-bulan": 99000,
      "3-bulan": 279000,
      "6-bulan": 529000,
      "12-bulan": 999000,
    },
    credits: {
      "1-bulan": 300,
      "3-bulan": 1000,
      "6-bulan": 2200,
      "12-bulan": 4800,
    },
    bonus: {
      "1-bulan": 20,
      "3-bulan": 100,
      "6-bulan": 250,
      "12-bulan": 600,
    },
    estimate:
      "Perkiraan kasar: kredit dipakai bersama untuk semua proyek yang kamu kelola. Satu artikel Sinta rata-rata 25-40 kredit untuk draf lengkap, tergantung panjang dan kedalaman analisis.",
    features: [
      "Semua fitur Paket Mahasiswa",
      "Proyek tesis dan disertasi",
      "Artikel Sinta dan Scopus",
      "Kelola proyek bimbingan (maks. 10 proyek aktif)",
      "Format sitasi APA 7, IEEE, dan Chicago",
      "Prioritas antrean saat jam sibuk",
    ],
  },
];

export const CREDIT_COST: { action: string; cost: string; note: string }[] = [
  { action: "Brainstorming judul", cost: "2 kredit", note: "demo: 3-5 calon judul per permintaan" },
  { action: "Menulis draf sub-bab", cost: "2 kredit", note: "demo: satu kali per sub-bab; produk penuh 2-4 sesuai panjang" },
  { action: "Parafrase", cost: "1 kredit", note: "per paragraf (maks. 150 kata)" },
  { action: "Memasang sitasi dari daftar", cost: "1 kredit", note: "per sitasi; referensi manual gratis" },
  { action: "Lab revisi", cost: "2 kredit", note: "per catatan pembimbing yang dipecah" },
  { action: "Kerangka PPT sidang", cost: "4 kredit", note: "per kerangka 8 slide (ekspor .txt)" },
  { action: "Ekspor Word dan .txt", cost: "Gratis", note: "tanpa memotong kredit" },
];

export function formatIDR(n: number): string {
  return "Rp " + n.toLocaleString("id-ID");
}

export function monthlyEquivalent(price: number, period: Period): number {
  const months: Record<Period, number> = {
    "1-bulan": 1,
    "3-bulan": 3,
    "6-bulan": 6,
    "12-bulan": 12,
  };
  return Math.round(price / months[period]);
}
