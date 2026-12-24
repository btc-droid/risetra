import type { Chapter, Project } from "./types";

/**
 * Template bab per bab. Teks isi di sini adalah draf contoh yang ditulis
 * untuk demo — tetap harus ditinjau dan disunting pengguna sebelum dipakai.
 */

const COMMON_METHOD_BLOCKS = [
  {
    id: "m1",
    heading: "Jenis dan pendekatan penelitian",
    prompt: "Jelaskan jenis penelitian yang sesuai topik dan variabel",
  },
  {
    id: "m2",
    heading: "Lokasi, populasi, dan sampel",
    prompt: "Sesuaikan lokasi, populasi, dan teknik sampling",
  },
  {
    id: "m3",
    heading: "Teknik pengumpulan data",
    prompt: "Tuliskan instrumen dan prosedur pengambilan data",
  },
  {
    id: "m4",
    heading: "Teknik analisis data",
    prompt: "Tuliskan metode analisis yang cocok dengan data",
  },
] as const;

export function chapterSkeleton(ch: {
  id: string;
  number: string;
  title: string;
}): Chapter {
  switch (ch.id) {
    case "bab-1":
      return {
        id: ch.id,
        number: ch.number,
        title: ch.title,
        status: "empty",
        blocks: [
          {
            id: "b1-1",
            heading: "1.1 Latar belakang",
            prompt: "Tuliskan fenomena, kesenjangan hasil penelitian, dan alasan topik penting diteliti",
            origin: "ai",
            body: [],
          },
          {
            id: "b1-2",
            heading: "1.2 Rumusan masalah",
            prompt: "Susun 2-3 pertanyaan penelitian yang bisa dijawab dengan data",
            origin: "ai",
            body: [],
          },
          {
            id: "b1-3",
            heading: "1.3 Tujuan dan manfaat",
            prompt: "Turunkan tujuan dari rumusan masalah, lalu manfaat teoretis dan praktis",
            origin: "ai",
            body: [],
          },
          {
            id: "b1-4",
            heading: "1.4 Batasan dan ruang lingkup",
            prompt: "Batasi variabel, lokasi, dan periode agar penelitian tetap fokus",
            origin: "ai",
            body: [],
          },
        ],
      };
    case "bab-2":
      return {
        id: ch.id,
        number: ch.number,
        title: ch.title,
        status: "empty",
        blocks: [
          {
            id: "b2-1",
            heading: "2.1 Landasan teori",
            prompt: "Pilih teori yang relevan dengan variabel utama, lalu jelaskan definisinya",
            origin: "ai",
            body: [],
          },
          {
            id: "b2-2",
            heading: "2.2 Penelitian terdahulu",
            prompt: "Bandingkan hasil penelitian yang relevan, bukan sekadar mendaftar",
            origin: "ai",
            body: [],
          },
          {
            id: "b2-3",
            heading: "2.3 Kerangka pemikiran dan hipotesis",
            prompt: "Susun hubungan antar variabel mengikuti teori dan temuan terdahulu",
            origin: "ai",
            body: [],
          },
        ],
      };
    case "bab-3":
      return {
        id: ch.id,
        number: ch.number,
        title: ch.title,
        status: "empty",
        blocks: COMMON_METHOD_BLOCKS.map((b) => ({
          id: b.id,
          heading: b.heading,
          prompt: b.prompt,
          origin: "ai",
          body: [],
        })),
      };
    case "bab-4":
      return {
        id: ch.id,
        number: ch.number,
        title: ch.title,
        status: "empty",
        blocks: [
          {
            id: "b4-1",
            heading: "4.1 Gambaran umum lokasi",
            prompt: "Deskripsikan lokasi dan subjek penelitian secara ringkas",
            origin: "ai",
            body: [],
          },
          {
            id: "b4-2",
            heading: "4.2 Deskripsi data",
            prompt: "Tampilkan tabel/angka hasil, lalu minta kerangka tafsirnya",
            origin: "ai",
            body: [],
          },
          {
            id: "b4-3",
            heading: "4.3 Hasil analisis",
            prompt: "Minta pembahasan untuk setiap uji/temuan berdasarkan data yang kamu tempel",
            origin: "ai",
            body: [],
          },
        ],
      };
    case "bab-5":
      return {
        id: ch.id,
        number: ch.number,
        title: ch.title,
        status: "empty",
        blocks: [
          {
            id: "b5-1",
            heading: "5.1 Kesimpulan",
            prompt: "Jawab rumusan masalah secara langsung, jangan menambah data baru",
            origin: "ai",
            body: [],
          },
          {
            id: "b5-2",
            heading: "5.2 Keterbatasan",
            prompt: "Sebutkan keterbatasan jujur tentang sampel, waktu, dan alat ukur",
            origin: "ai",
            body: [],
          },
          {
            id: "b5-3",
            heading: "5.3 Saran",
            prompt: "Arahkan saran ke peneliti berikutnya dan pemangku kepentingan terkait",
            origin: "ai",
            body: [],
          },
        ],
      };
    default:
      return { id: ch.id, number: ch.number, title: ch.title, status: "empty", blocks: [] };
  }
}

