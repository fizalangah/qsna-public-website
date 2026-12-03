import Link from "next/link";
import { ArrowRightIcon, CheckIcon } from "lucide-react";
import { CtaBand } from "@/components/sections/cta-band";
import { PageHero } from "@/components/sections/page-hero";
import { SectionHeading } from "@/components/sections/section-heading";
import { TeacherCard } from "@/components/sections/teacher-card";
import { getCategories, getTeachers, localize } from "@/data";
import { getDictionary } from "@/i18n";
import { localePath } from "@/i18n/config";
import { requireLocale } from "@/lib/locale-params";

export default async function AboutPage({ params }: { params: Promise<{ locale: string }> }) {
  const locale = await requireLocale(params);
  const dictionary = getDictionary(locale);
  const teachers = getTeachers();
  const categories = getCategories();

  return (
    <>
      <PageHero
        eyebrow={dictionary.nav.aboutUs}
        title={dictionary.meta.siteName}
        text={dictionary.home.introText}
      />

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
          <SectionHeading eyebrow={dictionary.home.introEyebrow} title={dictionary.home.introTitle} />
          <div className="grid gap-4 sm:grid-cols-2">
            {dictionary.home.benefits.map((benefit) => (
              <article key={benefit.title} className="rounded-2xl border border-deep/10 bg-white p-6">
                <span className="mb-4 flex size-9 items-center justify-center rounded-full bg-gold/15" aria-hidden="true">
                  <CheckIcon className="size-4 text-gold" />
                </span>
                <h2 className="font-display text-xl text-deep">{benefit.title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{benefit.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden surface-deep">
        <div className="geometric-bg pointer-events-none absolute inset-0 opacity-30" aria-hidden="true" />
        <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <SectionHeading
            inverse
            eyebrow={dictionary.home.facultyEyebrow}
            title={dictionary.home.facultyTitle}
            text={dictionary.home.facultyText}
          />
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {teachers.map((teacher) => (
              <TeacherCard key={teacher.slug} teacher={teacher} locale={locale} dictionary={dictionary} />
            ))}
          </div>
          <p className="mt-6 text-sm text-ivory/70">{dictionary.teachers.sampleNotice}</p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            eyebrow={dictionary.home.disciplinesEyebrow}
            title={dictionary.home.disciplinesTitle}
            text={dictionary.home.disciplinesText}
          />
          <Link
            href={localePath(locale, "courses")}
            className="inline-flex items-center gap-1 text-sm font-bold text-deep underline-offset-4 hover:text-mid hover:underline"
          >
            {dictionary.home.viewCourses}
            <ArrowRightIcon className="size-4" aria-hidden="true" />
          </Link>
        </div>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((category) => {
            const content = localize(category, locale);
            return (
              <Link
                key={category.id}
                href={`${localePath(locale, "courses")}?category=${category.slug}`}
                className="card-lift rounded-2xl border border-deep/10 bg-white p-6"
              >
                <div className="gold-rule mb-5 w-16" aria-hidden="true" />
                <h2 className="font-display text-xl text-deep">{content.name}</h2>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{content.description}</p>
              </Link>
            );
          })}
        </div>
      </section>

      <CtaBand
        eyebrow={dictionary.home.finalEyebrow}
        title={dictionary.home.finalTitle}
        text={dictionary.home.finalText}
        primaryHref={localePath(locale, "free-trial")}
        primaryLabel={dictionary.home.finalCta}
        secondaryHref={localePath(locale, "contact")}
        secondaryLabel={dictionary.nav.contact}
      />
    </>
  );
}
