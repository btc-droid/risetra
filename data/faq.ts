export type FaqItem = { q: string; a: string };

export const FAQS: FaqItem[] = [
  {
    q: "Apakah Risetra yang menuliskan skripsi saya?",
    a: "Bukan. Risetra membantu menyusun kerangka, memberi draf awal, dan menyiapkan referensi. Kamu tetap membaca, menilai, menyunting, dan mempertanggungjawabkan isi tulisanmu. Risetra tidak mengerjakan skripsi untuk dijual atau diwakilkan — itu bukan layanan kami.",
  },
  {
    q: "Dari mana referensinya? Apakah DOI-nya benar-benar ada?",
    a: "Referensi diambil dari metadata penerbit yang tercatat di sumber seperti Crossref, lalu dicek ulang satu per satu. Kami tidak pernah mengarang DOI. Kalau metadata sebuah rujukan belum bisa dipastikan, rujukan itu ditandai 'perlu ditinjau', bukan disembunyikan. Di demo ini, semua DOI bisa kamu periksa sendiri di doi.org.",
  },
  {
    q: "Saya klik sitasi di teks. Apa yang saya lihat?",
    a: "Kamu melihat kartu bukti: judul, penulis, jurnal, tahun, volume/nomor, halaman, tautan DOI, status pengecekan metadata, dan catatan batasan. Jadi kamu bisa memutuskan sendiri apakah rujukan itu pantas mendukung kalimatmu.",
  },
  {
    q: "Apakah hasil parafrase dijamin lolos cek kemiripan?",
    a: "Tidak ada alat yang bisa menjamin itu, dan Risetra tidak akan menjanjikannya. Parafrase membantu kamu menulis ulang dengan struktur kalimat sendiri. Kemiripan tetap perlu kamu cek dengan alat resmi kampus dan kamu tulis ulang bagian yang masih terlalu dekat.",
  },
  {
    q: "Formatnya bisa menyesuaikan pedoman kampus saya?",
    a: "Di demo ini, ekspor Word memakai format umum (kertas A4, margin, judul bab, daftar pustaka APA 7). Sebelum submit, cocokkan kembali margin, jenis huruf, dan penomoran dengan pedoman kampusmu. Pengaturan template khusus kampus belum tersedia di versi demo.",
  },
  {
    q: "Bagaimana sistem kreditnya?",
    a: "Kredit adalah satuan pemakaian aksi AI, misalnya menulis satu sub-bab, parafrase satu paragraf, atau menyusun kerangka PPT. Setiap paket berisi kredit pokok plus bonus, dan rincian biaya per aksi ditampilkan terbuka di halaman Harga. Di ruang kerja demo, kredit gratis 20 memang berkurang tiap kali kamu memakai aksi bertanda biaya (judul 2, draf sub-bab 2, parafrase 1, pasang sitasi 1, revisi 2, kerangka PPT 4); ekspor dan referensi manual tidak memotong kredit.",
  },
  {
    q: "Apakah data saya aman? Tulisan saya bisa dibaca orang lain?",
    a: "Di demo ini, proyek hanya tersimpan di peramban perangkatmu (localStorage) dan tidak dikirim ke mana pun. Saat layanan online tersedia, naskahmu hanya bisa dibaca olehmu, dengan enkripsi di perjalanan dan di penyimpanan.",
  },
  {
    q: "Apakah saya tetap perlu dosen pembimbing?",
    a: "Iya, selalu. Risetra hanya alat bantu menulis dan mencari referensi. Keputusan topik, metode, dan kelayakan penelitian tetap ada di tangan kamu bersama pembimbing.",
  },
  {
    q: "Bisa dipakai untuk artikel jurnal dan skripsi bahasa Inggris?",
    a: "Bisa. Pilih jenis proyek Artikel Sinta atau Scopus saat membuat proyek baru; strukturnya mengikuti pola IMRAD. Yang perlu kamu tahu: di demo ini semua templat draf dan antarmuka masih berbahasa Indonesia. Draf berbahasa Inggris belum tersedia.",
  },
  {
    q: "Kalau saya tidak cocok, apakah bisa refund?",
    a: "Di demo ini belum ada pembayaran nyata. Untuk layanan berbayar nanti, kami akan menampilkan syarat refund di halaman harga sebelum kamu membayar.",
  },
];
