"use client";

import Link from "next/link";
import { ArrowRightIcon } from "lucide-react";
import { PageHero } from "@/components/sections/page-hero";
import { useClientLocale } from "@/lib/client-locale";

export default function LocaleNotFound() {
  const { dictionary, homeHref } = useClientLocale();

  return (
    <>
      <PageHero
        eyebrow={dictionary.meta.shortName}
        title={dictionary.common.notFoundTitle}
        text={dictionary.common.notFoundText}
      />

      <section className="mx-auto max-w-3xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-deep/10 bg-white p-6 sm:p-8">
          <div className="gold-rule mb-6 w-20" aria-hidden="true" />
          <Link
            href={homeHref}
            className="inline-flex h-12 items-center justify-center rounded-full bg-deep px-6 text-sm font-bold text-ivory transition-colors hover:bg-deep-2"
          >
            {dictionary.common.notFoundCta}
            <ArrowRightIcon className="ms-2 size-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </>
  );
}
