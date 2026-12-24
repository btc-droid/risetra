# Risetra — demo ruang kerja riset untuk mahasiswa S1

> **Ini prototipe demo antarmuka, bukan produk produksi.** Tidak ada backend, tidak ada
> pembayaran, dan tidak ada panggilan ke model AI. Semua data tersimpan di `localStorage`
> peramban kamu. Nama, harga, dan statistik di sini adalah contoh.

Risetra membantu mahasiswa S1 Indonesia menyusun judul, proposal, dan bab skripsi dengan
rujukan jurnal yang metadatanya bisa dicek ulang. Kamu tetap penulisnya; Risetra membantu
menyiapkan kerangka, referensi, dan ketelitian — bukan menggantikanmu atau dosen pembimbing.

## Yang perlu kamu tahu soal kejujurannya

| Bagian | Di demo ini |
| --- | --- |
| Referensi | 18 artikel nyata. Metadatanya diambil dari `api.crossref.org` dan DOI-nya bisa dibuka di doi.org. Tanda "perlu ditinjau" untuk data yang memang belum lengkap (mis. nama penulis hanya inisial). |
| Draf bab & judul | Generator berbasis aturan (templat). Bukan keluaran AI. Dibatasi satu kali per blok (kunci di `sessionStorage`) dan memotong kredit demo. |
| Parafrase | Penggantian kata terbatas, bukan penulisan ulang dengan AI. |
| Pencarian referensi | Pencarian kata kunci di 18 data contoh, bukan kueri ke Crossref saat kamu mengetik. |
| Ekspor Word | `.docx` minimal yang dibuat tanpa dependensi. Ekspor PPT berupa `.txt` kerangka slide, belum `.pptx`. |
| Harga | Angka simulasi di `data/pricing.ts`. Belum ada transaksi. Kredit demo benar-benar berkurang di ruang kerja (judul 2, draf 2, parafrase 1, sitasi 1, revisi 2, PPT 4) supaya model kreditnya bisa dirasakan; kembali 20 kredit dengan membersihkan data situs. |
| Statistik | Hanya angka yang bisa dihitung dari data demo. Tidak ada klaim jumlah pengguna atau "95% akurat". |

## Menjalankan

Butuh Node.js 20+.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # build produksi, semua rute statis kecuali editor
npm run lint
```

`next.config.ts` memakai pengaturan bawaan Next.js 16 (`cacheComponents` dan
`partialPrefetching`). Karena itu `params` di rute dinamis berupa Promise dan harus di-`await`
di dalam `<Suspense>`, dan komponen yang memakai `usePathname` dibungkus Suspense.

## Peta folder

```
app/
  layout.tsx              font, metadata, viewport
  sitemap.ts, robots.ts   untuk mesin pencari
  (situs)/                beranda, fitur, harga, aturan, daftar (satu layout dengan header/footer)
  ruang-kerja/            daftar proyek dan editor proyek [id]
components/
  landing/                preview ruang kerja & bagian aturan main di beranda
  WorkspaceShell.tsx      kerangka editor: tab, sidebar bab, panel bukti, ekspor
  EditorChapter.tsx       blok teks, sunting, status bab, susun draf contoh
  ReferensiTab.tsx        cari referensi contoh, pilih sub-bab tujuan, pasang/lepas sitasi
  PustakaTab.tsx          rujukan terpakai + referensi manual (ditandai belum terverifikasi)
  EvidencePanel.tsx       bukti sitasi: metadata, DOI, ringkasan, catatan batasan, format APA
  ParafraseTool.tsx, CariReferensiDemo.tsx  dua komponen ini default export; lainnya named
data/
  references.ts           18 referensi + penghitung jujur (referenceStats)
  projects.ts             2 proyek contoh + kerangka bab per jenis karya
  pricing.ts, features.ts, faq.ts
lib/
  use-storage.ts          localStorage lewat useSyncExternalStore (aman untuk hidrasi)
  use-projects.ts         CRUD proyek, sinkronisasi bab
  verify.ts               pengecekan ringan: sitasi tanpa rujukan, angka tanpa sumber
  export.ts, docx.ts      format APA, label sitasi, builder .docx tanpa dependensi
```

## Cara data contoh dibuat tetap jujur

- Semua DOI yang tampil ada di catatan Crossref. Tidak ada DOI karangan. Kalau metadata tidak
  bisa dipastikan, referensi diberi status `needs-review` dan alasannya ditulis di `note`.
- `excerpt` adalah ringkasan buatan untuk keperluan demo, bukan abstrak resmi — hal ini
  ditulis di UI setiap kali ringkasan tampil.
- Referensi yang kamu ketik manual selalu ditandai "belum terverifikasi" dan tidak pernah
  diberi DOI.

## Mengubah data

- Tambah referensi: sunting `data/references.ts` (field `id` dipakai di teks, `doi` harus ada
  di Crossref). Jumlah di beranda dan tab Referensi mengikuti `REFERENCES.length`.
- Sesuaikan harga: `data/pricing.ts` (`PLANS`, `PERIODS`, `CREDIT_COST`).
- Ubah teks aturan main: `app/(situs)/aturan/page.tsx` dan `components/landing/RulesSection.tsx`.

## Sebelum dipublikasikan

- Ganti `https://risetra.vercel.app` di `app/layout.tsx`, `app/sitemap.ts`, dan `app/robots.ts`
  dengan domainmu.
- Hapus bagian demo pada copy jika bagian itu nanti sudah punya backend sungguhan.
- Jangan pernah menyimpan kunci API di repo ini. Demo ini tidak membutuhkannya.

## Deploy ke Vercel

Import repo ke Vercel, pakai pengaturan bawaan Next.js. Tidak ada environment variable yang
dibutuhkan. Semua rute marketing di-prerender; editor `/ruang-kerja/[id]` memakai Partial
Prerender dan membaca data dari peramban.
