/**
 * Data referensi contoh untuk demo Risetra.
 *
 * PENTING: seluruh metadata di bawah diambil dari catatan Crossref
 * (api.crossref.org) lalu ditulis ulang dengan rapi. Tidak ada DOI yang
 * dikarang. Pada produk nyata, data ini seharusnya diambil langsung dari
 * sumber terpercaya (Crossref, OpenAlex, dsb.) saat pengguna mencari.
 *
 * `excerpt` adalah ringkasan/kutipan pendukung untuk demo antarmuka,
 * BUKAN abstrak resmi dari penulis. `note` menjelaskan batasan bukti.
 */

export type Author = {
  family: string;
  given: string;
};

export type Reference = {
  id: string;
  doi: string;
  title: string;
  authors: Author[];
  journal: string;
  year: number;
  volume?: string;
  issue?: string;
  pages?: string;
  publisher?: string;
  /** Status pengecekan metadata terhadap catatan DOI. */
  status: "verified" | "needs-review";
  /** Ringkasan pendukung untuk demo — bukan abstrak resmi. */
  excerpt: string;
  /** Batasan bukti / hal yang perlu dicek penulis. */
  note: string;
  /** Topik agar pencarian demo terasa masuk akal. */
  topics: string[];
  /** Apakah tautan DOI sudah dicek bisa dibuka (demo lokal). */
  linkChecked: string;
};

