export type Slide = { title: string; bullets: string[]; note: string };

/** Kerangka PPT sidang berdasarkan bab yang sudah diisi (demo lokal, tanpa AI). */
export function buildDefenseSlides(input: {
  title: string;
  name: string;
  nim: string;
  program: string;
  chapters: {
    number: string;
    title: string;
    blocks: { heading: string; body: string[] }[];
  }[];
}): Slide[] {
  const filledBlocks = input.chapters.flatMap((c) =>
    c.blocks.filter((b) => b.body.length > 0).map((b) => ({ heading: b.heading, first: b.body[0] })),
  );
  const pick = (keyword: string[]) =>
    filledBlocks
      .filter((b) => keyword.some((k) => b.heading.toLowerCase().includes(k)))
      .slice(0, 3);

  const latar = pick(["latar", "fenomena"]);
  const masalah = pick(["rumusan", "masalah"]);
  const tujuan = pick(["tujuan", "manfaat"]);
  const metode = pick(["metode", "jenis", "sampel", "analisis", "desain"]);
  const hasil = pick(["hasil", "deskripsi", "gambaran"]);
  const kesimpulan = pick(["kesimpulan", "penutup"]);

  const trim = (s: string, n = 140) => (s.length > n ? s.slice(0, n - 1).trimEnd() + "…" : s);

  const slides: Slide[] = [
    {
      title: "Judul Penelitian",
      bullets: [
        input.title,
        `${input.name || "[Nama]"} · ${input.nim || "[NIM]"}`,
        `${input.program || "[Program Studi]"}`,
      ],
      note: "Salam singkat, sebutkan judul dan identitas, lalu langsung ke latar belakang.",
    },
    {
      title: "Latar Belakang",
      bullets: latar.length ? latar.map((b) => trim(b.first)) : ["[Isi 1.1 Latar belakang di proyek agar slide ini terisi.]"],
      note: "Sebutkan satu fenomena dan satu celah penelitian. Jangan baca slide.",
    },
    {
      title: "Rumusan Masalah",
      bullets: masalah.length ? masalah.map((b) => trim(b.first)) : ["[Isi 1.2 Rumusan masalah.]"],
      note: "Tampilkan pertanyaan penelitian; pastikan jumlahnya selaras dengan tujuan.",
    },
    {
      title: "Tujuan Penelitian",
      bullets: tujuan.length ? tujuan.map((b) => trim(b.first)) : ["[Isi 1.3 Tujuan.]"],
      note: "Cukup 2 kalimat; hubungkan dengan rumusan masalah.",
    },
    {
      title: "Metode Penelitian",
      bullets: metode.length ? metode.map((b) => trim(b.first, 110)) : ["[Isi Bab Metode Penelitian.]"],
      note: "Jelaskan pendekatan, responden, dan alat analisis secara ringkas.",
    },
    {
      title: "Hasil",
      bullets: hasil.length ? hasil.map((b) => trim(b.first, 110)) : ["[Isi Bab Hasil setelah data terkumpul.]"],
      note: "Tampilkan angka utama di tabel/grafik terpisah; slide ini hanya penanda.",
    },
    {
      title: "Kesimpulan",
      bullets: kesimpulan.length ? kesimpulan.map((b) => trim(b.first)) : ["[Isi Bab Penutup.]"],
      note: "Jawab pertanyaan penelitian secara langsung, tanpa data baru.",
    },
    {
      title: "Terima Kasih",
      bullets: ["Terima kasih", "Siap menerima pertanyaan dan masukan penguji"],
      note: "Ucapkan terima kasih, lalu diam sejenak dan beri kesempatan penguji bertanya.",
    },
  ];
  return slides;
}
