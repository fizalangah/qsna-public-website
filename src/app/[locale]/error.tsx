"use client";

import Link from "next/link";
import { useClientLocale } from "@/lib/client-locale";

export default function LocaleError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const { dictionary, homeHref } = useClientLocale();

  return (
    <section className="mx-auto max-w-3xl px-4 py-24 sm:px-6 lg:px-8">
      <div className="rounded-2xl border border-deep/10 bg-white p-6 sm:p-8">
        <p className="eyebrow">{dictionary.meta.shortName}</p>
        <h1 className="font-display mt-4 text-3xl text-deep sm:text-4xl">{dictionary.common.errorTitle}</h1>
        <p className="mt-4 leading-relaxed text-muted-foreground">{dictionary.common.errorText}</p>
        {error.digest ? (
          <p className="mt-4 text-xs text-muted-foreground">
            {dictionary.common.reference} {error.digest}
          </p>
        ) : null}
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <button
            type="button"
            onClick={reset}
            className="inline-flex h-12 items-center justify-center rounded-full bg-deep px-6 text-sm font-bold text-ivory transition-colors hover:bg-deep-2"
          >
            {dictionary.common.tryAgain}
          </button>
          <Link
            href={homeHref}
            className="inline-flex h-12 items-center justify-center rounded-full border border-deep/15 px-6 text-sm font-semibold text-deep transition-colors hover:bg-deep/5"
          >
            {dictionary.common.notFoundCta}
          </Link>
        </div>
      </div>
    </section>
  );
}