/** Template artikel jurnal (IMRAD) untuk proyek Sinta/Scopus. */
export function imradSkeleton(ch: {
  id: string;
  number: string;
  title: string;
}): Chapter {
  switch (ch.id) {
    case "imrad-1":
      return {
        id: ch.id,
        number: ch.number,
        title: ch.title,
        status: "empty",
        blocks: [
          { id: "i1-1", heading: "Latar belakang", prompt: "Fenomena, celah penelitian, dan tujuan artikel", origin: "ai", body: [] },
          { id: "i1-2", heading: "Pertanyaan penelitian", prompt: "Satu-dua pertanyaan yang dijawab artikel ini", origin: "ai", body: [] },
        ],
      };
    case "imrad-2":
      return {
        id: ch.id,
        number: ch.number,
        title: ch.title,
        status: "empty",
        blocks: [
          { id: "i2-1", heading: "Desain penelitian", prompt: "Pendekatan, lokasi, dan periode penelitian", origin: "ai", body: [] },
          { id: "i2-2", heading: "Data dan sampel", prompt: "Sumber data, teknik sampling, dan jumlah responden", origin: "ai", body: [] },
          { id: "i2-3", heading: "Analisis data", prompt: "Teknik analisis dan alat bantu yang dipakai", origin: "ai", body: [] },
        ],
      };
    case "imrad-3":
      return {
        id: ch.id,
        number: ch.number,
        title: ch.title,
        status: "empty",
        blocks: [
          { id: "i3-1", heading: "Hasil", prompt: "Sajikan temuan utama berdasarkan data yang kamu punya", origin: "ai", body: [] },
          { id: "i3-2", heading: "Pembahasan", prompt: "Kaitkan temuan dengan penelitian terdahulu", origin: "ai", body: [] },
        ],
      };
    case "imrad-4":
      return {
        id: ch.id,
        number: ch.number,
        title: ch.title,
        status: "empty",
        blocks: [
          { id: "i4-1", heading: "Kesimpulan", prompt: "Jawab pertanyaan penelitian secara ringkas", origin: "ai", body: [] },
          { id: "i4-2", heading: "Keterbatasan dan saran", prompt: "Sebutkan keterbatasan dan arah penelitian lanjutan", origin: "ai", body: [] },
        ],
      };
    default:
      return { id: ch.id, number: ch.number, title: ch.title, status: "empty", blocks: [] };
  }
}

