import Link from "next/link";

type CtaBandProps = {
  eyebrow: string;
  title: string;
  text: string;
  primaryHref: string;
  primaryLabel: string;
  secondaryHref?: string;
  secondaryLabel?: string;
};

export function CtaBand({
  eyebrow,
  title,
  text,
  primaryHref,
  primaryLabel,
  secondaryHref,
  secondaryLabel,
}: CtaBandProps) {
  return (
    <section className="relative overflow-hidden surface-deep">
      <div className="geometric-bg pointer-events-none absolute inset-0 opacity-35" aria-hidden="true" />
      <div className="relative mx-auto flex max-w-5xl flex-col items-start gap-8 px-4 py-14 sm:px-6 md:flex-row md:items-center md:justify-between lg:py-16">
        <div className="max-w-2xl">
          <p className="eyebrow text-gold">{eyebrow}</p>
          <h2 className="font-display mt-3 text-3xl text-ivory sm:text-4xl">{title}</h2>
          <p className="mt-4 text-ivory/70">{text}</p>
        </div>
        <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
          <Link
            href={primaryHref}
            className="inline-flex h-12 items-center justify-center rounded-full bg-gold px-6 text-sm font-bold text-deep-2 transition-colors hover:bg-[#c49a52]"
          >
            {primaryLabel}
          </Link>
          {secondaryHref && secondaryLabel && (
            <Link
              href={secondaryHref}
              className="inline-flex h-12 items-center justify-center rounded-full border border-white/25 px-6 text-sm font-semibold text-ivory transition-colors hover:bg-white/10"
            >
              {secondaryLabel}
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}
