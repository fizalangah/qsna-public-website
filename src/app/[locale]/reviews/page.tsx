import { CtaBand } from "@/components/sections/cta-band";
import { PageHero } from "@/components/sections/page-hero";
import { SampleBadge } from "@/components/sections/sample-badge";
import { getDictionary } from "@/i18n";
import { localePath } from "@/i18n/config";
import { requireLocale } from "@/lib/locale-params";

export default async function ReviewsPage({ params }: { params: Promise<{ locale: string }> }) {
  const locale = await requireLocale(params);
  const dictionary = getDictionary(locale);

  return (
    <>
      <PageHero eyebrow={dictionary.reviews.eyebrow} title={dictionary.reviews.title} text={dictionary.reviews.text} />

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 rounded-2xl border border-gold/40 bg-gold/10 p-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <SampleBadge dictionary={dictionary} />
            <p className="text-sm font-semibold text-deep">{dictionary.common.reviewNotice}</p>
          </div>
          <p className="text-sm text-muted-foreground">{dictionary.reviews.sampleNotice}</p>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {[0, 1, 2].map((index) => (
            <figure key={index} className="card-lift flex flex-col rounded-2xl border border-deep/10 bg-white p-6">
              <div className="flex items-center justify-between">
                <span className="font-display text-5xl text-gold/60" aria-hidden="true">
                  “
                </span>
                <SampleBadge dictionary={dictionary} compact />
              </div>
              <blockquote className="font-display mt-4 flex-1 text-lg leading-relaxed text-deep">
                {dictionary.reviews.samples[index]}
              </blockquote>
              <figcaption className="mt-6 border-t border-deep/10 pt-4 text-xs text-muted-foreground">
                {dictionary.common.sampleContent}
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <CtaBand
        eyebrow={dictionary.home.finalEyebrow}
        title={dictionary.home.finalTitle}
        text={dictionary.home.finalText}
        primaryHref={localePath(locale, "free-trial")}
        primaryLabel={dictionary.reviews.cta}
        secondaryHref={localePath(locale, "teachers")}
        secondaryLabel={dictionary.nav.faculty}
      />
    </>
  );
}
