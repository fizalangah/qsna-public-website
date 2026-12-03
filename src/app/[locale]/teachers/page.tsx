import { CtaBand } from "@/components/sections/cta-band";
import { PageHero } from "@/components/sections/page-hero";
import { SampleBadge } from "@/components/sections/sample-badge";
import { TeacherCard } from "@/components/sections/teacher-card";
import { getTeachers } from "@/data";
import { getDictionary } from "@/i18n";
import { localePath } from "@/i18n/config";
import { requireLocale } from "@/lib/locale-params";

export default async function TeachersPage({ params }: { params: Promise<{ locale: string }> }) {
  const locale = await requireLocale(params);
  const dictionary = getDictionary(locale);
  const teachers = getTeachers();

  return (
    <>
      <PageHero
        eyebrow={dictionary.teachers.eyebrow}
        title={dictionary.teachers.title}
        text={dictionary.teachers.text}
      />

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-wrap items-center gap-3 rounded-2xl border border-gold/30 bg-gold/5 p-5">
          <SampleBadge dictionary={dictionary} />
          <p className="max-w-3xl text-sm leading-relaxed text-muted-foreground">
            {dictionary.teachers.sampleNotice}
          </p>
        </div>
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {teachers.map((teacher) => (
            <TeacherCard key={teacher.slug} teacher={teacher} locale={locale} dictionary={dictionary} />
          ))}
        </div>
      </section>

      <CtaBand
        eyebrow={dictionary.teachers.eyebrow}
        title={dictionary.home.finalTitle}
        text={dictionary.home.finalText}
        primaryHref={localePath(locale, "free-trial")}
        primaryLabel={dictionary.teachers.cta}
        secondaryHref={localePath(locale, "courses")}
        secondaryLabel={dictionary.nav.allCourses}
      />
    </>
  );
}
