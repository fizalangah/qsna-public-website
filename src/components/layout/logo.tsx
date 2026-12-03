import Link from "next/link";
import type { Locale } from "@/i18n/config";
import { localePath } from "@/i18n/config";

type LogoProps = {
  locale: Locale;
  label: string;
  compact?: boolean;
  responsive?: boolean;
  invert?: boolean;
};

export function Logo({ locale, label, compact = false, responsive = false, invert = false }: LogoProps) {
  const badgeSize = compact ? "size-10" : responsive ? "size-10 sm:size-12" : "size-12";
  const markSize = compact ? "size-7" : responsive ? "size-7 sm:size-8" : "size-8";

  return (
    <Link
      href={localePath(locale)}
      className="group inline-flex items-center gap-3 rounded-xl outline-none focus-visible:ring-2 focus-visible:ring-gold"
      aria-label={label}
    >
      <span
        className={`relative grid shrink-0 place-items-center rounded-[14px] border border-gold/45 bg-gradient-to-br from-deep/90 via-deep/70 to-deep/40 shadow-[0_14px_34px_-16px_rgba(7,25,20,0.95)] transition-transform duration-300 group-hover:-translate-y-0.5 ${badgeSize}`}
      >
        <svg
          viewBox="0 0 48 48"
          className={markSize}
          aria-hidden="true"
          focusable="false"
        >
          <path
            d="M24 3.5 41 12v18.5L24 44.5 7 30.5V12L24 3.5Z"
            fill="none"
            stroke={invert ? "#F7F4EC" : "#174C3A"}
            strokeWidth={invert ? 2.4 : 1.6}
          />
          <path
            d="M24 12.5c-4.2-3.2-9.4-3.8-14-2.1v17.8c4.6-1.7 9.8-1.1 14 2.1 4.2-3.2 9.4-3.8 14-2.1V10.4c-4.6-1.7-9.8-1.1-14 2.1Z"
            fill={invert ? "#174C3A" : "#174C3A"}
            opacity={invert ? "0.95" : "1"}
          />
          <path
            d="M24 12.5v17.8"
            stroke="#B18A43"
            strokeWidth="1.8"
          />
          <path
            d="M14 17.5c2.6-.4 5.2.1 7.2 1.6M14 22c2.6-.4 5.2.1 7.2 1.6M34 17.5c-2.6-.4-5.2.1-7.2 1.6M34 22c-2.6-.4-5.2.1 7.2 1.6"
            stroke="#F7F4EC"
            strokeWidth={invert ? 1.6 : 1.1}
            strokeLinecap="round"
            opacity="0.85"
          />
          <circle cx="24" cy="7.5" r="1.6" fill="#B18A43" />
        </svg>
      </span>
      {!compact && (
        <span className={`flex-col leading-tight ${responsive ? "hidden sm:flex" : "flex"}`}>
          <span
            className={`font-display text-[1.35rem] font-extrabold tracking-[0.1em] ${invert ? "text-ivory" : "text-deep"}`}
          >
            QSNA
          </span>
          <span
            className={`mt-0.5 text-[0.6rem] font-semibold tracking-[0.18em] uppercase ${invert ? "text-[#9a7638]" : "text-muted-foreground"}`}
          >
            Quran &amp; Sunnah Nexus
          </span>
        </span>
      )}
    </Link>
  );
}
