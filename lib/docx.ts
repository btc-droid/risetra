export type DocxParagraph = {
  text: string;
  bold?: boolean;
  italic?: boolean;
  size?: number; // ukuran setengah poin (half-points), mis. 24 = 12pt
  align?: "left" | "center" | "justify";
  spaceBefore?: number; // twips
  spaceAfter?: number;
  firstLineIndent?: number; // twips
  pageBreakBefore?: boolean;
};

function escXml(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function paragraphXml(p: DocxParagraph): string {
  const jc = p.align === "center" ? "center" : p.align === "justify" ? "both" : "left";
  const sz = p.size ?? 24;
  const spacing = [
    p.spaceBefore != null ? `w:before="${p.spaceBefore}"` : "",
    p.spaceAfter != null ? `w:after="${p.spaceAfter}"` : "",
    `w:line="360"`,
    `w:lineRule="auto"`,
  ]
    .filter(Boolean)
    .join(" ");
  const ind = p.firstLineIndent ? ` w:firstLine="${p.firstLineIndent}"` : "";
  const props =
    `<w:pPr><w:jc w:val="${jc}"/><w:spacing ${spacing}/>` +
    (ind ? `<w:ind${ind}/>` : "") +
    (p.pageBreakBefore ? "<w:pageBreakBefore/>" : "") +
    `</w:pPr>`;
  const bold = p.bold ? "<w:b/>" : "";
  const italic = p.italic ? "<w:i/>" : "";
  const run = `<w:r><w:rPr>${bold}${italic}<w:rFonts w:ascii="Times New Roman" w:hAnsi="Times New Roman" w:cs="Times New Roman"/><w:sz w:val="${sz}"/><w:szCs w:val="${sz}"/></w:rPr><w:t xml:space="preserve">${escXml(p.text)}</w:t></w:r>`;
  return `<w:p>${props}${run}</w:p>`;
}

function documentXml(paragraphs: DocxParagraph[]): string {
  const body = paragraphs.map(paragraphXml).join("");
  // A4: 11906 x 16838 twip, margin 1 inci (1440 twip) kiri/kanan, 1 inci atas/bawah
  return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">
  <w:body>
    ${body}
    <w:sectPr>
      <w:pgSz w:w="11906" w:h="16838"/>
      <w:pgMar w:top="1440" w:right="1440" w:bottom="1440" w:left="1440" w:header="708" w:footer="708" w:gutter="0"/>
    </w:sectPr>
  </w:body>
</w:document>`;
}

const CONTENT_TYPES = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
  <Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>
  <Default Extension="xml" ContentType="application/xml"/>
  <Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/>
  <Override PartName="/word/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.styles+xml"/>
  <Override PartName="/docProps/core.xml" ContentType="application/vnd.openxmlformats-package.core-properties+xml"/>
  <Override PartName="/docProps/app.xml" ContentType="application/vnd.openxmlformats-officedocument.extended-properties+xml"/>
</Types>`;

const RELS = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/>
  <Relationship Id="rId2" Type="http://schemas.openxmlformats.org/package/2006/relationships/metadata/core-properties" Target="docProps/core.xml"/>
  <Relationship Id="rId3" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/extended-properties" Target="docProps/app.xml"/>
</Relationships>`;

const DOC_RELS = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/>
</Relationships>`;

const STYLES = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:styles xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">
  <w:docDefaults>
    <w:rPrDefault>
      <w:rPr>
        <w:rFonts w:ascii="Times New Roman" w:hAnsi="Times New Roman" w:cs="Times New Roman"/>
        <w:sz w:val="24"/>
        <w:szCs w:val="24"/>
        <w:lang w:val="id-ID"/>
      </w:rPr>
    </w:rPrDefault>
    <w:pPrDefault>
      <w:pPr><w:spacing w:line="360" w:lineRule="auto"/></w:pPr>
    </w:pPrDefault>
  </w:docDefaults>
</w:styles>`;

function coreXml(title: string): string {
  return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<cp:coreProperties xmlns:cp="http://schemas.openxmlformats.org/package/2006/metadata/core-properties" xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:dcterms="http://purl.org/dc/terms/" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance">
  <dc:title>${escXml(title)}</dc:title>
  <dc:creator>Risetra</dc:creator>
  <cp:lastModifiedBy>Risetra</cp:lastModifiedBy>
</cp:coreProperties>`;
}

const APP_XML = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Properties xmlns="http://schemas.openxmlformats.org/officeDocument/2006/extended-properties">
  <Application>Risetra</Application>
</Properties>`;

// Kompresi ZIP tanpa pustaka tambahan -------------------------------------

function crc32(bytes: Uint8Array): number {
  let crc = 0xffffffff;
  for (let i = 0; i < bytes.length; i++) {
    crc ^= bytes[i];
    for (let k = 0; k < 8; k++) {
      crc = (crc >>> 1) ^ (0xedb88320 & -(crc & 1));
    }
  }
  return (crc ^ 0xffffffff) >>> 0;
}

function u16(n: number): number[] {
  return [n & 0xff, (n >>> 8) & 0xff];
}

function u32(n: number): number[] {
  return [n & 0xff, (n >>> 8) & 0xff, (n >>> 16) & 0xff, (n >>> 24) & 0xff];
}

type ZipEntry = { name: string; data: Uint8Array };

/** Membuat arsip ZIP (metode "stored", tanpa kompresi) dari daftar berkas teks. */
export function buildZip(files: { name: string; content: string }[]): Uint8Array {
  const encoder = new TextEncoder();
  const entries: ZipEntry[] = files.map((f) => ({
    name: f.name,
    data: encoder.encode(f.content),
  }));

  const chunks: number[] = [];
  const central: number[] = [];
  let offset = 0;

  for (const e of entries) {
    const nameBytes = encoder.encode(e.name);
    const crc = crc32(e.data);
    const size = e.data.length;

    // Local file header
    const local = [
      ...u32(0x04034b50),
      ...u16(20), // versi minimum
      ...u16(0), // flags
      ...u16(0), // metode stored
      ...u16(0), // mod time
      ...u16(0x21), // mod date (1980-01-01)
      ...u32(crc),
      ...u32(size),
      ...u32(size),
      ...u16(nameBytes.length),
      ...u16(0),
    ];
    for (const b of local) chunks.push(b);
    for (const b of nameBytes) chunks.push(b);
    for (const b of e.data) chunks.push(b);

    // Central directory header
    const cd = [
      ...u32(0x02014b50),
      ...u16(20),
      ...u16(20),
      ...u16(0),
      ...u16(0),
      ...u16(0),
      ...u16(0x21),
      ...u32(crc),
      ...u32(size),
      ...u32(size),
      ...u16(nameBytes.length),
      ...u16(0),
      ...u16(0),
      ...u16(0),
      ...u16(0),
      ...u32(0),
      ...u32(offset),
    ];
    for (const b of cd) central.push(b);
    for (const b of nameBytes) central.push(b);

    offset += local.length + nameBytes.length + size;
  }

  const centralSize = central.length;
  const end = [
    ...u32(0x06054b50),
    ...u16(0),
    ...u16(0),
    ...u16(entries.length),
    ...u16(entries.length),
    ...u32(centralSize),
    ...u32(offset),
    ...u16(0),
  ];

  const out = new Uint8Array(chunks.length + central.length + end.length);
  out.set(chunks, 0);
  out.set(central, chunks.length);
  out.set(end, chunks.length + central.length);
  return out;
}

/** Bangun berkas .docx dari daftar paragraf. */
export function buildDocx(title: string, paragraphs: DocxParagraph[]): Uint8Array {
  return buildZip([
    { name: "[Content_Types].xml", content: CONTENT_TYPES },
    { name: "_rels/.rels", content: RELS },
    { name: "word/document.xml", content: documentXml(paragraphs) },
    { name: "word/_rels/document.xml.rels", content: DOC_RELS },
    { name: "word/styles.xml", content: STYLES },
    { name: "docProps/core.xml", content: coreXml(title) },
    { name: "docProps/app.xml", content: APP_XML },
  ]);
}

/** Pemicu unduhan blober di peramban. */
export function downloadBytes(bytes: Uint8Array, filename: string, mime: string) {
  const blob = new Blob([bytes as BlobPart], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 4000);
}
