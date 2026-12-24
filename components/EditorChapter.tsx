"use client";

import { useState } from "react";
import type { Block, Chapter, Project } from "@/data/types";
import { CHAPTER_STATUS_LABEL } from "@/data/types";
import { demoDraft } from "@/lib/demo-draft";
import { useStoredJson, writeStoredJson } from "@/lib/use-storage";
import { DEMO_COST, useCredits } from "@/lib/use-credits";
import { CitationChip } from "./CitationChip";
import { countWords } from "@/lib/format";

type Props = {
  project: Project;
  chapter: Chapter;
  activeBlockId: string | null;
  activeRefId: string | null;
  onSelectBlock: (blockId: string) => void;
  onOpenCitation: (refId: string) => void;
  onChangeBody: (chapterId: string, blockId: string, body: string[]) => void;
  onAddBlock: (chapterId: string, heading: string) => void;
  onRemoveBlock: (chapterId: string, blockId: string) => void;
  onSetStatus: (chapterId: string, status: Chapter["status"]) => void;
};

function BlockCard({
  project,
  chapter,
  block,
  active,
  activeRefId,
  onSelect,
  onOpenCitation,
  onChangeBody,
  onRemove,
}: {
  project: Project;
  chapter: Chapter;
  block: Block;
  active: boolean;
  activeRefId: string | null;
  onSelect: () => void;
  onOpenCitation: (refId: string) => void;
  onChangeBody: (body: string[]) => void;
  onRemove: () => void;
}) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(block.body.join("\n\n"));
  const [asking, setAsking] = useState(false);
  const [confirmRemove, setConfirmRemove] = useState(false);

  // Kunci demo per (proyek, blok) di sessionStorage agar tetap terkunci walau
  // pengguna pindah bab. Dibaca lewat useSyncExternalStore, tanpa setState di effect.
  const [noCredit, setNoCredit] = useState(false);

  const demoKey = `risetra.demo.${project.id}:${chapter.id}:${block.id}`;
  const demoUsed = useStoredJson<number>("session", demoKey, 0, 0) === 1;
  const { credits, spend } = useCredits();

  function markDemoUsed() {
    writeStoredJson<number>("session", demoKey, 1);
  }

  function startEdit() {
    setDraft(block.body.join("\n\n"));
    setEditing(true);
  }

  function saveEdit() {
    const paras = draft
      .split(/\n\s*\n|\n/)
      .map((p) => p.trim())
      .filter(Boolean);
    onChangeBody(paras);
    setEditing(false);
  }

  function generate() {
    if (demoUsed) return;
    if (!spend(DEMO_COST.draf)) {
      setNoCredit(true);
      return;
    }
    setNoCredit(false);
    setAsking(true);
    const paras = demoDraft({ project, chapter, blockId: block.id });
    setTimeout(() => {
      if (block.body.length === 0) onChangeBody(paras);
      else onChangeBody([...block.body, ...paras.slice(0, 1)]);
      markDemoUsed();
      setAsking(false);
      setEditing(false);
    }, 500);
  }

  const wordCount = block.body.reduce((n, p) => n + countWords(p), 0);

  return (
    <article
      id={`blok-${block.id}`}
      onClick={onSelect}
      className={`rounded-2xl border bg-white p-5 transition sm:p-6 ${
        active ? "border-clay-400 shadow-card ring-2 ring-clay-100" : "border-line"
      }`}
    >
      <header className="flex flex-wrap items-start justify-between gap-2">
        <div className="min-w-0">
          <h3 className="font-display text-[1.2rem] font-semibold leading-snug text-ink">
            {block.heading}
          </h3>
          <p className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-ink-3">
            <span
              className={`rounded-full px-2 py-0.5 font-semibold ${
                block.origin === "user" ? "bg-paper-2 text-ink-2" : "bg-clay-50 text-clay-700"
              }`}
            >
              {block.origin === "user" ? "Ditulismu" : "Draf Risetra"}
            </span>
            <span>{wordCount} kata</span>
          </p>
        </div>
        <div className="flex shrink-0 items-center gap-1.5">
          {!editing && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                startEdit();
              }}
              className="rounded-full border border-line bg-paper px-3 py-1 text-xs font-semibold text-ink-2 hover:border-ink/25"
            >
              Sunting
            </button>
          )}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setConfirmRemove(true);
            }}
            aria-label={`Hapus sub-bab ${block.heading}`}
            className="grid h-7 w-7 place-items-center rounded-full border border-line bg-paper text-ink-3 hover:border-clay-400 hover:text-clay-600"
          >
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M5 7h14M10 7V5h4v2M7 7l1 12h8l1-12" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>
      </header>

      {confirmRemove && (
        <div className="mt-3 flex flex-wrap items-center gap-2 rounded-xl border border-clay-200 bg-clay-50 px-3 py-2 text-xs text-clay-700">
          Hapus sub-bab ini beserta isinya?
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onRemove();
            }}
            className="rounded-full bg-clay-600 px-3 py-1 font-semibold text-white"
          >
            Ya, hapus
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setConfirmRemove(false);
            }}
            className="rounded-full border border-line bg-white px-3 py-1 font-semibold text-ink-2"
          >
            Batal
          </button>
        </div>
      )}

      <div className="mt-3">
        {editing ? (
          <div onClick={(e) => e.stopPropagation()}>
            <textarea
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              rows={Math.max(5, Math.min(14, draft.split("\n").length + 3))}
              aria-label={`Isi ${block.heading}`}
              className="w-full resize-y rounded-xl border border-clay-300 bg-paper/40 px-3.5 py-3 text-[0.95rem] leading-relaxed text-ink outline-none focus:border-clay-500 focus:bg-white focus:ring-2 focus:ring-clay-100"
            />
            <p className="mt-1 text-xs text-ink-3">
              Pisahkan paragraf dengan baris baru. Tulis dengan bahasamu sendiri.
            </p>
            <div className="mt-2 flex gap-2">
              <button
                type="button"
                onClick={saveEdit}
                className="rounded-full bg-clay-500 px-4 py-1.5 text-xs font-semibold text-white hover:bg-clay-600"
              >
                Simpan
              </button>
              <button
                type="button"
                onClick={() => setEditing(false)}
                className="rounded-full border border-line bg-white px-4 py-1.5 text-xs font-semibold text-ink-2"
              >
                Batal
              </button>
            </div>
          </div>
        ) : block.body.length > 0 ? (
          <div className="prose-riset text-[0.97rem] leading-[1.75] text-ink-2">
            {block.body.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        ) : (
          <div className="rounded-xl border border-dashed border-line bg-paper/50 px-4 py-5 text-sm leading-relaxed text-ink-3">
            <p className="font-medium text-ink-2">Belum ada isi.</p>
            <p className="mt-1">{block.prompt}</p>
          </div>
        )}
      </div>

      {block.citationIds && block.citationIds.length > 0 && (
        <div className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1 border-t border-dashed border-line pt-3">
          <span className="text-[0.82rem] text-ink-3">Sitasi (klik untuk lihat bukti):</span>
          {block.citationIds.map((c, i) => (
            <CitationChip
              key={`${c.refId}-${i}`}
              refId={c.refId}
              label={c.label}
              active={activeRefId === c.refId}
              onOpen={onOpenCitation}
            />
          ))}
        </div>
      )}

      {block.caution && (
        <p className="mt-3 rounded-xl border border-gold-400/50 bg-gold-100/60 px-3.5 py-2.5 text-xs leading-relaxed text-gold-600">
          <span className="font-semibold">Catatan jujur: </span>
          {block.caution}
        </p>
      )}

      {!editing && (
        <div className="mt-4 flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              generate();
            }}
            disabled={demoUsed || asking}
            title={
              demoUsed
                ? "Sudah dipakai sekali untuk sub-bab ini (batas demo)"
                : `Susun draf contoh (demo tanpa AI sungguhan) — ${DEMO_COST.draf} kredit`
            }
            className="rounded-full border border-clay-200 bg-clay-50 px-3.5 py-1.5 text-xs font-semibold text-clay-700 transition hover:bg-clay-100 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {asking ? (
              <span className="inline-flex items-center gap-1.5">
                Menyusun
                <span className="dot-pulse">•</span>
                <span className="dot-pulse [animation-delay:150ms]">•</span>
                <span className="dot-pulse [animation-delay:300ms]">•</span>
              </span>
            ) : demoUsed ? (
              "Sudah dibuat sekali (demo)"
            ) : (
              `Susun draf contoh (demo) · ${DEMO_COST.draf} kredit`
            )}
          </button>
          {!block.body.length && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                startEdit();
              }}
              className="rounded-full border border-line bg-white px-3.5 py-1.5 text-xs font-semibold text-ink-2 hover:border-ink/25"
            >
              Tulis sendiri
            </button>
          )}
        </div>
      )}
      {noCredit && (
        <p className="mt-2 rounded-xl border border-gold-400/50 bg-gold-100/60 px-3.5 py-2.5 text-xs leading-relaxed text-gold-600">
          Kredit demo tidak cukup untuk aksi ini (butuh {DEMO_COST.draf}, sisa {credits.remaining}).
          Kamu tetap bisa menulis sendiri di blok ini.
        </p>
      )}
    </article>
  );
}

