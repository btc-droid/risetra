"use client";

import { useCallback, useMemo } from "react";
import {
  CHAPTER_TEMPLATES,
  SAMPLE_PROJECTS,
  buildEmptyProject,
  chapterSkeleton,
  imradSkeleton,
  templatesFor,
} from "@/data/projects";
import type { Chapter, Project } from "@/data/types";
import { readStoredJson, useHydrated, useStoredJson, writeStoredJson } from "./use-storage";

const STORAGE_KEY = "risetra.projects.v1";

/**
 * Proyek contoh dipakai sebagai nilai awal: selama pengguna belum pernah
 * menyimpan apa pun, ruang kerja menampilkan dua proyek contoh ini.
 * Begitu pengguna menghapus semua proyek (array kosong tersimpan),
 * daftar benar-benar kosong.
 */
const FALLBACK_PROJECTS: Project[] = SAMPLE_PROJECTS;

export type NewProjectInput = {
  title: string;
  type: Project["type"];
  campus?: string;
  field?: string;
};

type StoreShape = { projects: Project[] };

/** Terima format baru ({ projects }) maupun format lama (array langsung). */
function normalizeStore(value: unknown): Project[] {
  if (Array.isArray(value)) return value as Project[];
  if (value && typeof value === "object") {
    const candidate = (value as Partial<StoreShape>).projects;
    if (Array.isArray(candidate)) return candidate;
  }
  return FALLBACK_PROJECTS;
}

function readProjects(): Project[] {
  return normalizeStore(readStoredJson<unknown>("local", STORAGE_KEY, FALLBACK_PROJECTS));
}

function writeProjects(projects: Project[]) {
  writeStoredJson<StoreShape>("local", STORAGE_KEY, { projects });
}

