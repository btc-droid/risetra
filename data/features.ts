import type { ProjectType } from "./types";

export type Feature = {
  id: string;
  name: string;
  tagline: string;
  description: string;
  /** Poin singkat yang tampil di kartu fitur. */
  points: string[];
  /** Contoh nyata isi fitur di dalam ruang kerja (dipakai di /fitur). */
  demo: {
    kind: "judul" | "bab" | "parafrase" | "referensi" | "revisi" | "ppt";
    label: string;
    lines: string[];
  };
  forTypes: ProjectType[];
};

export const FEATURES: Feature[] = [
  {
    id: "brainstorming",
    name: "Brainstorming Judul",
    tagline: "Dari topik yang masih abstrak jadi beberapa calon judul yang bisa didiskusikan dengan dosen.",
    description:
      "Tulis topik, lokasi, atau masalah yang kamu lihat di lapangan. Risetra mengembalikan beberapa arah judul beserta variabel, alasan, dan metode yang kira-kira cocok. Semuanya bahan diskusi, bukan keputusan final — kamu tetap yang memilih.",
    points: [
      "Variasi judul kuantitatif dan kualitatif",
      "Alasan singkat kenapa judul itu masuk akal",
      "Catatan metode yang kira-kira cocok",
    ],
    demo: {
      kind: "judul",
      label: "Topik: literasi digital mahasiswa Makassar",
      lines: [
        "Pengaruh Literasi Digital terhadap Kesiapan Kerja Mahasiswa Tingkat Akhir di Kota Makassar (kuantitatif, survei)",
        "Literasi Digital dan Efikasi Diri sebagai Prediktor Kesiapan Kerja Generasi Z (kuantitatif, regresi)",
        "Makna Kesiapan Kerja bagi Mahasiswa Perantau di Makassar (kualitatif, wawancara)",
      ],
    },
    forTypes: ["skripsi", "tesis", "disertasi", "sinta"],
  },
  {
    id: "studio-proposal",
    name: "Studio Proposal Bab per Bab",
    tagline: "Kerangka tiap bab tersusun urut. Kamu tinggal isi, koreksi, dan lanjut.",
    description:
      "Setiap bab dipecah menjadi sub-bab yang lebih kecil, lengkap dengan pertanyaan pemandu. Risetra menulis draf awal untuk tiap sub-bab, lalu kamu tinjau: biarkan, sunting, atau minta versi lain. Bab berikutnya membaca konteks bab sebelumnya.",
    points: [
      "Sub-bab terurut dengan pertanyaan pemandu",
      "Konteks antar bab saling nyambung",
      "Status tiap bab jelas: draf, perlu ditinjau, sudah ditinjau",
    ],
    demo: {
      kind: "bab",
      label: "Bab I · 1.1 Latar belakang",
      lines: [
        "Draf awal untuk 1.1 Latar belakang sudah siap.",
        "Ada 1 catatan: klaim pembuka belum punya rujukan.",
        "Kamu bisa menambah paragraf, meminta versi lain, atau tandai sudah ditinjau.",
      ],
    },
    forTypes: ["skripsi", "tesis", "disertasi", "sinta", "scopus"],
  },
  {
    id: "parafrase",
    name: "Parafrase",
    tagline: "Ubah kalimat agar terbaca dengan gaya bahasamu tanpa mengubah makna dan sitasi.",
    description:
      "Tempel kalimat atau paragraf, pilih gaya yang kamu mau. Risetra menyusun ulang kalimat dengan struktur berbeda, tetap mempertahankan istilah teknis dan penanda sitasi. Selalu baca ulang hasilnya — parafrase tidak menjamin bebas dari kemiripan.",
    points: [
      "Tiga gaya: akademik, ringkas, mengalir",
      "Istilah teknis dan sitasi tetap terjaga",
      "Hasil selalu bisa disunting manual",
    ],
    demo: {
      kind: "parafrase",
      label: "Parafrase gaya akademik",
      lines: [
        "Asli: Literasi digital dianggap penting karena memengaruhi cara mahasiswa mencari informasi dan menyiapkan diri untuk bekerja (Musafa & Shofiyuddin, 2025).",
        "Hasil: Kemampuan literasi digital memegang peranan penting sebab berkaitan dengan cara mahasiswa mengakses informasi sekaligus mempersiapkan diri memasuki dunia kerja (Musafa & Shofiyuddin, 2025).",
      ],
    },
    forTypes: ["skripsi", "tesis", "disertasi", "sinta", "scopus"],
  },
  {
    id: "referensi",
    name: "Referensi Jurnal dan Verifikasi Sitasi",
    tagline: "Cari referensi yang metadatanya bisa dicek, lalu klik sitasinya untuk melihat bukti.",
    description:
      "Risetra menampilkan referensi dengan metadata yang ditarik dari sumber seperti Crossref, dan menandai mana yang masih perlu dicek. Setiap sitasi di teks bisa diklik untuk melihat ringkasan bukti, tautan DOI, dan catatan batasan. Tidak ada DOI karangan: kalau metadata tidak bisa dipastikan, Risetra bilang terus terang.",
    points: [
      "DOI hanya dari catatan yang benar-benar ada",
      "Sitasi di teks bisa diklik untuk lihat bukti",
      "Ditandai jelas: terverifikasi atau perlu ditinjau",
    ],
    demo: {
      kind: "referensi",
      label: "Klik sitasi (Bandura, 1977)",
      lines: [
        "DOI 10.1037/0033-295X.84.2.191 — Psychological Review, 84(2), 191-215.",
        "Status: metadata terverifikasi di Crossref.",
        "Catatan: artikel ini teori umum, tidak membahas mahasiswa atau skripsi secara khusus.",
      ],
    },
    forTypes: ["skripsi", "tesis", "disertasi", "sinta", "scopus"],
  },
  {
    id: "lab-revisi",
    name: "Lab Revisi",
    tagline: "Catatan dosen dirapikan jadi daftar revisi yang bisa dikerjakan satu per satu.",
    description:
      "Tempel catatan pembimbing atau komentar penguji. Risetra memecahnya menjadi poin revisi, memberi petunjuk sub-bab yang terdampak, lalu kamu centang dan simpan sendiri di proyek. Di demo ini Risetra tidak menulis ulang bab otomatis.",
    points: [
      "Catatan dipecah jadi poin yang bisa dicentang",
      "Tiap poin diberi petunjuk sub-bab yang perlu diubah",
      "Poin yang dicentang bisa disimpan ke proyek atau disisipkan sebagai catatan di sub-bab",
    ],
    demo: {
      kind: "revisi",
      label: "Catatan pembimbing",
      lines: [
        "Catatan: 'Rumusan masalah belum selaras dengan tujuan.'",
        "Risetra: samakan urutan dan penomoran di 1.2 dan 1.3.",
        "Usulan: tulis ulang tujuan mengikuti 3 pertanyaan di 1.2.",
      ],
    },
    forTypes: ["skripsi", "tesis", "disertasi"],
  },
  {
    id: "ppt-sidang",
    name: "PPT Sidang",
    tagline: "Kerangka presentasi sidang yang runtut, lengkap dengan poin bicara.",
    description:
      "Risetra menyusun kerangka slide dari isi skripsimu: identitas, latar belakang singkat, rumusan masalah, tujuan, metode, hasil, kesimpulan, dan terima kasih. Setiap slide disertai catatan bicara agar kamu tidak grogi di depan penguji.",
    points: [
      "Kerangka slide mengikuti isi bab",
      "Catatan bicara per slide",
      "Di demo ini diekspor sebagai teks (.txt); berkas .pptx menyusul",
    ],
    demo: {
      kind: "ppt",
      label: "Kerangka 8 slide",
      lines: [
        "1. Judul dan identitas · 2. Latar belakang · 3. Rumusan masalah · 4. Tujuan",
        "5. Metode · 6. Hasil · 7. Kesimpulan · 8. Terima kasih",
      ],
    },
    forTypes: ["skripsi", "tesis", "disertasi"],
  },
];

export const FEATURE_BY_ID: Record<string, Feature> = Object.fromEntries(
  FEATURES.map((f) => [f.id, f]),
);