export function EditorChapter({
  project,
  chapter,
  activeBlockId,
  activeRefId,
  onSelectBlock,
  onOpenCitation,
  onChangeBody,
  onAddBlock,
  onRemoveBlock,
  onSetStatus,
}: Props) {
  const [newHeading, setNewHeading] = useState("");

  function addSub() {
    if (newHeading.trim().length < 3) return;
    onAddBlock(chapter.id, newHeading.trim());
    setNewHeading("");
  }

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line pb-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-clay-600">
            {chapter.number}
          </p>
          <h2 className="mt-0.5 font-display text-2xl font-semibold text-ink sm:text-[1.7rem]">
            {chapter.title}
          </h2>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs text-ink-3">Status bab:</span>
          <select
            value={chapter.status}
            onChange={(e) => onSetStatus(chapter.id, e.target.value as Chapter["status"])}
            aria-label="Status bab"
            className={`rounded-full border px-3 py-1.5 text-xs font-semibold ${
              chapter.status === "reviewed"
                ? "border-moss-200 bg-moss-50 text-moss-700"
                : chapter.status === "needs_review"
                  ? "border-gold-400/60 bg-gold-100/70 text-gold-600"
                  : "border-line bg-white text-ink-2"
            }`}
          >
            {(["empty", "draft", "needs_review", "reviewed"] as const).map((s) => (
              <option key={s} value={s}>
                {CHAPTER_STATUS_LABEL[s]}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="mt-5 space-y-4">
        {chapter.blocks.map((block) => (
          <BlockCard
            key={block.id}
            project={project}
            chapter={chapter}
            block={block}
            active={activeBlockId === block.id}
            activeRefId={activeRefId}
            onSelect={() => onSelectBlock(block.id)}
            onOpenCitation={onOpenCitation}
            onChangeBody={(body) => onChangeBody(chapter.id, block.id, body)}
            onRemove={() => onRemoveBlock(chapter.id, block.id)}
          />
        ))}
      </div>

      <div className="mt-5 flex flex-col gap-2 rounded-2xl border border-dashed border-line bg-white/50 p-4 sm:flex-row sm:items-center">
        <label htmlFor="sub-bab-baru" className="sr-only">
          Judul sub-bab baru
        </label>
        <input
          id="sub-bab-baru"
          value={newHeading}
          onChange={(e) => setNewHeading(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              addSub();
            }
          }}
          placeholder="Tambah sub-bab baru, mis. 1.5 Definisi operasional"
          className="flex-1 rounded-xl border border-line bg-white px-3.5 py-2.5 text-sm outline-none placeholder:text-ink-3 focus:border-clay-400 focus:ring-2 focus:ring-clay-100"
        />
        <button
          type="button"
          onClick={addSub}
          disabled={newHeading.trim().length < 3}
          className="rounded-full border border-ink/15 bg-white px-4 py-2.5 text-sm font-semibold text-ink hover:border-ink/30 disabled:opacity-40"
        >
          Tambah sub-bab
        </button>
      </div>
    </div>
  );
}
