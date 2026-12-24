export type TitleIdea = {
  title: string;
  method: string;
  reason: string;
};

const POLA = [
  {
    key: "pengaruh",
    template: (t: string) => `Pengaruh ${t} terhadap [variabel terikat] pada [subjek] di [lokasi]`,
    method: "Kuantitatif · survei & regresi",
    reason: "Cocok bila kamu ingin menguji hubungan sebab-akibat dengan data angka.",
  },
  {
    key: "analisis",
    template: (t: string) => `Analisis ${t} dalam [konteks] di [lokasi]: Studi pada [subjek]`,
    method: "Deskriptif kuantitatif atau kualitatif",
    reason: "Cocok bila fokusmu menggambarkan kondisi dan mencari pola.",
  },
  {
    key: "makna",
    template: (t: string) => `Makna ${t} bagi [subjek]: Studi kualitatif di [lokasi]`,
    method: "Kualitatif · wawancara mendalam",
    reason: "Cocok bila kamu lebih tertarik pada pengalaman dan pandangan orang.",
  },
  {
    key: "strategi",
    template: (t: string) => `Strategi ${t} dalam Meningkatkan [hasil] di [lokasi]`,
    method: "Kualitatif · studi kasus",
    reason: "Cocok bila kamu punya akses ke lembaga/organisasi untuk diteliti.",
  },
  {
    key: "evaluasi",
    template: (t: string) => `Evaluasi ${t} terhadap [dampak] di [lokasi]`,
    method: "Campuran (kualitatif + deskriptif kuantitatif)",
    reason: "Cocok bila kamu ingin menilai program/kebijakan yang sudah berjalan.",
  },
];

/** Pemecah topik sederhana: ambil kata setelah "tentang"/"tentang " atau pakai topik utuh. */
function extractTopic(raw: string): string {
  let t = raw.replace(/\s+/g, " ").trim();
  t = t.replace(/^(tentang|mengenai|soal|topik)\s+/i, "");
  t = t.replace(/[.?]+$/g, "");
  if (!t) return "";
  // Huruf awal kecil agar masuk ke templat.
  return t.charAt(0).toLowerCase() + t.slice(1);
}

/**
 * Brainstorming judul demo lokal (aturan, tanpa AI).
 * Menghasilkan variasi terbatas dan jujur — selalu ditandai sebagai bahan diskusi.
 */
export function brainstormTitles(raw: string): { topic: string; ideas: TitleIdea[] } {
  const topic = extractTopic(raw);
  if (!topic) return { topic: "", ideas: [] };
  const ideas: TitleIdea[] = POLA.map((p) => ({
    title: p.template(topic).replace(/^([a-z])/, (m) => m.toUpperCase()),
    method: p.method,
    reason: p.reason,
  }));
  return { topic, ideas };
}

/** Pisahkan daftar judul menjadi kata kunci sederhana. */
export function splitTopicKeywords(raw: string): string[] {
  const stop = new Set([
    "di", "ke", "dari", "dan", "yang", "untuk", "pada", "dalam", "tentang", "mengenai",
    "terhadap", "dengan", "atau", "bagi", "oleh", "sebagai", "mahasiswa", "kota", "kabupaten",
  ]);
  return raw
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s]/gu, " ")
    .split(/\s+/)
    .filter((w) => w.length > 3 && !stop.has(w));
}
