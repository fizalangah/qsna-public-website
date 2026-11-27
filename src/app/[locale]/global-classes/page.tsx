import { CtaBand } from "@/components/sections/cta-band";
import { PageHero } from "@/components/sections/page-hero";
import { RegionCard } from "@/components/sections/region-card";
import { getRegions } from "@/data";
import { getDictionary } from "@/i18n";
import { localePath } from "@/i18n/config";
import { requireLocale } from "@/lib/locale-params";

export default async function GlobalClassesPage({ params }: { params: Promise<{ locale: string }> }) {
  const locale = await requireLocale(params);
  const dictionary = getDictionary(locale);
  const regions = getRegions();

  return (
    <>
      <PageHero
        eyebrow={dictionary.regions.eyebrow}
        title={dictionary.regions.title}
        text={dictionary.regions.text}
      />

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {regions.map((region) => (
            <RegionCard key={region.slug} region={region} locale={locale} dictionary={dictionary} />
          ))}
        </div>
        <p className="mt-8 max-w-3xl text-sm leading-relaxed text-muted-foreground">{dictionary.regions.note}</p>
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
