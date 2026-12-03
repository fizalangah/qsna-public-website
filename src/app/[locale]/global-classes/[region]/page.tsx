import Link from "next/link";
import { ArrowLeftIcon, CheckIcon } from "lucide-react";
import { notFound } from "next/navigation";
import { CtaBand } from "@/components/sections/cta-band";
import { PageHero } from "@/components/sections/page-hero";
import { getRegion, localize } from "@/data";
import { getDictionary } from "@/i18n";
import { localePath } from "@/i18n/config";
import { requireLocale } from "@/lib/locale-params";

export default async function RegionDetailPage({
  params,
}: {
  params: Promise<{ locale: string; region: string }>;
}) {
  const locale = await requireLocale(params);
  const dictionary = getDictionary(locale);
  const { region: regionSlug } = await params;
  const region = getRegion(regionSlug);

  if (!region) {
    notFound();
  }

  const content = localize(region, locale);

  return (
    <>
      <PageHero eyebrow={dictionary.regions.eyebrow} title={content.headline} text={content.intro} />

      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <Link
          href={localePath(locale, "global-classes")}
          className="inline-flex items-center gap-2 text-sm font-bold text-deep underline-offset-4 hover:text-mid hover:underline"
        >
          <ArrowLeftIcon className="size-4" aria-hidden="true" />
          {dictionary.regions.indexLabel}
        </Link>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="rounded-2xl border border-deep/10 bg-white p-6 sm:p-8">
            <p className="eyebrow">{dictionary.regions.indexLabel}</p>
            <h2 className="font-display mt-3 text-3xl text-deep">{content.name}</h2>
            <div className="gold-rule my-6 w-20" aria-hidden="true" />
            <ul className="space-y-3">
              {content.bullets.map((bullet) => (
                <li key={bullet} className="flex items-start gap-3 text-sm leading-relaxed text-deep">
                  <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-gold/15">
                    <CheckIcon className="size-3.5 text-gold" aria-hidden="true" />
                  </span>
                  {bullet}
                </li>
              ))}
            </ul>
          </div>
          <div className="h-fit rounded-2xl border border-deep/10 bg-ivory p-6 sm:p-8">
            <p className="eyebrow">{dictionary.common.online}</p>
            <p className="font-display mt-3 text-2xl text-deep">{dictionary.regions.title}</p>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{dictionary.regions.note}</p>
          </div>
        </div>
      </section>

      <CtaBand
        eyebrow={dictionary.regions.eyebrow}
        title={dictionary.home.finalTitle}
        text={dictionary.home.finalText}
        primaryHref={localePath(locale, "free-trial")}
        primaryLabel={dictionary.regions.cta}
        secondaryHref={localePath(locale, "contact")}
        secondaryLabel={dictionary.nav.contact}
      />
    </>
  );
}
