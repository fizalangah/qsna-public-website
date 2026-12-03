import { CheckIcon } from "lucide-react";
import { CtaBand } from "@/components/sections/cta-band";
import { PageHero } from "@/components/sections/page-hero";
import { SectionHeading } from "@/components/sections/section-heading";
import { getDictionary } from "@/i18n";
import { localePath } from "@/i18n/config";
import { requireLocale } from "@/lib/locale-params";

export default async function PricingPage({ params }: { params: Promise<{ locale: string }> }) {
  const locale = await requireLocale(params);
  const dictionary = getDictionary(locale);

  return (
    <>
      <PageHero eyebrow={dictionary.pricing.eyebrow} title={dictionary.pricing.title} text={dictionary.pricing.text} />

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div className="rounded-2xl border border-deep/10 bg-white p-6 sm:p-8">
            <p className="eyebrow">{dictionary.nav.pricing}</p>
            <h2 className="font-display mt-3 text-3xl leading-tight text-deep sm:text-4xl">
              {dictionary.pricing.noPricesTitle}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">{dictionary.pricing.noPricesText}</p>
          </div>
          <div className="surface-mid rounded-2xl border border-deep/10 p-6 sm:p-8">
            <div className="gold-rule mb-6 w-20" aria-hidden="true" />
            <p className="font-display text-2xl leading-snug text-deep">{dictionary.pricing.note}</p>
          </div>
        </div>
      </section>

      <section className="border-y border-deep/10 bg-[#F1ECE1]">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <SectionHeading eyebrow={dictionary.nav.pricing} title={dictionary.pricing.includesTitle} />
          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            {dictionary.pricing.includes.map((item) => (
              <div key={item} className="rounded-2xl border border-deep/10 bg-white p-6">
                <span className="flex size-8 items-center justify-center rounded-full bg-gold/15" aria-hidden="true">
                  <CheckIcon className="size-4 text-gold" />
                </span>
                <p className="font-display mt-4 text-lg text-deep">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        eyebrow={dictionary.home.finalEyebrow}
        title={dictionary.home.finalTitle}
        text={dictionary.home.finalText}
        primaryHref={localePath(locale, "contact")}
        primaryLabel={dictionary.pricing.cta}
        secondaryHref={localePath(locale, "free-trial")}
        secondaryLabel={dictionary.home.finalCta}
      />
    </>
  );
}
