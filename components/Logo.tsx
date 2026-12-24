import Link from "next/link";

type Props = {
  size?: "sm" | "md";
  /** Tampilkan teks nama di samping ikon. */
  withText?: boolean;
};

/**
 * Logo Risetra: guntingan kertas bertumpuk — tumpukan draf yang makin rapi.
 * Warna: kertas, tinta, dan aksen tanah liat.
 */
export function Logo({ size = "md", withText = true }: Props) {
  const dim = size === "sm" ? 30 : 34;
  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      <svg
        width={dim}
        height={dim}
        viewBox="0 0 40 40"
        fill="none"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect x="2" y="2" width="36" height="36" rx="10" fill="#c2563a" />
        <path
          d="M12 27.5V15.5C12 14.4 12.9 13.5 14 13.5H23.5L28 18V27.5C28 28.6 27.1 29.5 26 29.5H14C12.9 29.5 12 28.6 12 27.5Z"
          fill="#faf7f2"
        />
        <path d="M23.5 13.5V18H28" stroke="#c2563a" strokeWidth="1.6" strokeLinejoin="round" />
        <path
          d="M15.6 21.2H24.4M15.6 24.4H21.6"
          stroke="#c2563a"
          strokeWidth="1.7"
          strokeLinecap="round"
        />
        <circle cx="27.6" cy="12.4" r="3.1" fill="#d8a53a" />
      </svg>
      {withText && (
        <span className="font-display text-[1.45rem] font-semibold tracking-tight text-ink leading-none">
          Risetra
        </span>
      )}
    </span>
  );
}

export function LogoLink() {
  return (
    <Link href="/" aria-label="Risetra — beranda" className="inline-flex items-center">
      <Logo />
    </Link>
  );
}
