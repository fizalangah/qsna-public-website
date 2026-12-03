import type { Dictionary } from "@/i18n";

export function SampleBadge({ dictionary, compact = false }: { dictionary: Dictionary; compact?: boolean }) {
  return (
    <span
      className={`inline-flex items-center rounded-full border border-gold/40 bg-gold/10 font-bold tracking-wide text-deep uppercase ${
        compact ? "px-2 py-0.5 text-[0.58rem]" : "px-2.5 py-1 text-[0.65rem]"
      }`}
    >
      {dictionary.a11y.sampleBadge}
    </span>
  );
}
