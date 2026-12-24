"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import {
  CHAPTER_STATUS_LABEL,
  PROJECT_TYPE_META,
  countCitationsInProject,
  projectProgress,
  uniqueRefsInProject,
  type Chapter,
  type Project,
  type ProjectType,
} from "@/data/types";
import { REFERENCE_BY_ID } from "@/data/references";
import { buildDocx, downloadBytes } from "@/lib/docx";
import { docxFilename, projectToParagraphs } from "@/lib/docx-project";
import { formatAPA, safeFileName } from "@/lib/export";
import { useProjects } from "@/lib/use-projects";
import { DEMO_COST, useCredits } from "@/lib/use-credits";
import { useStoredJson, writeStoredJson } from "@/lib/use-storage";
import { countWords } from "@/lib/format";
import { EditorChapter } from "./EditorChapter";
import { EvidencePanel } from "./EvidencePanel";
import { JudulTab } from "./JudulTab";
import ParafraseTool from "./ParafraseTool";
import { PptTab } from "./PptTab";
import { PustakaTab } from "./PustakaTab";
import { ReferensiTab } from "./ReferensiTab";
import { RevisiTab } from "./RevisiTab";
import { scanProjectIssues } from "@/lib/verify";

type TabId =
  | "editor"
  | "judul"
  | "referensi"
  | "pustaka"
  | "parafrase"
  | "revisi"
  | "ppt";

const TABS: { id: TabId; label: string; hint: string }[] = [
  { id: "editor", label: "Editor", hint: "Tulis bab per bab" },
  { id: "judul", label: "Judul", hint: "Brainstorming judul" },
  { id: "referensi", label: "Referensi", hint: "Cari & sitasi" },
  { id: "pustaka", label: "Pustaka", hint: "Daftar rujukan" },
  { id: "parafrase", label: "Parafrase", hint: "Tulis ulang kalimat" },
  { id: "revisi", label: "Revisi", hint: "Catatan pembimbing" },
  { id: "ppt", label: "PPT Sidang", hint: "Kerangka presentasi" },
];

type ManualRef = { id: string; text: string };

const NO_MANUAL_REFS: ManualRef[] = [];

/** Cari blok (beserta babnya) di seluruh proyek, bukan hanya bab yang terbuka. */
function locateBlock(project: Project, blockId: string | null) {
  if (!blockId) return null;
  for (const ch of project.chapters) {
    const block = ch.blocks.find((b) => b.id === blockId);
    if (block) return { chapter: ch, block };
  }
  return null;
}

function StatusDot({ status }: { status: Chapter["status"] }) {
  const color =
    status === "reviewed"
      ? "bg-moss-500"
      : status === "needs_review"
        ? "bg-gold-400"
        : status === "draft"
          ? "bg-clay-400"
          : "bg-paper-3";
  return <span className={`h-2 w-2 shrink-0 rounded-full ${color}`} aria-hidden="true" />;
}

