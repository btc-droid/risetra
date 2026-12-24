import type { Chapter, Project } from "@/data/types";

/**
 * Penyusun draf contoh untuk DEMO LOKAL (tanpa model AI).
 * Tujuannya menunjukkan bentuk hasil dan alur kerja, bukan menghasilkan
 * tulisan siap kumpul. Bagian yang butuh data nyata ditandai kurung siku.
 */
export function demoDraft(input: {
  project: Project;
  chapter: Chapter;
  blockId: string;
}): string[] {
  const { project, chapter, blockId } = input;
  const topic = project.title;
  const field = project.field ? `bidang ${project.field}` : "bidang keilmuanmu";

  switch (blockId) {
    case "b1-1":
      return [
        `Topik "${topic}" berangkat dari persoalan yang masih terbuka untuk diteliti. Perkenalkan fenomena umumnya dalam 2-3 kalimat, lalu sebutkan data pendukung terbaru beserta sumber resminya [tambahkan data dari BPS, kementerian, atau artikel jurnal terbaru di sini].`,
        `Penelitian terdahulu sudah membahas sebagian topik ini, tetapi masih ada celah yang belum dijawab, khususnya pada konteks yang kamu pilih [sebutkan 2-3 penelitian dan jelaskan apa yang belum mereka jawab]. Celah itulah yang ingin ditutup penelitian ini.`,
      ];
    case "b1-2":
      return [
        `1. Bagaimana gambaran ${topic.toLowerCase()} pada subjek penelitian?`,
        `2. Apakah [variabel bebas] berpengaruh terhadap [variabel terikat]?`,
        `3. Faktor apa saja yang menjadi hambatan dan pendukung?`,
      ];
    case "b1-3":
      return [
        `Penelitian ini bertujuan mendeskripsikan ${topic.toLowerCase()} dan menguji hubungan antarvariabel yang dirumuskan di 1.2.`,
        `Secara teoretis, hasilnya diharapkan memperkaya kajian ${field}. Secara praktis, hasilnya dapat menjadi bahan pertimbangan bagi [pihak yang berkepentingan, mis. kampus atau pemerintah daerah].`,
      ];
    case "b1-4":
      return [
        `Penelitian ini dibatasi pada [subjek], di [lokasi], pada periode [tahun]. Variabel yang dikaji meliputi [daftar variabel], sehingga temuan tidak dimaksudkan untuk digeneralisasi ke luar konteks tersebut.`,
      ];
    case "b2-1":
      return [
        `Landasan teori utama penelitian ini adalah [nama teori]. Teori ini menjelaskan [intisari teori dalam 1-2 kalimat] dan dipakai karena [alasan keterkaitan dengan variabel].`,
        `Konsep kunci berikutnya adalah [konsep]. Definisi operasionalnya perlu kamu rumuskan sendiri agar konsisten dengan alat ukur di Bab III.`,
      ];
    case "b2-2":
      return [
        `Beberapa penelitian terdahulu relevan dengan topik ini. Penelitian pertama menemukan [temuan] pada konteks [lokasi/subjek]. Penelitian kedua menunjukkan [temuan lain].`,
        `Perbedaan penelitian ini dengan penelitian sebelumnya terletak pada [variabel, lokasi, atau metode]. Pastikan setiap rujukan di bagian ini diambil dari buku atau artikel jurnal yang sudah kamu buka sendiri.`,
      ];
    case "b2-3":
      return [
        `Berdasarkan teori dan temuan terdahulu, hubungan antarvariabel dapat digambarkan sebagai berikut: [variabel bebas] diduga memengaruhi [variabel terikat] karena [alasan teoretis].`,
        `Hipotesis: H1. [Variabel bebas] berpengaruh positif dan signifikan terhadap [variabel terikat] pada [subjek penelitian].`,
      ];
    case "m1":
      return [
        `Penelitian ini menggunakan pendekatan [kuantitatif/kualitatif] dengan jenis penelitian [survei/eksperimen/studi kasus]. Pendekatan ini dipilih karena [alasan yang sesuai dengan rumusan masalah di Bab I].`,
      ];
    case "m2":
      return [
        `Penelitian dilakukan di [lokasi]. Populasinya adalah [populasi] sebanyak [jumlah]. Sampel ditentukan dengan teknik [purposive/random] dan berjumlah minimal [ukuran sampel].`,
      ];
    case "m3":
      return [
        `Data dikumpulkan melalui [kuesioner/wawancara/dokumentasi] pada [bulan, tahun]. Instrumen berisi [jumlah] pernyataan skala Likert 1-5 yang diuji validitas dan reliabilitasnya terlebih dahulu.`,
      ];
    case "m4":
      return [
        `Data dianalisis dengan [analisis deskriptif dan regresi linear sederhana/analisis tematik]. Pengolahan dilakukan menggunakan [perangkat lunak] dan hasilnya disajikan dalam bentuk tabel.`,
      ];
    case "b4-2":
      return [
        `Data yang terkumpul sejumlah [N] responden. Tabel 4.1 menampilkan [ringkasan data]. Sekilas terlihat bahwa [pola paling menonjol dalam data].`,
      ];
    case "b4-3":
      return [
        `Hasil analisis menunjukkan [tulis hasil utama beserta angka statistiknya]. Temuan ini [mendukung/tidak mendukung] penelitian [penulis, tahun] yang menyatakan bahwa [temuan mereka].`,
        `Kemungkinan penjelasan atas temuan tersebut adalah [hubungkan kembali ke teori di Bab II].`,
      ];
    case "b5-1":
      return [
        `Berdasarkan hasil analisis yang telah diuraikan, dapat disimpulkan bahwa [jawaban ringkas atas setiap rumusan masalah di Bab I].`,
      ];
    case "b5-2":
      return [
        `Penelitian ini memiliki keterbatasan, antara lain jumlah sampel yang terbatas pada [subjek], cakupan wilayah hanya di [lokasi], dan waktu pengambilan data yang singkat.`,
      ];
    case "b5-3":
      return [
        `Bagi peneliti berikutnya, disarankan memperluas lokasi dan sampel, serta menambah variabel yang belum diteliti. Bagi [pihak terkait], disarankan [saran praktis yang realistis].`,
      ];
    default:
      return [
        `Bagian ini membahas ${chapter.title.toLowerCase()} pada sub-bab ${input.blockId}. Tulis gagasan inti dalam 2-3 kalimat, lalu dukung dengan data atau rujukan yang sudah kamu cek sendiri.`,
        `Catatan: ini kerangka draf lokal (demo tanpa model AI). Kembangkan dengan bahasa dan data milikmu.`,
      ];
  }
}
