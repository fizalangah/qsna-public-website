import type { Metadata } from "next";
import { CourseFilters } from "@/components/forms/course-filters";
import { PageHero } from "@/components/sections/page-hero";
import { getCategories, getCourses } from "@/data";
import { getDictionary } from "@/i18n";
import { requireLocale } from "@/lib/locale-params";
import { createPageMetadata } from "@/lib/metadata";

type CoursesPageProps = {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
};

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const locale = await requireLocale(params);
  const dictionary = getDictionary(locale);
  return createPageMetadata({
    locale,
    title: dictionary.courses.title,
    description: dictionary.courses.subtitle,
    path: "courses",
  });
}

function firstValue(value: string | string[] | undefined): string {
  if (Array.isArray(value)) return value[0] ?? "";
  return value ?? "";
}

export default async function CoursesPage({ params, searchParams }: CoursesPageProps) {
  const locale = await requireLocale(params);
  const dictionary = getDictionary(locale);
  const query = await searchParams;

  return (
    <>
      <PageHero
        eyebrow={dictionary.nav.courses}
        title={dictionary.courses.title}
        text={dictionary.courses.subtitle}
      />
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <CourseFilters
          courses={getCourses()}
          categories={getCategories()}
          locale={locale}
          dictionary={dictionary}
          initial={{
            search: firstValue(query.q),
            category: firstValue(query.category) || "all",
            level: firstValue(query.level) || "all",
            language: firstValue(query.language) || "all",
            format: firstValue(query.format) || "all",
          }}
        />
        <p className="mt-6 text-xs text-muted-foreground">{dictionary.courses.sampleNotice}</p>
      </section>
    </>
  );
}