export function WorkspaceShell({ projectId }: { projectId: string }) {
  const {
    projects,
    loading,
    updateBlock,
    setChapterStatus,
    addBlock,
    removeBlock,
    updateProject,
    setProjectType,
  } = useProjects();
  const { credits, spend } = useCredits();

  const project = useMemo(
    () => projects?.find((p) => p.id === projectId) ?? null,
    [projects, projectId],
  );

  const [tab, setTab] = useState<TabId>("editor");
  const [chapterId, setChapterId] = useState<string>("bab-1");
  const [activeBlockId, setActiveBlockId] = useState<string | null>(null);
  const [evidenceRefId, setEvidenceRefId] = useState<string | null>(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [mobilePanel, setMobilePanel] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [editingTitle, setEditingTitle] = useState(false);
  const [titleDraft, setTitleDraft] = useState("");

  // Referensi tambahan manual disimpan per proyek di localStorage.
  const manualRefsKey = `risetra.manualrefs.${projectId}`;
  const manualRefs = useStoredJson<ManualRef[]>("local", manualRefsKey, NO_MANUAL_REFS, NO_MANUAL_REFS);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 2800);
    return () => clearTimeout(t);
  }, [toast]);

  function saveManualRefs(next: ManualRef[]) {
    writeStoredJson<ManualRef[]>("local", manualRefsKey, next);
  }

  if (loading) {
    return (
      <div className="wrap py-12">
        <div className="h-8 w-2/3 animate-pulse rounded-lg bg-paper-3" />
        <div className="mt-4 h-64 animate-pulse rounded-2xl border border-line bg-white/60" />
      </div>
    );
  }

  if (!project) {
    return (
      <div className="wrap py-20 text-center">
        <p className="font-display text-3xl text-ink">Proyek tidak ditemukan.</p>
        <p className="mx-auto mt-2 max-w-md text-sm text-ink-2">
          Proyek mungkin sudah dihapus, atau tersimpan di peramban lain. Kembali ke daftar proyek
          untuk memilih atau membuat yang baru.
        </p>
        <Link
          href="/ruang-kerja"
          className="mt-5 inline-block rounded-full bg-clay-500 px-5 py-2.5 text-sm font-semibold text-white hover:bg-clay-600"
        >
          Ke daftar proyek
        </Link>
      </div>
    );
  }

  const chapter = project.chapters.find((c) => c.id === chapterId) ?? project.chapters[0];
  const activeTarget = locateBlock(project, activeBlockId);
  // Blok aktif bisa berada di bab lain (mis. dipilih dari tab Referensi).
  const activeBlock = activeTarget?.block ?? chapter?.blocks.find((b) => b.id === activeBlockId) ?? null;
  const progress = projectProgress(project);
  const citedIds = uniqueRefsInProject(project);
  const totalCitations = countCitationsInProject(project);
  const totalWords = project.chapters.reduce(
    (n, c) => n + c.blocks.reduce((m, b) => m + b.body.reduce((k, p) => k + countWords(p), 0), 0),
    0,
  );
  const issues = scanProjectIssues(
    project.chapters.flatMap((c) => c.blocks.map((b) => ({ block: b }))),
  );

  function exportDocx() {
    if (!project) return;
    const paragraphs = projectToParagraphs(project);
    const bytes = buildDocx(project.title, paragraphs);
    downloadBytes(
      bytes,
      docxFilename(project),
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    );
    setToast("Berkas Word diunduh. Periksa ulang isi dan format sebelum dikumpulkan.");
  }

  function exportTxt() {
    if (!project) return;
    const lines: string[] = [project.title.toUpperCase(), ""];
    for (const ch of project.chapters) {
      lines.push(`${ch.number} ${ch.title.toUpperCase()}`, "");
      for (const b of ch.blocks) {
        if (b.body.length === 0) continue;
        lines.push(b.heading);
        lines.push(...b.body, "");
      }
    }
    const refs = citedIds.map((id) => REFERENCE_BY_ID[id]).filter(Boolean);
    if (refs.length) {
      lines.push("DAFTAR PUSTAKA", "");
      for (const r of refs) lines.push(formatAPA(r), "");
    }
    const blob = new Blob(["\uFEFF" + lines.join("\r\n")], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${safeFileName(project.title)}.txt`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 3000);
  }

  function handleAttachCitation(refId: string) {
    const target = activeTarget;
    if (!target) {
      setToast("Pilih sub-bab tujuan di daftar, lalu tekan tombol sitasi.");
      return;
    }
    const ref = REFERENCE_BY_ID[refId];
    if (!ref) return;
    if (target.block.citationIds?.some((c) => c.refId === refId)) {
      setToast("Referensi itu sudah disitasi di sub-bab ini.");
      return;
    }
    if (!spend(DEMO_COST.referensi)) {
      setToast("Kredit demo tidak cukup untuk memasang sitasi. Tulis referensinya manual di tab Pustaka.");
      return;
    }
    const label = labelFor(ref.authors.map((a) => a.family), ref.year);
    updateBlock(projectId, target.chapter.id, target.block.id, (b) => ({
      ...b,
      citationIds: [...(b.citationIds ?? []), { refId, label }],
    }));
    setEvidenceRefId(refId);
    setToast(
      `Sitasi ditambahkan ke ${target.block.heading}. Klik chip sitasi untuk melihat bukti.`,
    );
  }

  function handleDetachCitation(refId: string) {
    const target = activeTarget;
    if (!target) return;
    updateBlock(projectId, target.chapter.id, target.block.id, (b) => ({
      ...b,
      citationIds: (b.citationIds ?? []).filter((c) => c.refId !== refId),
    }));
  }

  function handleOpenCitation(refId: string) {
    setEvidenceRefId(refId);
    setMobilePanel(true);
  }

  const sidebarChapterList = (
    <nav aria-label="Daftar bab" className="space-y-1">
      {project.chapters.map((c) => {
        const active = c.id === chapter?.id && tab === "editor";
        return (
          <button
            key={c.id}
            type="button"
            onClick={() => {
              setChapterId(c.id);
              setTab("editor");
              setSidebarOpen(false);
            }}
            className={`flex w-full items-center gap-2.5 rounded-xl px-3 py-2.5 text-left text-sm transition ${
              active ? "bg-paper-3 font-semibold text-ink" : "text-ink-2 hover:bg-paper-2"
            }`}
          >
            <StatusDot status={c.status} />
            <span className="min-w-0 flex-1">
              <span className="block truncate text-[0.7rem] font-semibold uppercase tracking-wide text-ink-3">
                {c.number}
              </span>
              <span className="block truncate">{c.title}</span>
            </span>
          </button>
        );
      })}
    </nav>
  );

  const tabPanel = (
    <div className="rounded-2xl border border-line bg-paper-2/40 p-4 sm:p-5">
      {tab === "editor" && chapter && (
        <EditorChapter
          project={project}
          chapter={chapter}
          activeBlockId={activeBlockId}
          activeRefId={evidenceRefId}
          onSelectBlock={(id) => setActiveBlockId((prev) => (prev === id ? id : id))}
          onOpenCitation={handleOpenCitation}
          onChangeBody={(cid, bid, body) =>
            updateBlock(project.id, cid, bid, (b) => ({ ...b, body }))
          }
          onAddBlock={(cid, heading) => addBlock(project.id, cid, heading)}
          onRemoveBlock={(cid, bid) => removeBlock(project.id, cid, bid)}
          onSetStatus={(cid, status) => setChapterStatus(project.id, cid, status)}
        />
      )}
      {tab === "judul" && <JudulTab project={project} />}
      {tab === "referensi" && (
        <ReferensiTab
          topic={project.title}
          activeBlockHeading={activeBlock?.heading ?? null}
          activeBlockId={activeBlock?.id ?? null}
          blockOptions={project.chapters.flatMap((c) =>
            c.blocks.map((b) => ({ id: b.id, label: `${c.number} · ${b.heading}` })),
          )}
          onSelectBlock={(blockId) => setActiveBlockId(blockId || null)}
          attachedIds={(activeBlock?.citationIds ?? []).map((c) => c.refId)}
          onAttach={(ref) => handleAttachCitation(ref.id)}
          onDetach={handleDetachCitation}
          onCloseEvidence={() => setEvidenceRefId(null)}
        />
      )}
      {tab === "pustaka" && (
        <PustakaTab
          citedIds={citedIds}
          manualRefs={manualRefs}
          onAddManual={(text) =>
            saveManualRefs([
              ...manualRefs,
              { id: `man-${Date.now().toString(36)}`, text },
            ])
          }
          onRemoveManual={(id) => saveManualRefs(manualRefs.filter((r) => r.id !== id))}
          onOpenRef={(id) => {
            setEvidenceRefId(id);
            setMobilePanel(true);
          }}
        />
      )}
      {tab === "parafrase" && <ParafraseTool />}
      {tab === "revisi" && <RevisiTab project={project} />}
      {tab === "ppt" && <PptTab project={project} />}
    </div>
  );

  return (
    <div className="wrap py-6 lg:py-8">
      {/* Bilah atas proyek */}
      <div className="flex flex-col gap-4 rounded-2xl border border-line bg-white p-4 shadow-card sm:p-5">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <Link
              href="/ruang-kerja"
              className="inline-flex items-center gap-1 text-xs font-semibold text-ink-3 hover:text-clay-600"
            >
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                <path d="M7.5 2.5L4 6l3.5 3.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              Semua proyek
            </Link>
            {editingTitle ? (
              <div className="mt-1 flex gap-2">
                <input
                  value={titleDraft}
                  onChange={(e) => setTitleDraft(e.target.value)}
                  aria-label="Judul proyek"
                  className="w-full min-w-0 rounded-lg border border-clay-300 bg-paper/40 px-2.5 py-1.5 font-display text-lg font-semibold text-ink outline-none focus:border-clay-500"
                />
                <button
                  type="button"
                  onClick={() => {
                    if (titleDraft.trim().length >= 4) {
                      updateProject(project.id, (p) => ({ ...p, title: titleDraft.trim() }));
                    }
                    setEditingTitle(false);
                  }}
                  className="rounded-full bg-clay-500 px-3 py-1 text-xs font-semibold text-white"
                >
                  Simpan
                </button>
              </div>
            ) : (
              <div className="mt-1 flex items-start gap-2">
                <h1 className="font-display text-xl font-semibold leading-snug text-ink sm:text-2xl">
                  {project.title}
                </h1>
                <button
                  type="button"
                  onClick={() => {
                    setTitleDraft(project.title);
                    setEditingTitle(true);
                  }}
                  aria-label="Ubah judul proyek"
                  className="mt-1 shrink-0 rounded-full border border-line bg-paper px-2.5 py-1 text-[0.68rem] font-semibold text-ink-3 hover:border-ink/25"
                >
                  Ubah
                </button>
              </div>
            )}
            <div className="mt-2 flex flex-wrap items-center gap-2 text-xs text-ink-2">
              <select
                value={project.type}
                onChange={(e) => setProjectType(project.id, e.target.value as ProjectType)}
                aria-label="Jenis karya"
                className="rounded-full border border-line bg-paper px-2.5 py-1 text-xs font-semibold text-ink-2"
              >
                {(Object.keys(PROJECT_TYPE_META) as ProjectType[]).map((t) => (
                  <option key={t} value={t}>
                    {PROJECT_TYPE_META[t].label}
                  </option>
                ))}
              </select>
              {project.campus && <span className="text-ink-3">{project.campus}</span>}
              <span className="text-ink-3">·</span>
              <span>{totalWords.toLocaleString("id-ID")} kata</span>
              <span className="text-ink-3">·</span>
              <span>{totalCitations} sitasi</span>
              {credits && (
                <>
                  <span className="text-ink-3">·</span>
                  <span title="Kredit demo dipotong oleh aksi bertanda biaya; ekspor dan referensi manual gratis.">
                    Kredit demo: {credits.remaining}
                  </span>
                </>
              )}
            </div>
          </div>

          <div className="hidden shrink-0 items-center gap-2 sm:flex">
            <button
              type="button"
              onClick={exportDocx}
              className="inline-flex items-center gap-1.5 rounded-full bg-ink px-4 py-2 text-xs font-semibold text-paper transition hover:bg-ink-2"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M12 3v12m0 0l-4-4m4 4l4-4M5 19h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              Ekspor Word
            </button>
            <button
              type="button"
              onClick={exportTxt}
              className="rounded-full border border-line bg-white px-3.5 py-2 text-xs font-semibold text-ink-2 hover:border-ink/25"
            >
              .txt
            </button>
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between text-[0.7rem] font-semibold text-ink-3">
            <span>Kemajuan proyek</span>
            <span>{progress}%</span>
          </div>
          <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-paper-3">
            <div
              className="h-full rounded-full bg-moss-500 transition-all"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* Tab — di layar sempit deretan ini bisa digeser ke samping */}
        <div className="relative">
          <div
            className="-mx-1 flex gap-1.5 overflow-x-auto px-1 pb-1 no-scrollbar"
            role="tablist"
            aria-label="Alat ruang kerja"
          >
            {TABS.map((t) => {
              const active = tab === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  title={t.hint}
                  onClick={() => setTab(t.id)}
                  className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                    active
                      ? "bg-clay-500 text-white"
                      : "bg-paper-2 text-ink-2 hover:bg-paper-3"
                  }`}
                >
                  {t.label}
                </button>
              );
            })}
          </div>
          <div
            className="pointer-events-none absolute inset-y-0 right-0 w-8 bg-gradient-to-l from-white to-transparent lg:hidden"
            aria-hidden="true"
          />
        </div>
      </div>

      {/* Tata letak utama */}
      <div className="mt-5 grid gap-5 lg:grid-cols-[220px_minmax(0,1fr)_300px]">
        {/* Sidebar bab (desktop) */}
        <div className="hidden lg:block">
          <div className="sticky top-20 space-y-4">
            <div className="rounded-2xl border border-line bg-white p-3">
              <p className="px-1 pb-2 text-[0.68rem] font-semibold uppercase tracking-wider text-ink-3">
                Bab
              </p>
              {sidebarChapterList}
            </div>
            <div className="rounded-2xl border border-line bg-white p-3.5">
              <p className="text-[0.68rem] font-semibold uppercase tracking-wider text-ink-3">
                Verifikasi cepat
              </p>
              {issues.length === 0 ? (
                <p className="mt-1.5 text-xs leading-relaxed text-moss-700">
                  Tidak ada temuan. Tetap baca ulang dengan kritis.
                </p>
              ) : (
                <>
                  <p className="mt-1.5 text-xs leading-relaxed text-ink-2">
                    {issues.length} hal ditandai di proyek ini:
                  </p>
                  <ul className="mt-2 space-y-2">
                    {issues.slice(0, 4).map((it) => (
                      <li key={it.id} className="text-[0.72rem] leading-snug">
                        <button
                          type="button"
                          onClick={() => it.refId && handleOpenCitation(it.refId)}
                          className={`text-left font-semibold ${
                            it.kind === "missing"
                              ? "text-clay-700"
                              : it.kind === "review"
                                ? "text-gold-600"
                                : "text-ink-2"
                          }`}
                        >
                          {it.title}
                        </button>
                        <p className="text-ink-3">{it.blockHeading}</p>
                      </li>
                    ))}
                  </ul>
                  {issues.length > 4 && (
                    <p className="mt-2 text-[0.7rem] text-ink-3">
                      +{issues.length - 4} lainnya. Perbaiki satu per satu di editor.
                    </p>
                  )}
                </>
              )}
            </div>
          </div>
        </div>

        {/* Panel utama */}
        <div className="min-w-0">
          {/* Navigasi mobile */}
          <div className="mb-3 flex items-center gap-2 lg:hidden">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-full border border-line bg-white px-3.5 py-2 text-xs font-semibold text-ink-2"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M4 7h16M4 12h16M4 17h10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
              Bab
            </button>
            <button
              type="button"
              onClick={() => setMobilePanel(true)}
              className="inline-flex items-center gap-1.5 rounded-full border border-line bg-white px-3.5 py-2 text-xs font-semibold text-ink-2"
            >
              Bukti &amp; catatan
            </button>
            <button
              type="button"
              onClick={exportDocx}
              className="ml-auto rounded-full bg-ink px-3.5 py-2 text-xs font-semibold text-paper"
            >
              Ekspor Word
            </button>
          </div>

          {tabPanel}
        </div>

        {/* Panel bukti (desktop) */}
        <div className="hidden lg:block">
          <div className="sticky top-20 space-y-4">
            {evidenceRefId ? (
              <EvidencePanel refId={evidenceRefId} onClose={() => setEvidenceRefId(null)} />
            ) : (
              <div className="rounded-2xl border border-dashed border-line bg-white/60 p-5">
                <p className="text-[0.68rem] font-semibold uppercase tracking-wider text-ink-3">
                  Bukti sitasi
                </p>
                <p className="mt-2 text-sm leading-relaxed text-ink-3">
                  Klik sitasi hijau di teks untuk melihat bukti referensinya: judul, penulis, DOI,
                  status pengecekan, dan catatan batasan.
                </p>
              </div>
            )}

            <div className="rounded-2xl border border-line bg-white p-4">
              <p className="text-[0.68rem] font-semibold uppercase tracking-wider text-ink-3">
                Cara jujur memakai Risetra
              </p>
              <ul className="mt-2 space-y-2 text-xs leading-relaxed text-ink-2">
                <li>1. Baca dan pahami setiap draf sebelum kamu pakai.</li>
                <li>2. Buka tautan DOI untuk memastikan kutipanmu sesuai isi aslinya.</li>
                <li>3. Tulis ulang dengan bahasamu; jangan tempel mentah-mentah.</li>
                <li>4. Tanyakan ke pembimbing bila ada yang meragukan.</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Laci sidebar mobile */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="Daftar bab">
          <button
            type="button"
            aria-label="Tutup"
            onClick={() => setSidebarOpen(false)}
            className="absolute inset-0 bg-ink/40"
          />
          <div className="absolute inset-y-0 left-0 w-72 max-w-[85vw] overflow-y-auto bg-paper p-4 shadow-lift">
            <div className="mb-3 flex items-center justify-between">
              <p className="font-display text-lg font-semibold text-ink">Bab</p>
              <button
                type="button"
                onClick={() => setSidebarOpen(false)}
                className="rounded-full border border-line bg-white px-3 py-1 text-xs font-semibold text-ink-2"
              >
                Tutup
              </button>
            </div>
            {sidebarChapterList}
          </div>
        </div>
      )}

      {/* Laci bukti mobile */}
      {mobilePanel && (
        <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="Bukti sitasi dan daftar bab">
          <button
            type="button"
            aria-label="Tutup"
            onClick={() => setMobilePanel(false)}
            className="absolute inset-0 bg-ink/40"
          />
          <div className="absolute inset-x-0 bottom-0 max-h-[80vh] overflow-y-auto rounded-t-3xl bg-paper p-4 shadow-lift">
            <div className="mb-3 flex items-center justify-between">
              <p className="font-display text-lg font-semibold text-ink">
                {evidenceRefId ? "Bukti sitasi" : "Catatan bab"}
              </p>
              <button
                type="button"
                onClick={() => setMobilePanel(false)}
                className="rounded-full border border-line bg-white px-3 py-1 text-xs font-semibold text-ink-2"
              >
                Tutup
              </button>
            </div>
            {evidenceRefId && (
              <EvidencePanel refId={evidenceRefId} onClose={() => setMobilePanel(false)} />
            )}
            <div className="mt-4 rounded-2xl border border-line bg-white p-4">
              <p className="text-[0.68rem] font-semibold uppercase tracking-wider text-ink-3">
                Status bab
              </p>
              <ul className="mt-2 space-y-1.5 text-xs text-ink-2">
                {chapter?.blocks.map((b) => (
                  <li key={b.id} className="flex items-center justify-between gap-2">
                    <span className="truncate">{b.heading}</span>
                    <span className="shrink-0 text-ink-3">{b.body.length ? "ada isi" : "kosong"}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-2 text-[0.7rem] text-ink-3">
                Status bab: {CHAPTER_STATUS_LABEL[chapter?.status ?? "empty"]}
              </p>
            </div>
          </div>
        </div>
      )}

      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 left-1/2 z-50 w-[calc(100%-2rem)] max-w-sm -translate-x-1/2 rounded-2xl border border-line bg-ink px-4 py-3 text-center text-sm text-paper shadow-lift"
        >
          {toast}
        </div>
      )}
    </div>
  );
}

function labelFor(families: string[], year: number): string {
  if (families.length === 0) return `(Tanpa penulis, ${year})`;
  if (families.length === 1) return `(${families[0]}, ${year})`;
  if (families.length === 2) return `(${families[0]} & ${families[1]}, ${year})`;
  return `(${families[0]} dkk., ${year})`;
}
