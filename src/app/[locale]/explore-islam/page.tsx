import Link from "next/link";
import { ArrowRightIcon } from "lucide-react";
import { CtaBand } from "@/components/sections/cta-band";
import { PageHero } from "@/components/sections/page-hero";
import { SectionHeading } from "@/components/sections/section-heading";
import { getDictionary } from "@/i18n";
import { localePath } from "@/i18n/config";
import { requireLocale } from "@/lib/locale-params";

export default async function ExploreIslamPage({ params }: { params: Promise<{ locale: string }> }) {
  const locale = await requireLocale(params);
  const dictionary = getDictionary(locale);

  return (
    <>
      <PageHero eyebrow={dictionary.explore.eyebrowAlt} title={dictionary.explore.title} text={dictionary.explore.text} />

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={dictionary.explore.eyebrow}
          title={dictionary.explore.topicsTitle}
          text={dictionary.explore.topicsText}
        />
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {dictionary.explore.topics.map((topic, index) => (
            <article key={topic} className="card-lift rounded-2xl border border-deep/10 bg-white p-6">
              <span className="font-display text-3xl text-gold/60" aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h2 className="font-display mt-4 text-xl text-deep">{topic}</h2>
              <div className="gold-rule mt-5 w-12" aria-hidden="true" />
            </article>
          ))}
        </div>
      </section>

      <section className="relative overflow-hidden surface-deep">
        <div className="geometric-bg pointer-events-none absolute inset-0 opacity-30" aria-hidden="true" />
        <div className="relative mx-auto max-w-5xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="eyebrow text-gold">{dictionary.nav.learningPaths}</p>
              <p className="font-display mt-3 text-2xl text-ivory">{dictionary.explore.note}</p>
            </div>
            <Link
              href={localePath(locale, "learning-paths")}
              className="inline-flex h-12 shrink-0 items-center justify-center rounded-full border border-white/25 px-6 text-sm font-semibold text-ivory transition-colors hover:bg-white/10"
            >
              {dictionary.nav.learningPaths}
              <ArrowRightIcon className="ms-2 size-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <CtaBand
        eyebrow={dictionary.explore.eyebrow}
        title={dictionary.home.finalTitle}
        text={dictionary.home.finalText}
        primaryHref={localePath(locale, "free-trial")}
        primaryLabel={dictionary.explore.cta}
        secondaryHref={`${localePath(locale, "courses")}?level=beginner`}
        secondaryLabel={`${dictionary.nav.allCourses} · ${dictionary.common.beginner}`}
      />
    </>
  );
}
