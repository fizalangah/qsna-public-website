import Link from "next/link";
import { ArrowLeftIcon } from "lucide-react";
import { notFound } from "next/navigation";
import { CourseCard } from "@/components/sections/course-card";
import { CtaBand } from "@/components/sections/cta-band";
import { PageHero } from "@/components/sections/page-hero";
import { SampleBadge } from "@/components/sections/sample-badge";
import { SectionHeading } from "@/components/sections/section-heading";
import { getLearningPath, getPathCourses, localize } from "@/data";
import { getDictionary } from "@/i18n";
import { localePath } from "@/i18n/config";
import { requireLocale } from "@/lib/locale-params";

export default async function LearningPathDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const locale = await requireLocale(params);
  const dictionary = getDictionary(locale);
  const { slug } = await params;
  const path = getLearningPath(slug);

  if (!path) {
    notFound();
  }

  const content = localize(path, locale);
  const courses = getPathCourses(path);

  return (
    <>
      <PageHero
        eyebrow={dictionary.paths.sequenceLabel}
        title={content.title}
        text={content.summary}
      />

      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <Link
          href={localePath(locale, "learning-paths")}
          className="inline-flex items-center gap-2 text-sm font-bold text-deep underline-offset-4 hover:text-mid hover:underline"
        >
          <ArrowLeftIcon className="size-4" aria-hidden="true" />
          {dictionary.nav.learningPaths}
        </Link>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <SectionHeading
            eyebrow={dictionary.nav.learningPaths}
            title={dictionary.home.pathsTitle}
            text={dictionary.home.pathsText}
          />
          <div className="space-y-4">
            {content.description.map((paragraph) => (
              <p key={paragraph} className="text-base leading-8 text-deep/85">
                {paragraph}
              </p>
            ))}
          </div>
        </div>

        <div className="mt-10 flex flex-wrap items-center gap-3 rounded-2xl border border-gold/30 bg-gold/5 p-5">
          <SampleBadge dictionary={dictionary} />
          <p className="max-w-3xl text-sm leading-relaxed text-muted-foreground">
            {dictionary.paths.sampleNotice}
          </p>
        </div>

        <div className="mt-14">
          <SectionHeading eyebrow={dictionary.nav.learningPaths} title={dictionary.paths.sequenceLabel} />
          <ol className="mt-10 space-y-5">
            {path.courseSlugs.map((courseSlug, index) => {
              const course = courses.find((item) => item.slug === courseSlug);
              if (!course) {
                return null;
              }
              return (
                <li key={courseSlug} className="rounded-2xl border border-deep/10 bg-ivory p-4 sm:p-6">
                  <div className="mb-4 flex items-center gap-3">
                    <span
                      className="flex size-9 items-center justify-center rounded-full border border-gold/40 bg-gold/10 font-display text-sm text-deep"
                      aria-hidden="true"
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="eyebrow">
                      {dictionary.paths.stepLabel} {index + 1}
                    </span>
                  </div>
                  <CourseCard course={course} locale={locale} dictionary={dictionary} />
                </li>
              );
            })}
          </ol>
        </div>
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
