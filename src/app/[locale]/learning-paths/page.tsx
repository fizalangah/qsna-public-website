import { CtaBand } from "@/components/sections/cta-band";
import { PageHero } from "@/components/sections/page-hero";
import { PathCard } from "@/components/sections/path-card";
import { SectionHeading } from "@/components/sections/section-heading";
import { getLearningPaths } from "@/data";
import { getDictionary } from "@/i18n";
import { localePath } from "@/i18n/config";
import { requireLocale } from "@/lib/locale-params";

export default async function LearningPathsPage({ params }: { params: Promise<{ locale: string }> }) {
  const locale = await requireLocale(params);
  const dictionary = getDictionary(locale);
  const paths = getLearningPaths();

  return (
    <>
      <PageHero
        eyebrow={dictionary.nav.learningPaths}
        title={dictionary.paths.title}
        text={dictionary.paths.subtitle}
      />

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={dictionary.home.pathsEyebrow}
          title={dictionary.home.pathsTitle}
          text={dictionary.home.pathsText}
        />
        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {paths.map((path) => (
            <PathCard key={path.slug} path={path} locale={locale} dictionary={dictionary} />
          ))}
        </div>
        <p className="mt-8 max-w-2xl text-sm leading-relaxed text-muted-foreground">
          {dictionary.paths.sampleNotice}
        </p>
      </section>

      <CtaBand
        eyebrow={dictionary.home.finalEyebrow}
        title={dictionary.home.finalTitle}
        text={dictionary.home.finalText}
        primaryHref={localePath(locale, "free-trial")}
        primaryLabel={dictionary.paths.cta}
        secondaryHref={localePath(locale, "courses")}
        secondaryLabel={dictionary.nav.allCourses}
      />
    </>
  );
}
