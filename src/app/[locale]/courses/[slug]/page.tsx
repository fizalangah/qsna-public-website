import Link from "next/link";
import { ArrowLeftIcon, CheckIcon } from "lucide-react";
import { notFound } from "next/navigation";
import { CtaBand } from "@/components/sections/cta-band";
import { PageHero } from "@/components/sections/page-hero";
import { SampleBadge } from "@/components/sections/sample-badge";
import { SectionHeading } from "@/components/sections/section-heading";
import { getCategory, getCourse, localize } from "@/data";
import { getDictionary } from "@/i18n";
import { localePath } from "@/i18n/config";
import { requireLocale } from "@/lib/locale-params";

export default async function CourseDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const locale = await requireLocale(params);
  const dictionary = getDictionary(locale);
  const { slug } = await params;
  const course = getCourse(slug);

  if (!course) {
    notFound();
  }

  const content = localize(course, locale);
  const category = getCategory(course.categoryId);
  const levelLabel =
    course.level === "beginner"
      ? dictionary.common.beginner
      : course.level === "intermediate"
        ? dictionary.common.intermediate
        : dictionary.common.advanced;
  const languageLabels = course.languages.map(
    (language) =>
      ({
        english: dictionary.common.english,
        arabic: dictionary.common.arabic,
        urdu: dictionary.common.urdu,
      })[language],
  );
  const formatLabels = course.formats.map((format) =>
    format === "one-to-one" ? dictionary.common.oneToOne : dictionary.common.group,
  );
  const details = [
    { label: dictionary.courses.level, value: levelLabel },
    { label: dictionary.courses.category, value: category ? localize(category, locale).name : "" },
    { label: dictionary.courses.languages, value: languageLabels.join(", ") },
    { label: dictionary.courses.formats, value: formatLabels.join(", ") },
  ];

  return (
    <>
      <PageHero
        eyebrow={category ? localize(category, locale).name : dictionary.nav.allCourses}
        title={content.title}
        text={content.summary}
      />

      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <Link
          href={localePath(locale, "courses")}
          className="inline-flex items-center gap-2 text-sm font-bold text-deep underline-offset-4 hover:text-mid hover:underline"
        >
          <ArrowLeftIcon className="size-4" aria-hidden="true" />
          {dictionary.nav.allCourses}
        </Link>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_0.6fr]">
          <div>
            <SectionHeading
              eyebrow={dictionary.nav.allCourses}
              title={dictionary.courses.overview}
              text={dictionary.courses.sampleNotice}
            />
            <div className="mt-8 space-y-4">
              {content.description.map((paragraph) => (
                <p key={paragraph} className="text-base leading-8 text-deep/85">
                  {paragraph}
                </p>
              ))}
            </div>
            <h2 className="font-display mt-12 text-2xl text-deep">{dictionary.courses.outcomes}</h2>
            <ul className="mt-5 space-y-3">
              {content.outcomes.map((outcome) => (
                <li key={outcome} className="flex items-start gap-3 text-sm leading-relaxed text-deep">
                  <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-gold/15">
                    <CheckIcon className="size-3.5 text-gold" aria-hidden="true" />
                  </span>
                  {outcome}
                </li>
              ))}
            </ul>
          </div>
          <aside className="h-fit rounded-2xl border border-deep/10 bg-white p-6">
            <div className="mb-6 flex items-center justify-between gap-3">
              <p className="eyebrow">{dictionary.common.sampleContent}</p>
              <SampleBadge dictionary={dictionary} compact />
            </div>
            <dl className="space-y-5">
              {details.map((detail) => (
                <div key={detail.label}>
                  <dt className="text-xs font-bold tracking-wide text-mid uppercase">{detail.label}</dt>
                  <dd className="mt-1 text-sm leading-relaxed text-deep">{detail.value}</dd>
                </div>
              ))}
            </dl>
          </aside>
        </div>
      </section>

      <CtaBand
        eyebrow={dictionary.home.finalEyebrow}
        title={dictionary.home.finalTitle}
        text={dictionary.home.finalText}
        primaryHref={localePath(locale, "free-trial")}
        primaryLabel={dictionary.courses.cta}
        secondaryHref={localePath(locale, "courses")}
        secondaryLabel={dictionary.nav.allCourses}
      />
    </>
  );
}