export const REFERENCES: Reference[] = [
  {
    id: "davis-1989-tam",
    doi: "10.2307/249008",
    title:
      "Perceived Usefulness, Perceived Ease of Use, and User Acceptance of Information Technology",
    authors: [{ family: "Davis", given: "Fred D." }],
    journal: "MIS Quarterly",
    year: 1989,
    volume: "13",
    issue: "3",
    pages: "319-340",
    publisher: "MIS Quarterly",
    status: "verified",
    excerpt:
      "Artikel ini memperkenalkan Technology Acceptance Model (TAM): dua keyakinan utama, yaitu persepsi kemanfaatan dan persepsi kemudahan penggunaan, dipakai untuk menjelaskan penerimaan teknologi oleh pengguna.",
    note: "Bukti pendukung demo. Teks lengkap artikel berbayar; cek ulang kutipan langsung di versi resmi sebelum dikutip.",
    topics: ["teknologi", "adopsi", "tam", "e-learning", "aplikasi", "literasi digital", "umkm", "e-commerce", "kinerja"],
    linkChecked: "demo",
  },
  {
    id: "venkatesh-2003-utaut",
    doi: "10.2307/30036540",
    title: "User Acceptance of Information Technology: Toward a Unified View",
    authors: [
      { family: "Venkatesh", given: "Viswanath" },
      { family: "Morris", given: "Michael G." },
      { family: "Davis", given: "Gordon B." },
      { family: "Davis", given: "Fred D." },
    ],
    journal: "MIS Quarterly",
    year: 2003,
    volume: "27",
    issue: "3",
    pages: "425-478",
    publisher: "MIS Quarterly",
    status: "verified",
    excerpt:
      "Artikel ini menyatukan delapan model penerimaan teknologi menjadi UTAUT, dengan empat penentu utama: ekspektasi kinerja, ekspektasi usaha, pengaruh sosial, dan kondisi pendukung.",
    note: "Bukti pendukung demo. Artikel klasik dan padat; pilih bagian yang benar-benar relevan dengan variabelmu.",
    topics: ["teknologi", "adopsi", "utaut", "e-government", "e-learning", "aplikasi", "kinerja", "umkm"],
    linkChecked: "demo",
  },
  {
    id: "bandura-1977-self-efficacy",
    doi: "10.1037/0033-295X.84.2.191",
    title: "Self-efficacy: Toward a unifying theory of behavioral change",
    authors: [{ family: "Bandura", given: "Albert" }],
    journal: "Psychological Review",
    year: 1977,
    volume: "84",
    issue: "2",
    pages: "191-215",
    publisher: "American Psychological Association",
    status: "verified",
    excerpt:
      "Bandura mengusulkan teori efikasi diri: keyakinan seseorang bahwa ia mampu menjalankan perilaku tertentu ikut menentukan apakah ia bertahan menghadapi hambatan.",
    note: "Bukti pendukung demo untuk konsep efikasi diri. Artikel ini tidak membahas mahasiswa atau skripsi secara khusus.",
    topics: ["efikasi diri", "self efficacy", "akademik", "stres", "motivasi", "berwirausaha", "kesiapan kerja"],
    linkChecked: "demo",
  },
  {
    id: "braun-2006-thematic",
    doi: "10.1191/1478088706qp063oa",
    title: "Using thematic analysis in psychology",
    authors: [
      { family: "Braun", given: "Virginia" },
      { family: "Clarke", given: "Victoria" },
    ],
    journal: "Qualitative Research in Psychology",
    year: 2006,
    volume: "3",
    issue: "2",
    pages: "77-101",
    publisher: "Taylor & Francis",
    status: "verified",
    excerpt:
      "Artikel ini memaparkan langkah-langkah analisis tematik untuk data kualitatif, mulai dari membiasakan diri dengan data, memberi kode, hingga menyusun tema.",
    note: "Bukti pendukung demo untuk metode kualitatif. Cocok untuk bab metodologi dan pembahasan.",
    topics: ["kualitatif", "wawancara", "analisis tematik", "metode", "pelayanan publik", "stunting"],
    linkChecked: "demo",
  },
  {
    id: "musafa-2025-literasi-kesiapan",
    doi: "10.31941/jebi.v28i2.6845",
    title:
      "Analisis Pengaruh Literasi Digital, Adaptabilitas, dan Self-Efficacy terhadap Kesiapan Kerja Generasi Z",
    authors: [
      { family: "Musafa", given: "" },
      { family: "M. Shofiyuddin", given: "" },
    ],
    journal: "Jurnal Ekonomi dan Bisnis",
    year: 2025,
    volume: "28",
    issue: "2",
    pages: "65-73",
    publisher: "Universitas Pekalongan",
    status: "needs-review",
    excerpt:
      "Studi ini meneliti keterkaitan literasi digital, adaptabilitas, dan efikasi diri dengan kesiapan kerja pada Generasi Z, yang relevan sebagai pembanding untuk responden mahasiswa.",
    note: "Nama penulis di catatan DOI hanya memuat nama keluarga, jadi ejaan lengkap perlu dicek di halaman jurnal. Catatan halaman juga pendek (65–73).",
    topics: ["literasi digital", "kesiapan kerja", "generasi z", "mahasiswa", "efikasi diri", "teknologi", "pekerjaan"],
    linkChecked: "demo",
  },
  {
    id: "aliyah-2025-literasi-berpikir",
    doi: "10.54065/jld.5.3.2025.794",
    title:
      "Peran Literasi Digital Dalam Meningkatkan Kemampuan Berfikir Kritis Generasi Z",
    authors: [
      { family: "Aliyah", given: "Dewi Zuhroh Hibbatul" },
      { family: "Rafi", given: "Ananda" },
      { family: "Razaq", given: "Abdul" },
    ],
    journal: "Jurnal Literasi Digital",
    year: 2025,
    volume: "5",
    issue: "3",
    pages: "311-320",
    publisher: "Pustaka Digital Indonesia",
    status: "verified",
    excerpt:
      "Artikel ini membahas bagaimana literasi digital dikaitkan dengan kemampuan berpikir kritis generasi muda, termasuk dalam menyaring informasi di media sosial.",
    note: "Bukti pendukung demo. Judul memakai ejaan asli 'Berfikir'; pertahankan apa adanya bila dikutip.",
    topics: ["literasi digital", "generasi z", "berpikir kritis", "media sosial", "mahasiswa", "teknologi"],
    linkChecked: "demo",
  },
  {
    id: "nugroho-2022-instagram",
    doi: "10.25157/literasi.v6i1.6775",
    title:
      "Perspektif Mahasiswa terhadap Literasi Digital di Aplikasi Instagram sebagai Media Pembelajaran Bahasa Indonesia",
    authors: [{ family: "Nugroho", given: "Muhammad Wahyu" }],
    journal: "Literasi: Jurnal Bahasa dan Sastra Indonesia serta Pembelajarannya",
    year: 2022,
    volume: "6",
    issue: "1",
    pages: "26",
    publisher: "Universitas Galuh Ciamis",
    status: "needs-review",
    excerpt:
      "Artikel ini melihat bagaimana mahasiswa memaknai literasi digital ketika Instagram dipakai sebagai media pembelajaran Bahasa Indonesia.",
    note: "Catatan DOI hanya mencatat halaman awal (26), bukan rentang halaman penuh. Cek halaman akhir di versi jurnal.",
    topics: ["literasi digital", "media sosial", "instagram", "mahasiswa", "pembelajaran", "media"],
    linkChecked: "demo",
  },
  {
    id: "mudita-2023-self-efficacy",
    doi: "10.23887/jurnal_tp.v13i1.2155",
    title:
      "Peran Self Efficacy dalam Memediasi Pengaruh Pembelajaran Daring terhadap Stres Akademik Mahasiswa",
    authors: [
      { family: "Mudita", given: "I. K." },
      { family: "Santyasa", given: "I. W." },
      { family: "Tegeh", given: "I. M." },
    ],
    journal: "Jurnal Teknologi Pembelajaran Indonesia",
    year: 2023,
    volume: "13",
    issue: "1",
    pages: "69-79",
    publisher: "Universitas Pendidikan Ganesha",
    status: "verified",
    excerpt:
      "Studi ini menempatkan efikasi diri sebagai variabel yang menghubungkan pembelajaran daring dengan stres akademik mahasiswa.",
    note: "Bukti pendukung demo. Nama penulis mengikuti format singkatan di catatan DOI.",
    topics: ["self efficacy", "efikasi diri", "stres", "akademik", "mahasiswa", "pembelajaran daring", "motivasi"],
    linkChecked: "demo",
  },
  {
    id: "mahesti-2026-motivasi",
    doi: "10.60036/jbm.1249",
    title:
      "Efikasi diri, motivasi berwirausaha, dan kesiapan berwirausaha mahasiswa: Analisis mediasi minat berwirausaha",
    authors: [
      { family: "Mahesti", given: "Radha Friti" },
      { family: "Pramadewi", given: "Arwinence" },
      { family: "Syamsuri", given: "Abd. Rasyid" },
    ],
    journal: "Jurnal Bisnis Mahasiswa",
    year: 2026,
    volume: "6",
    issue: "4",
    pages: "2096-2112",
    publisher: "Aksara Indo Rajawali",
    status: "verified",
    excerpt:
      "Artikel ini menguji minat berwirausaha sebagai variabel perantara antara efikasi diri dan motivasi berwirausaha dengan kesiapan berwirausaha mahasiswa.",
    note: "Bukti pendukung demo. Tahun terbit mengikuti catatan DOI (2026); pastikan versi akhirnya sudah terbit resmi.",
    topics: ["motivasi", "berwirausaha", "kewirausahaan", "mahasiswa", "efikasi diri", "kesiapan kerja"],
    linkChecked: "demo",
  },
  {
    id: "musyrifah-2024-ecommerce",
    doi: "10.35508/jicon.v12i2.17910",
    title:
      "Efektivitas Platform E-Commerce Berbasis Komunitas dalam Peningkatan Pemasaran Digital untuk UMKM di Sulawesi Barat",
    authors: [
      { family: "Musyrifah", given: "" },
      { family: "Saal", given: "Asmawati" },
    ],
    journal: "Jurnal Komputer dan Informatika",
    year: 2024,
    volume: "12",
    issue: "2",
    pages: "176-185",
    publisher: "Universitas Nusa Cendana",
    status: "verified",
    excerpt:
      "Studi ini menelaah efektivitas platform e-commerce berbasis komunitas sebagai sarana pemasaran digital UMKM di Sulawesi Barat, konteks yang dekat dengan Indonesia Timur.",
    note: "Bukti pendukung demo. Konteks Sulawesi Barat bisa jadi pembanding lokal untuk penelitian di Makassar.",
    topics: ["umkm", "e-commerce", "digitalisasi", "pemasaran digital", "sulawesi", "indonesia timur", "teknologi", "usaha mikro"],
    linkChecked: "demo",
  },
  {
    id: "kondoj-2023-ecommerce-sulut",
    doi: "10.33050/tmj.v8i2.2089",
    title:
      "Model E-Commerce untuk Meningkatkan Daya Saing UMKM dalam Ekosistem Kewirausahaan Digital di Sulawesi Utara",
    authors: [
      { family: "Kondoj", given: "Marike" },
      { family: "Langi", given: "Herry" },
      { family: "Putung", given: "Yoice" },
      { family: "Kumaat", given: "Arief" },
    ],
    journal: "Technomedia Journal",
    year: 2023,
    volume: "8",
    issue: "2",
    pages: "221-234",
    publisher: "iLearning Journal Center",
    status: "verified",
    excerpt:
      "Artikel ini mengusulkan model e-commerce untuk memperkuat daya saing UMKM dalam ekosistem kewirausahaan digital di Sulawesi Utara.",
    note: "Bukti pendukung demo. Cocok untuk kerangka konseptual model e-commerce UMKM.",
    topics: ["umkm", "e-commerce", "daya saing", "kewirausahaan", "digitalisasi", "sulawesi", "indonesia timur", "usaha mikro"],
    linkChecked: "demo",
  },
  {
    id: "sundari-2024-pemasaran-umkm",
    doi: "10.37826/prapanca.v4i1.690",
    title:
      "Strategi Pemasaran Usaha Mikro, Kecil, dan Menengah (UMKM) melalui Digitalisasi Marketing untuk Branding Desa",
    authors: [{ family: "Sundari", given: "Ariefah" }],
    journal: "Prapanca: Jurnal Abdimas",
    year: 2024,
    volume: "4",
    issue: "1",
    pages: "45-52",
    publisher: "Sekolah Tinggi Ilmu Komunikasi AWS",
    status: "verified",
    excerpt:
      "Artikel ini membahas strategi pemasaran UMKM melalui digitalisasi pemasaran, dengan konteks pengabdian masyarakat untuk branding desa.",
    note: "Bukti pendukung demo. Jenis artikelnya pengabdian masyarakat; jelaskan posisinya jika dipakai sebagai rujukan utama.",
    topics: ["umkm", "pemasaran digital", "digitalisasi", "branding", "usaha mikro", "media sosial", "pemasaran"],
    linkChecked: "demo",
  },
  {
    id: "fitrianti-2023-rumput-laut",
    doi: "10.31764/jmm.v7i4.15133",
    title:
      "Peningkatan Ekonomi Petani Rumput Laut Kabupaten Takalar melalui Program Diversifikasi Olahan Rumput Laut",
    authors: [
      { family: "Fitrianti", given: "A. Nur" },
      { family: "Aisyah", given: "Siti" },
      { family: "Warda", given: "Warda" },
      { family: "Asriadi", given: "Andi Amran" },
      { family: "Adiningrat", given: "Andi Arifwangsa" },
    ],
    journal: "JMM (Jurnal Masyarakat Mandiri)",
    year: 2023,
    volume: "7",
    issue: "4",
    pages: "3701",
    publisher: "Universitas Muhammadiyah Mataram",
    status: "needs-review",
    excerpt:
      "Artikel pengabdian ini mendokumentasikan program diversifikasi olahan rumput laut untuk petani di Kabupaten Takalar, Sulawesi Selatan.",
    note: "Catatan DOI hanya mencatat halaman awal (3701). Konteks Takalar dekat dengan Makassar; cek rentang halaman di versi jurnal.",
    topics: ["rumput laut", "petani", "takalar", "sulawesi selatan", "pemberdayaan", "ekonomi", "masyarakat pesisir", "nelayan", "indonesia timur", "pariwisata"],
    linkChecked: "demo",
  },
  {
    id: "rahmawati-2024-wisata-bahari",
    doi: "10.53691/jpi.v20i1.435",
    title:
      "Wisata Bahari Pantai Sadranan Gunungkidul: Kajian Karakteristik dan Motivasi Wisatawan",
    authors: [
      { family: "Rahmawati", given: "Aneke" },
      { family: "Hanif", given: "Azmy" },
    ],
    journal: "Jurnal Pariwisata Indonesia",
    year: 2024,
    volume: "20",
    issue: "1",
    pages: "60-68",
    publisher: "Sekolah Tinggi Pariwisata Sahid Surakarta",
    status: "verified",
    excerpt:
      "Artikel ini mengkaji karakteristik dan motivasi wisatawan di wisata bahari Pantai Sadranan, Gunungkidul, sebagai acuan untuk wisata pesisir.",
    note: "Bukti pendukung demo. Lokasi penelitian di Gunungkidul, Jawa Tengah; bukan studi di Indonesia Timur.",
    topics: ["pariwisata", "wisata bahari", "motivasi", "wisatawan", "pantai", "pemberdayaan", "masyarakat pesisir"],
    linkChecked: "demo",
  },
  {
    id: "miliah-2021-pelayanan-publik",
    doi: "10.15575/jbpd.v3i2.13560",
    title: "Reformasi Kualitas Pelayanan Publik di Indonesia",
    authors: [
      { family: "Miliah", given: "Risa" },
      { family: "Kusuma", given: "Yulia" },
    ],
    journal: "Ministrate: Jurnal Birokrasi dan Pemerintahan Daerah",
    year: 2021,
    volume: "3",
    issue: "2",
    pages: "179-186",
    publisher: "UIN Sunan Gunung Djati Bandung",
    status: "verified",
    excerpt:
      "Artikel ini membahas upaya reformasi kualitas pelayanan publik di Indonesia dari sudut birokrasi dan pemerintahan daerah.",
    note: "Bukti pendukung demo untuk kerangka pelayanan publik. Catatan halaman pendek (8 halaman).",
    topics: ["pelayanan publik", "birokrasi", "pemerintahan daerah", "kualitas", "kebijakan", "stunting", "public service"],
    linkChecked: "demo",
  },
  {
    id: "yunus-2011-im-permits",
    doi: "10.26618/ojip.v1i2.28",
    title:
      "Kualitas Pelayanan Publik Pemerintah Daerah (Kasus Pelayanan IMB pada KPTSA Kabupaten Bone)",
    authors: [{ family: "Yunus", given: "Rabina" }],
    journal: "Otoritas: Jurnal Ilmu Pemerintahan",
    year: 2011,
    volume: "1",
    issue: "2",
    publisher: "Universitas Muhammadiyah Makassar",
    status: "needs-review",
    excerpt:
      "Studi kasus ini membahas kualitas pelayanan pemerintah daerah melalui layanan Izin Mendirikan Bangunan di Kabupaten Bone, Sulawesi Selatan.",
    note: "Catatan DOI tidak memuat nomor halaman. Publikasi 2011; gunakan sebagai pembanding lokal, bukan acuan terbaru.",
    topics: ["pelayanan publik", "pemerintahan daerah", "bone", "sulawesi selatan", "kualitas", "birokrasi", "indonesia timur"],
    linkChecked: "demo",
  },
  {
    id: "shauma-2022-stunting",
    doi: "10.31258/jkp.v13i2.8092",
    title:
      "Implementasi Kebijakan Percepatan Pencegahan Stunting Terintegrasi",
    authors: [
      { family: "Shauma", given: "Nabila Udzrotu" },
      { family: "Purbaningrum", given: "Dini Gandini" },
    ],
    journal: "Jurnal Kebijakan Publik",
    year: 2022,
    volume: "13",
    issue: "2",
    pages: "200-207",
    publisher: "Universitas Riau",
    status: "verified",
    excerpt:
      "Artikel ini menganalisis implementasi kebijakan percepatan pencegahan stunting secara terintegrasi, dengan fokus pada kebijakan publik.",
    note: "Bukti pendukung demo. Cocok untuk referensi implementasi kebijakan, bukan data stunting terbaru.",
    topics: ["stunting", "kebijakan", "implementasi", "kebijakan publik", "pelayanan publik", "kesehatan"],
    linkChecked: "demo",
  },
  {
    id: "rohida-2025-kesiapan-kerja",
    doi: "10.58812/jmws.v4i06.2340",
    title:
      "Strategi Pengembangan Sumber Daya Manusia di Perguruan Tinggi untuk Meningkatkan Kesiapan Kerja Lulusan",
    authors: [
      { family: "Rohida", given: "Leni" },
      { family: "Maharani", given: "Liza Cristianli" },
    ],
    journal: "Jurnal Multidisiplin West Science",
    year: 2025,
    volume: "4",
    issue: "06",
    pages: "782-788",
    publisher: "PT Sanskara Karya Internasional",
    status: "verified",
    excerpt:
      "Artikel ini menguraikan strategi pengembangan sumber daya manusia di perguruan tinggi yang dikaitkan dengan kesiapan kerja lulusan.",
    note: "Bukti pendukung demo. Nomor terbitan ditulis '06' sesuai catatan DOI.",
    topics: ["kesiapan kerja", "lulusan", "perguruan tinggi", "sdm", "mahasiswa", "pekerjaan", "literasi digital"],
    linkChecked: "demo",
  },
];

export const REFERENCE_BY_ID: Record<string, Reference> = Object.fromEntries(
  REFERENCES.map((ref) => [ref.id, ref]),
);

/** Hitung statistik jujur dari data contoh (bukan angka karangan). */
export function referenceStats() {
  const total = REFERENCES.length;
  const verified = REFERENCES.filter((r) => r.status === "verified").length;
  const review = total - verified;
  const years = REFERENCES.map((r) => r.year);
  return {
    total,
    verified,
    review,
    oldest: Math.min(...years),
    newest: Math.max(...years),
  };
}