/** Proyek contoh pertama: skripsi yang sudah ada isinya. */
export const SAMPLE_PROJECT: Project = {
  id: "contoh-literasi-digital",
  title:
    "Pengaruh Literasi Digital terhadap Kesiapan Kerja Mahasiswa Akhir di Kota Makassar",
  type: "skripsi",
  campus: "Universitas contoh di Makassar",
  field: "Manajemen / Pendidikan",
  updatedAt: "Contoh proyek",
  progress: 90,
  createdAt: "2026-12-20T09:00:00.000Z",
  chapters: [
    {
      id: "bab-1",
      number: "BAB I",
      title: "Pendahuluan",
      status: "reviewed",
      blocks: [
        {
          id: "b1-1",
          heading: "1.1 Latar belakang",
          prompt: "Tuliskan fenomena dan celah penelitian",
          origin: "ai",
          body: [
            "Persiapan kerja mahasiswa tingkat akhir semakin sering dikaitkan dengan kemampuan memahami dan menggunakan teknologi. Mahasiswa yang akan lulus butuh lebih dari sekadar nilai akademik: mereka perlu terampil memilah informasi, berkomunikasi secara daring, dan beradaptasi dengan perubahan cara kerja.",
            "Sejumlah studi di Indonesia menemukan hubungan antara literasi digital dan kesiapan kerja Generasi Z (misalnya Musafa & Shofiyuddin, 2025), sementara efikasi diri juga sering dianggap sebagai determinan kesiapan kerja (Bandura, 1977). Namun, bukti untuk konteks mahasiswa tingkat akhir di Makassar masih terbatas.",
          ],
          citationIds: [
            { refId: "musafa-2025-literasi-kesiapan", label: "Musafa & Shofiyuddin, 2025" },
            { refId: "bandura-1977-self-efficacy", label: "Bandura, 1977" },
          ],
          caution:
            "Klaim umum di paragraf pertama belum punya rujukan. Tambahkan data resmi (mis. BPS atau kementerian) dari sumber aslinya, atau tegaskan bahwa itu klaim pembuka yang masih perlu didukung.",
        },
        {
          id: "b1-2",
          heading: "1.2 Rumusan masalah",
          prompt: "Susun 2-3 pertanyaan penelitian",
          origin: "user",
          body: [
            "1. Seberapa tinggi tingkat literasi digital mahasiswa tingkat akhir di Kota Makassar?",
            "2. Seberapa tinggi tingkat kesiapan kerja mahasiswa tingkat akhir di Kota Makassar?",
            "3. Apakah literasi digital berpengaruh signifikan terhadap kesiapan kerja mahasiswa tingkat akhir di Kota Makassar?",
          ],
        },
        {
          id: "b1-3",
          heading: "1.3 Tujuan dan manfaat",
          prompt: "Turunkan tujuan dari rumusan masalah",
          origin: "ai",
          body: [
            "Penelitian ini bertujuan mendeskripsikan tingkat literasi digital dan kesiapan kerja mahasiswa tingkat akhir di Kota Makassar, serta menguji pengaruh literasi digital terhadap kesiapan kerja.",
            "Secara teoretis, hasil penelitian dapat memperkaya kajian tentang determinan kesiapan kerja; secara praktis, hasilnya dapat menjadi masukan bagi program karier kampus.",
          ],
        },
        {
          id: "b1-4",
          heading: "1.4 Batasan dan ruang lingkup",
          prompt: "Batasi variabel, lokasi, dan periode",
          origin: "user",
          body: [
            "Penelitian ini dibatasi pada mahasiswa tingkat akhir (semester 7-8) yang terdaftar di perguruan tinggi di Kota Makassar pada tahun akademik 2025/2026.",
          ],
        },
      ],
    },
    {
      id: "bab-2",
      number: "BAB II",
      title: "Tinjauan Pustaka",
      status: "needs_review",
      blocks: [
        {
          id: "b2-1",
          heading: "2.1 Landasan teori",
          prompt: "Pilih teori yang relevan dengan variabel utama",
          origin: "ai",
          body: [
            "Efikasi diri didefinisikan sebagai keyakinan individu mengenai kemampuannya mengatur dan melaksanakan perilaku yang diperlukan untuk mencapai tujuan tertentu (Bandura, 1977).",
            "Penerimaan teknologi, termasuk perangkat digital untuk bekerja, dipengaruhi oleh persepsi kemanfaatan dan kemudahan penggunaan (Davis, 1989).",
          ],
          citationIds: [
            { refId: "bandura-1977-self-efficacy", label: "Bandura, 1977" },
            { refId: "davis-1989-tam", label: "Davis, 1989" },
          ],
        },
        {
          id: "b2-2",
          heading: "2.2 Penelitian terdahulu",
          prompt: "Bandingkan hasil penelitian yang relevan",
          origin: "ai",
          body: [
            "Musafa dan Shofiyuddin (2025) meneliti keterkaitan literasi digital, adaptabilitas, dan efikasi diri dengan kesiapan kerja Generasi Z. Studi lain menemukan bahwa efikasi diri memediasi hubungan pembelajaran daring dengan stres akademik mahasiswa (Mudita dkk., 2023).",
          ],
          citationIds: [
            { refId: "musafa-2025-literasi-kesiapan", label: "Musafa & Shofiyuddin, 2025" },
            { refId: "mudita-2023-self-efficacy", label: "Mudita dkk., 2023" },
          ],
          caution:
            "Masih kurang penelitian terdahulu. Minta Risetra menambah 3-5 studi relevan dan pastikan konteksnya sesuai.",
        },
        {
          id: "b2-3",
          heading: "2.3 Kerangka pemikiran dan hipotesis",
          prompt: "Susun hubungan antar variabel",
          origin: "user",
          body: [
            "Hipotesis: H1. Literasi digital berpengaruh positif dan signifikan terhadap kesiapan kerja mahasiswa tingkat akhir di Kota Makassar.",
          ],
        },
      ],
    },
    {
      id: "bab-3",
      number: "BAB III",
      title: "Metode Penelitian",
      status: "reviewed",
      blocks: [
        {
          id: "m1",
          heading: "3.1 Jenis dan pendekatan penelitian",
          prompt: "Jelaskan jenis penelitian",
          origin: "user",
          body: [
            "Penelitian ini menggunakan pendekatan kuantitatif dengan jenis penelitian survei eksplanatori. Responden mengisi kuesioner yang mengukur literasi digital, efikasi diri, dan kesiapan kerja.",
          ],
        },
        {
          id: "m2",
          heading: "3.2 Lokasi, populasi, dan sampel",
          prompt: "Sesuaikan lokasi dan teknik sampling",
          origin: "ai",
          body: [
            "Penelitian dilakukan di Kota Makassar dengan sasaran mahasiswa tingkat akhir. Teknik pengambilan sampel yang dipilih adalah purposive sampling dengan kriteria mahasiswa semester 7-8 yang sedang menyiapkan kerja atau magang.",
          ],
        },
        {
          id: "m3",
          heading: "3.3 Teknik pengumpulan data",
          prompt: "Tuliskan instrumen dan prosedur",
          origin: "ai",
          body: [
            "Data dikumpulkan melalui kuesioner tertutup skala Likert 1-5 yang disebarkan secara daring dan luring. Sebelum digunakan, instrumen diuji validitas dan reliabilitasnya pada 30 responden uji coba.",
          ],
        },
        {
          id: "m4",
          heading: "3.4 Teknik analisis data",
          prompt: "Tuliskan metode analisis",
          origin: "user",
          body: [
            "Data dianalisis dengan statistik deskriptif, uji asumsi klasik, serta regresi linear sederhana menggunakan bantuan perangkat lunak statistik.",
          ],
        },
      ],
    },
    { id: "bab-4", number: "BAB IV", title: "Hasil dan Pembahasan", status: "empty", blocks: chapterSkeleton({ id: "bab-4", number: "BAB IV", title: "Hasil dan Pembahasan" }).blocks },
    { id: "bab-5", number: "BAB V", title: "Penutup", status: "empty", blocks: chapterSkeleton({ id: "bab-5", number: "BAB V", title: "Penutup" }).blocks },
  ],
};

