import { REFERENCE_BY_ID } from "@/data/references";

/**
 * Menampilkan satu sitasi yang bisa diklik. Setelah diklik, muncul kartu bukti
 * di panel samping (lihat WorkspaceShell). Bila rujukan tidak ditemukan di
 * pustaka, sitasi ditandai merah sebagai "tidak ada di pustaka".
 */
export function CitationChip({
  refId,
  label,
  active,
  onOpen,
}: {
  refId: string;
  label: string;
  active?: boolean;
  onOpen: (refId: string) => void;
}) {
  const ref = REFERENCE_BY_ID[refId];
  const missing = !ref;

  return (
    <button
      type="button"
      onClick={() => onOpen(refId)}
      aria-label={
        missing
          ? `Sitasi ${label} tidak ditemukan di pustaka`
          : `Lihat bukti sitasi ${label}`
      }
      className={`mx-0.5 inline-flex items-baseline gap-1 rounded-md px-1 py-0.5 align-baseline font-medium underline decoration-dotted underline-offset-2 transition ${
        missing
          ? "bg-clay-100 text-clay-700 decoration-clay-500"
          : active
            ? "bg-moss-100 text-moss-700 decoration-moss-500"
            : "bg-moss-50 text-moss-700 decoration-moss-500/70 hover:bg-moss-100"
      }`}
    >
      <span>{label}</span>
      <svg width="10" height="10" viewBox="0 0 12 12" fill="none" aria-hidden="true" className="self-center">
        <path
          d="M4.5 2.5H9.5V7.5M9.5 2.5L2.5 9.5"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </button>
  );
}
