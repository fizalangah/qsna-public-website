import { CtaBand } from "@/components/sections/cta-band";
import { PageHero } from "@/components/sections/page-hero";
import { getDictionary } from "@/i18n";
import { localePath } from "@/i18n/config";
import { requireLocale } from "@/lib/locale-params";

export default async function StudentResourcesPage({ params }: { params: Promise<{ locale: string }> }) {
  const locale = await requireLocale(params);
  const dictionary = getDictionary(locale);

  return (
    <>
      <PageHero eyebrow={dictionary.resources.eyebrow} title={dictionary.resources.title} text={dictionary.resources.text} />

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid gap-5 md:grid-cols-2">
          {dictionary.resources.items.map((item, index) => (
            <article key={item.title} className="rounded-2xl border border-deep/10 bg-white p-6">
              <div className="flex items-center gap-3">
                <span className="flex size-10 items-center justify-center rounded-full border border-gold/40 bg-gold/10 font-display text-lg text-deep">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div className="gold-rule flex-1" aria-hidden="true" />
              </div>
              <h2 className="font-display mt-5 text-2xl text-deep">{item.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.description}</p>
            </article>
          ))}
        </div>
      </section>

      <CtaBand
        eyebrow={dictionary.nav.studentResources}
        title={dictionary.home.finalTitle}
        text={dictionary.home.finalText}
        primaryHref={localePath(locale, "free-trial")}
        primaryLabel={dictionary.home.finalCta}
        secondaryHref={localePath(locale, "courses")}
        secondaryLabel={dictionary.nav.allCourses}
      />
    </>
  );
}
