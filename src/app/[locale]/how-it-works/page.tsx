import Link from "next/link";
import { ArrowRightIcon, CheckIcon } from "lucide-react";
import { CtaBand } from "@/components/sections/cta-band";
import { PageHero } from "@/components/sections/page-hero";
import { getDictionary } from "@/i18n";
import { localePath } from "@/i18n/config";
import { requireLocale } from "@/lib/locale-params";

export default async function HowItWorksPage({ params }: { params: Promise<{ locale: string }> }) {
  const locale = await requireLocale(params);
  const dictionary = getDictionary(locale);

  const highlights = [
    dictionary.common.oneToOne,
    dictionary.common.group,
    dictionary.common.flexible,
    dictionary.common.childrenAndAdults,
  ];

  return (
    <>
      <PageHero eyebrow={dictionary.how.eyebrow} title={dictionary.how.title} text={dictionary.how.text} />

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-5">
          {dictionary.how.steps.map((step, index) => (
            <article key={step.title} className="rounded-2xl border border-deep/10 bg-white p-6">
              <span className="font-display text-4xl text-gold/60" aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h2 className="font-display mt-5 text-xl text-deep">{step.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{step.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="border-y border-deep/10 bg-[#F1ECE1]">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-20 sm:px-6 lg:grid-cols-2 lg:items-center lg:px-8">
          <div>
            <p className="eyebrow">{dictionary.home.journeyEyebrow}</p>
            <h2 className="font-display mt-3 text-3xl leading-tight text-deep sm:text-4xl">
              {dictionary.home.journeyTitle}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">{dictionary.home.journeyText}</p>
          </div>
          <div className="rounded-2xl border border-deep/10 bg-white p-6 sm:p-8">
            <div className="gold-rule mb-6 w-20" aria-hidden="true" />
            <ul className="space-y-3">
              {highlights.map((item) => (
                <li key={item} className="flex items-center gap-3 text-sm font-semibold text-deep">
                  <span className="flex size-6 items-center justify-center rounded-full bg-gold/15" aria-hidden="true">
                    <CheckIcon className="size-3.5 text-gold" />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
            <Link
              href={localePath(locale, "learning-paths")}
              className="mt-7 inline-flex items-center gap-1 text-sm font-bold text-deep underline-offset-4 hover:text-mid hover:underline"
            >
              {dictionary.nav.learningPaths}
              <ArrowRightIcon className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <CtaBand
        eyebrow={dictionary.home.finalEyebrow}
        title={dictionary.home.finalTitle}
        text={dictionary.home.finalText}
        primaryHref={localePath(locale, "free-trial")}
        primaryLabel={dictionary.how.cta}
        secondaryHref={localePath(locale, "faq")}
        secondaryLabel={dictionary.nav.faq}
      />
    </>
  );
}
