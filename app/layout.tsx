import type { Metadata, Viewport } from "next";
import { Fraunces, JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const heading = Fraunces({
  variable: "--font-heading",
  subsets: ["latin"],
  display: "swap",
  axes: ["opsz"],
});

const body = Plus_Jakarta_Sans({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
});

const code = JetBrains_Mono({
  variable: "--font-code",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://risetra-six.vercel.app"),
  title: {
    default: "Risetra — Ruang kerja riset untuk mahasiswa Indonesia",
    template: "%s · Risetra",
  },
  description:
    "Risetra membantu mahasiswa S1 Indonesia menyusun proposal dan skripsi dengan referensi jurnal yang bisa dicek ulang. Kamu tetap penulisnya, Risetra bantu kerangkanya.",
  keywords: [
    "riset mahasiswa",
    "proposal skripsi",
    "referensi jurnal",
    "verifikasi sitasi",
    "ruang kerja riset",
    "Indonesia Timur",
    "Makassar",
  ],
  openGraph: {
    title: "Risetra — Ruang kerja riset untuk mahasiswa Indonesia",
    description:
      "Susun proposal dan skripsi lebih runtut. Setiap sitasi bisa diklik untuk melihat bukti referensinya.",
    locale: "id_ID",
    type: "website",
    siteName: "Risetra",
  },
  twitter: {
    card: "summary",
    title: "Risetra — Ruang kerja riset untuk mahasiswa Indonesia",
    description:
      "Susun proposal dan skripsi lebih runtut, dengan referensi yang bisa diverifikasi.",
  },
};

export const viewport: Viewport = {
  themeColor: "#faf7f2",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="id"
      className={`${heading.variable} ${body.variable} ${code.variable} antialiased`}
    >
      <body className="min-h-screen bg-paper text-ink">{children}</body>
    </html>
  );
}
