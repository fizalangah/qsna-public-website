import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRightIcon, CheckIcon } from "lucide-react";
import { AyahFeature } from "@/components/sections/ayah-feature";
import { CourseCard } from "@/components/sections/course-card";
import { CtaBand } from "@/components/sections/cta-band";
import { FaqAccordion } from "@/components/sections/faq-accordion";
import { PathCard } from "@/components/sections/path-card";
import { SampleBadge } from "@/components/sections/sample-badge";
import { SectionHeading } from "@/components/sections/section-heading";
import { TeacherCard } from "@/components/sections/teacher-card";
import {
  getCategories,
  getFaqs,
  getFeaturedCourses,
  getLearningPaths,
  getTeachers,
  localize,
} from "@/data";
import { getDictionary } from "@/i18n";
import { localePath } from "@/i18n/config";
import { requireLocale } from "@/lib/locale-params";
import { createPageMetadata } from "@/lib/metadata";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const locale = await requireLocale(params);
  const dictionary = getDictionary(locale);

  return createPageMetadata({
    locale,
    title: dictionary.meta.homeTitle,
    description: dictionary.meta.homeDescription,
  });
}

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const locale = await requireLocale(params);
  const dictionary = getDictionary(locale);
  const categories = getCategories();
  const courses = getFeaturedCourses();
  const paths = getLearningPaths();
  const teachers = getTeachers().slice(0, 3);
  const faqs = getFaqs().slice(0, 6);

  const heroClasses =
    "inline-flex h-12 items-center justify-center rounded-full px-6 text-sm font-bold transition-colors";

  return (
    <>
      <AyahFeature dictionary={dictionary} />

      <section className="relative overflow-hidden surface-deep">
        <div className="geometric-bg pointer-events-none absolute inset-0 opacity-25" aria-hidden="true" />
        <div className="pointer-events-none absolute -top-40 right-[6%] size-96 rounded-full bg-gold/10 blur-3xl" aria-hidden="true" />
        <div className="pointer-events-none absolute -bottom-40 -left-24 size-96 rounded-full bg-mid/20 blur-3xl" aria-hidden="true" />
        <div className="relative mx-auto grid max-w-7xl gap-12 px-4 py-18 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-16 lg:py-24">
          <div className="relative">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-[0.7rem] font-bold tracking-[0.14em] text-ivory/80 uppercase">
              <span className="size-1.5 rounded-full bg-gold" aria-hidden="true" />
              {dictionary.home.eyebrow}
            </span>
            <h1 className="font-display mt-6 text-5xl leading-[1.02] text-ivory sm:text-6xl lg:text-7xl">
              {dictionary.home.heroTitleA}
              <br />
              <span className="font-arabic text-gold">{dictionary.home.heroTitleB}</span>
            </h1>
            <p className="mt-7 max-w-xl text-base leading-relaxed text-ivory/75 sm:text-lg">
              {dictionary.home.heroText}
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link
                href={localePath(locale, "free-trial")}
                className={`${heroClasses} bg-gold text-deep-2 hover:bg-[#c49a52]`}
              >
                {dictionary.home.heroCta}
              </Link>
              <Link
                href={localePath(locale, "courses")}
                className={`${heroClasses} border border-white/25 text-ivory hover:bg-white/10`}
              >
                {dictionary.home.heroSecondary}
                <ArrowRightIcon className="ms-2 size-4" aria-hidden="true" />
              </Link>
            </div>
            <div className="mt-10 grid max-w-xl grid-cols-2 gap-2 sm:grid-cols-4">
              {[
                dictionary.home.heroBadge1,
                dictionary.home.heroBadge2,
                dictionary.home.heroBadge3,
                dictionary.home.heroBadge4,
              ].map((badge) => (
                <span
                  key={badge}
                  className="rounded-xl border border-white/15 bg-white/5 px-3 py-2 text-center text-[0.7rem] font-medium text-ivory/75"
                >
                  {badge}
                </span>
              ))}
            </div>
          </div>
          <div className="relative min-h-[28rem] lg:min-h-[32rem]">
            <div className="absolute inset-6 rounded-[2.5rem] bg-gradient-to-br from-gold/20 via-transparent to-mid/25 blur-2xl" aria-hidden="true" />
            <div className="float-soft relative rounded-[2rem] border border-white/15 bg-white/[0.07] p-3 shadow-[0_45px_100px_-45px_rgba(0,0,0,0.95)] backdrop-blur-xl">
              <div className="rounded-[1.5rem] border border-white/10 bg-gradient-to-b from-[#214F3F]/95 to-[#0D2C22]/95 p-5 sm:p-7">
                <div className="flex items-center justify-between gap-3">
                  <span className="rounded-full border border-gold/30 bg-gold/10 px-3 py-1 text-[0.65rem] font-bold tracking-[0.16em] text-gold uppercase">
                    QSNA
                  </span>
                  <span className="flex items-center gap-2 text-[0.65rem] font-semibold tracking-[0.12em] text-ivory/55 uppercase">
                    <span className="size-1.5 rounded-full bg-gold" aria-hidden="true" />
                    {dictionary.common.beginner}
                  </span>
                </div>
                <div className="mt-8 rounded-2xl border border-white/10 bg-white/5 p-6">
                  <p lang="ar" dir="rtl" className="font-arabic text-3xl leading-[1.8] text-gold">
                    رَبِّ زِدْنِي عِلْمًا
                  </p>
                  <p className="mt-4 font-display text-lg text-ivory/85">
                    {dictionary.home.ayahTranslation}
                  </p>
                </div>
                <div className="mt-6 space-y-2">
                  {[
                    dictionary.common.oneToOne,
                    dictionary.common.childrenAndAdults,
                    dictionary.common.flexible,
                  ].map((item) => (
                    <div key={item}
                      className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2.5 text-sm text-ivory/80"
                    >
                      <span className="grid size-6 shrink-0 place-items-center rounded-full bg-gold/20">
                        <CheckIcon className="size-3.5 text-gold" aria-hidden="true" />
                      </span>
                      {item}
                    </div>
                  ))}
                </div>
                <div className="mt-7">
                  <div className="h-1.5 overflow-hidden rounded-full bg-white/10">
                    <div className="h-full w-2/3 rounded-full bg-gradient-to-r from-gold to-[#f5dca3]" aria-hidden="true" />
                  </div>
                  <div className="mt-3 flex items-center justify-between text-[0.65rem] font-semibold tracking-[0.12em] text-ivory/50 uppercase">
                    <span>{dictionary.common.beginner}</span>
                    <span>{dictionary.common.advanced}</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="float-soft absolute -top-4 -right-3 [animation-delay:-2s] rounded-2xl border border-gold/25 bg-ivory px-4 py-3 shadow-xl">
              <p className="text-[0.65rem] font-bold tracking-[0.12em] text-deep/60 uppercase">
                {dictionary.common.oneToOne}
              </p>
              <p className="font-display mt-1 text-lg text-deep">{dictionary.home.heroBadge2}</p>
            </div>
            <div className="float-soft absolute -bottom-5 -left-5 [animation-delay:-4s] rounded-2xl border border-white/15 bg-deep-2/90 px-4 py-3 text-ivory shadow-xl backdrop-blur">
              <p className="text-[0.65rem] font-semibold tracking-[0.12em] text-gold uppercase">
                {dictionary.common.flexible}
              </p>
              <p className="mt-1 text-sm text-ivory/85">{dictionary.common.childrenAndAdults}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <SectionHeading
            eyebrow={dictionary.home.introEyebrow}
            title={dictionary.home.introTitle}
            text={dictionary.home.introText}
          />
          <div className="grid gap-4 sm:grid-cols-2">
            {dictionary.home.benefits.map((benefit) => (
              <div key={benefit.title} className="rounded-2xl border border-deep/10 bg-ivory p-5">
                <span className="mb-3 block size-8 rounded-full bg-gold/15" aria-hidden="true" />
                <h3 className="font-display text-xl text-deep">{benefit.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-deep/10 bg-[#F1ECE1]">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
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
            {categories.map((category, index) => {
              const content = localize(category, locale);
              return (
                <Link
                  key={category.id}
                  href={`${localePath(locale, "courses")}?category=${category.slug}`}
                  className="card-lift group rounded-2xl border border-deep/10 bg-white p-6"
                >
                  <div className="flex items-start justify-between">
                    <span className="font-display text-4xl text-gold/70">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <ArrowRightIcon className="size-4 text-deep/40 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  </div>
                  <h3 className="font-display mt-5 text-2xl text-deep">{content.name}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{content.description}</p>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={dictionary.home.featuredEyebrow}
          title={dictionary.home.featuredTitle}
          text={dictionary.home.featuredText}
        />
        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {courses.slice(0, 3).map((course) => (
            <CourseCard key={course.slug} course={course} locale={locale} dictionary={dictionary} />
          ))}
        </div>
      </section>

      <section className="bg-deep/5">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow={dictionary.home.pathsEyebrow}
            title={dictionary.home.pathsTitle}
            text={dictionary.home.pathsText}
          />
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {paths.map((path) => (
              <PathCard key={path.slug} path={path} locale={locale} dictionary={dictionary} />
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={dictionary.home.journeyEyebrow}
          title={dictionary.home.journeyTitle}
          text={dictionary.home.journeyText}
          center
        />
        <div className="relative mt-12 grid gap-6 md:grid-cols-5">
          <div className="absolute top-6 right-[10%] left-[10%] hidden h-px bg-gold/30 md:block" aria-hidden="true" />
          {dictionary.how.steps.map((step, index) => (
            <div key={step.title} className="relative text-center">
              <div className="relative z-10 mx-auto flex size-12 items-center justify-center rounded-full border border-gold/40 bg-ivory font-display text-lg text-deep">
                {index + 1}
              </div>
              <h3 className="font-display mt-4 text-lg text-deep">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{step.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-y border-deep/10 bg-[#F1ECE1]">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow={dictionary.home.facultyEyebrow}
            title={dictionary.home.facultyTitle}
            text={dictionary.home.facultyText}
          />
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {teachers.map((teacher) => (
              <TeacherCard key={teacher.slug} teacher={teacher} locale={locale} dictionary={dictionary} />
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={dictionary.home.reviewsEyebrow}
          title={dictionary.home.reviewsTitle}
          text={dictionary.home.reviewsText}
          center
        />
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {[0, 1, 2].map((index) => (
            <figure key={index} className="card-lift rounded-2xl border border-deep/10 bg-white p-6">
              <div className="flex items-center justify-between">
                <span className="font-display text-4xl text-gold/60" aria-hidden="true">
                  “
                </span>
                <SampleBadge dictionary={dictionary} compact />
              </div>
              <blockquote className="font-display mt-3 text-lg leading-relaxed text-deep">
                {dictionary.reviews.samples[index]}
              </blockquote>
              <figcaption className="mt-5 text-xs text-muted-foreground">
                {dictionary.common.sampleContent}
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="bg-deep/5">
        <div className="mx-auto max-w-4xl px-4 py-20 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow={dictionary.home.faqEyebrow}
            title={dictionary.home.faqTitle}
            text={dictionary.home.faqText}
            center
          />
          <div className="mt-10">
            <FaqAccordion items={faqs} locale={locale} />
          </div>
        </div>
      </section>

      <CtaBand
        eyebrow={dictionary.home.finalEyebrow}
        title={dictionary.home.finalTitle}
        text={dictionary.home.finalText}
        primaryHref={localePath(locale, "free-trial")}
        primaryLabel={dictionary.home.finalCta}
        secondaryHref={localePath(locale, "learning-paths")}
        secondaryLabel={dictionary.home.finalSecondary}
      />
    </>
  );
}
