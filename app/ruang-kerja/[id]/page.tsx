import type { Metadata } from "next";
import { Suspense } from "react";
import { WorkspaceShell } from "@/components/WorkspaceShell";

export const metadata: Metadata = {
  title: "Ruang Kerja",
  description:
    "Ruang kerja Risetra: proyek risetmu, editor bab per bab, sitasi yang bisa diklik untuk melihat bukti, dan ekspor Word.",
};

/**
 * Dengan Cache Components, `params` harus di-await di dalam <Suspense>
 * agar kerangka halaman tetap bisa diprerender.
 */
export default function ProjectPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <Suspense fallback={<WorkspaceLoading />}>
      <ProjectLoader params={params} />
    </Suspense>
  );
}

async function ProjectLoader({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <WorkspaceShell projectId={id} />;
}

function WorkspaceLoading() {
  return (
    <div className="wrap py-10">
      <div className="h-8 w-2/3 animate-pulse rounded-lg bg-paper-3" />
      <div className="mt-4 h-64 animate-pulse rounded-2xl border border-line bg-white/60" />
    </div>
  );
}