export function useProjects() {
  const hydrated = useHydrated();
  const stored = useStoredJson<unknown>("local", STORAGE_KEY, FALLBACK_PROJECTS, FALLBACK_PROJECTS);
  const projects = useMemo(() => normalizeStore(stored), [stored]);

  const persist = useCallback((updater: (prev: Project[]) => Project[]) => {
    writeProjects(updater(readProjects()));
  }, []);

  const updateProject = useCallback(
    (id: string, updater: (p: Project) => Project) => {
      persist((prev) =>
        prev.map((p) => (p.id === id ? { ...updater(p), updatedAt: "Baru saja" } : p)),
      );
    },
    [persist],
  );

  const createProject = useCallback(
    (input: NewProjectInput): Project => {
      const id = `proyek-${Date.now().toString(36)}-${Math.floor(Math.random() * 1e4).toString(36)}`;
      const project = buildEmptyProject({
        id,
        title: input.title.trim() || "Proyek tanpa judul",
        type: input.type,
        campus: input.campus?.trim() || undefined,
        field: input.field?.trim() || undefined,
        now: new Date().toISOString(),
      });
      persist((prev) => [project, ...prev]);
      return project;
    },
    [persist],
  );

  /** Perbarui satu blok isi di dalam bab. */
  const updateBlock = useCallback(
    (
      projectId: string,
      chapterId: string,
      blockId: string,
      updater: (block: Chapter["blocks"][number]) => Chapter["blocks"][number],
    ) => {
      updateProject(projectId, (p) => ({
        ...p,
        chapters: p.chapters.map((ch) =>
          ch.id !== chapterId
            ? ch
            : {
                ...ch,
                status: ch.status === "empty" ? "draft" : ch.status,
                blocks: ch.blocks.map((b) => (b.id === blockId ? updater(b) : b)),
              },
        ),
      }));
    },
    [updateProject],
  );

  const setChapterStatus = useCallback(
    (projectId: string, chapterId: string, status: Chapter["status"]) => {
      updateProject(projectId, (p) => ({
        ...p,
        chapters: p.chapters.map((ch) => (ch.id === chapterId ? { ...ch, status } : ch)),
      }));
    },
    [updateProject],
  );

  const addBlock = useCallback(
    (projectId: string, chapterId: string, heading: string) => {
      updateProject(projectId, (p) => ({
        ...p,
        chapters: p.chapters.map((ch) =>
          ch.id !== chapterId
            ? ch
            : {
                ...ch,
                status: ch.status === "empty" ? "draft" : ch.status,
                blocks: [
                  ...ch.blocks,
                  {
                    id: `blok-${Date.now().toString(36)}`,
                    heading,
                    prompt: "Tulis isi sub-bab ini, atau minta Risetra menyusun draf awal.",
                    origin: "user",
                    body: [],
                  },
                ],
              },
        ),
      }));
    },
    [updateProject],
  );

  const removeBlock = useCallback(
    (projectId: string, chapterId: string, blockId: string) => {
      updateProject(projectId, (p) => ({
        ...p,
        chapters: p.chapters.map((ch) =>
          ch.id !== chapterId ? ch : { ...ch, blocks: ch.blocks.filter((b) => b.id !== blockId) },
        ),
      }));
    },
    [updateProject],
  );

  const deleteProject = useCallback(
    (id: string) => {
      persist((prev) => prev.filter((p) => p.id !== id));
    },
    [persist],
  );

  const setProjectType = useCallback(
    (projectId: string, type: Project["type"]) => {
      updateProject(projectId, (p) => {
        const templates = templatesFor(type);
        const isArticle = type === "sinta" || type === "scopus";
        const existing = new Map(p.chapters.map((c) => [c.id, c]));
        const hasContent = [...existing.values()].some(
          (c) => c.status !== "empty" || c.blocks.some((b) => b.body.length > 0),
        );

        if (!hasContent) {
          // Proyek masih kosong: ganti seluruh kerangka mengikuti jenis baru.
          return {
            ...p,
            type,
            chapters: templates.map((t) => (isArticle ? imradSkeleton(t) : chapterSkeleton(t))),
          };
        }

        // Sudah ada isi: pertahankan bab lama, tambahkan bab baru yang belum ada.
        const merged = templates.map((t) => {
          const found = existing.get(t.id);
          if (found) return found;
          return isArticle ? imradSkeleton(t) : chapterSkeleton(t);
        });
        return { ...p, type, chapters: merged };
      });
    },
    [updateProject],
  );

  /** Tambah bab kosong sesuai templat (dipakai untuk proyek format lama). */
  const syncChapters = useCallback(
    (id: string) => {
      updateProject(id, (p) => {
        const templates = templatesFor(p.type);
        const isArticle = p.type === "sinta" || p.type === "scopus";
        const existing = new Map(p.chapters.map((c) => [c.id, c]));
        const missing = templates.filter((t) => !existing.has(t.id));
        if (missing.length === 0) return p;
        return {
          ...p,
          chapters: [
            ...templates
              .filter((t) => existing.has(t.id))
              .map((t) => existing.get(t.id)!),
            ...missing.map((t) => (isArticle ? imradSkeleton(t) : chapterSkeleton(t))),
          ],
        };
      });
    },
    [updateProject],
  );

  const resetDemo = useCallback(() => {
    writeProjects(FALLBACK_PROJECTS);
  }, []);

  const sorted = useMemo(() => {
    return [...projects].sort((a, b) => {
      const ta = Date.parse(a.createdAt) || 0;
      const tb = Date.parse(b.createdAt) || 0;
      return tb - ta;
    });
  }, [projects]);

  return {
    projects: sorted,
    loading: !hydrated,
    createProject,
    updateProject,
    updateBlock,
    setChapterStatus,
    addBlock,
    removeBlock,
    deleteProject,
    setProjectType,
    syncChapters,
    resetDemo,
    chapterTemplates: CHAPTER_TEMPLATES,
    chapterSkeleton,
  };
}