/** Proyek contoh kedua: masih di tahap judul (kosong). */
export const SAMPLE_PROJECT_2: Project = {
  id: "contoh-umkm-digital",
  title: "Digitalisasi UMKM Kuliner di Sulawesi Barat: Peluang dan Hambatan",
  type: "tesis",
  campus: "Program magister contoh",
  field: "Manajemen",
  updatedAt: "Contoh proyek",
  progress: 0,
  createdAt: "2026-12-22T09:00:00.000Z",
  chapters: [
    chapterSkeleton({ id: "bab-1", number: "BAB I", title: "Pendahuluan" }),
    chapterSkeleton({ id: "bab-2", number: "BAB II", title: "Tinjauan Pustaka" }),
    chapterSkeleton({ id: "bab-3", number: "BAB III", title: "Metode Penelitian" }),
    chapterSkeleton({ id: "bab-4", number: "BAB IV", title: "Hasil dan Pembahasan" }),
    chapterSkeleton({ id: "bab-5", number: "BAB V", title: "Penutup" }),
  ],
};

export const SAMPLE_PROJECTS: Project[] = [SAMPLE_PROJECT, SAMPLE_PROJECT_2];

export const CHAPTER_TEMPLATES: { id: string; number: string; title: string }[] = [
  { id: "bab-1", number: "BAB I", title: "Pendahuluan" },
  { id: "bab-2", number: "BAB II", title: "Tinjauan Pustaka" },
  { id: "bab-3", number: "BAB III", title: "Metode Penelitian" },
  { id: "bab-4", number: "BAB IV", title: "Hasil dan Pembahasan" },
  { id: "bab-5", number: "BAB V", title: "Penutup" },
];

/** Template artikel jurnal dengan struktur IMRAD. */
export const IMRAD_TEMPLATES: { id: string; number: string; title: string }[] = [
  { id: "imrad-1", number: "BAGIAN 1", title: "Pendahuluan" },
  { id: "imrad-2", number: "BAGIAN 2", title: "Metode" },
  { id: "imrad-3", number: "BAGIAN 3", title: "Hasil dan Pembahasan" },
  { id: "imrad-4", number: "BAGIAN 4", title: "Kesimpulan" },
];

export function templatesFor(type: Project["type"]) {
  return type === "sinta" || type === "scopus" ? IMRAD_TEMPLATES : CHAPTER_TEMPLATES;
}

export function buildEmptyProject(input: {
  id: string;
  title: string;
  type: Project["type"];
  campus?: string;
  field?: string;
  now: string;
}): Project {
  const isArticle = input.type === "sinta" || input.type === "scopus";
  const chapters = isArticle
    ? IMRAD_TEMPLATES.map((t) => imradSkeleton(t))
    : CHAPTER_TEMPLATES.map((t) => chapterSkeleton(t));

  return {
    id: input.id,
    title: input.title,
    type: input.type,
    campus: input.campus,
    field: input.field,
    updatedAt: "Baru saja",
    progress: 0,
    createdAt: input.now,
    chapters,
  };
}
