import Link from "next/link";
import { ArrowLeftIcon } from "lucide-react";
import { notFound } from "next/navigation";
import { CtaBand } from "@/components/sections/cta-band";
import { PageHero } from "@/components/sections/page-hero";
import { SampleBadge } from "@/components/sections/sample-badge";
import { getTeacher, localize } from "@/data";
import { getDictionary } from "@/i18n";
import { localePath } from "@/i18n/config";
import { requireLocale } from "@/lib/locale-params";

export default async function TeacherDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const locale = await requireLocale(params);
  const dictionary = getDictionary(locale);
  const { slug } = await params;
  const teacher = getTeacher(slug);

  if (!teacher) {
    notFound();
  }

  const content = localize(teacher, locale);

  return (
    <>
      <PageHero
        eyebrow={dictionary.teachers.profileLabel}
        title={content.name}
        text={content.role}
      />

      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <Link
          href={localePath(locale, "teachers")}
          className="inline-flex items-center gap-2 text-sm font-bold text-deep underline-offset-4 hover:text-mid hover:underline"
        >
          <ArrowLeftIcon className="size-4" aria-hidden="true" />
          {dictionary.nav.faculty}
        </Link>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_0.6fr]">
          <div>
            <div className="flex flex-wrap items-center gap-3 rounded-2xl border border-gold/30 bg-gold/5 p-5">
              <SampleBadge dictionary={dictionary} />
              <p className="max-w-3xl text-sm leading-relaxed text-muted-foreground">
                {dictionary.teachers.sampleNotice}
              </p>
            </div>
            <div className="gold-rule mt-10 mb-6 w-20" aria-hidden="true" />
            <p className="text-base leading-8 text-deep/85">{content.bio}</p>
            <h2 className="font-display mt-12 text-2xl text-deep">{dictionary.teachers.subjectsLabel}</h2>
            <div className="mt-5 flex flex-wrap gap-2">
              {content.subjects.map((subject) => (
                <span key={subject} className="rounded-full bg-deep/5 px-3 py-1.5 text-sm font-semibold text-deep/75">
                  {subject}
                </span>
              ))}
            </div>
          </div>
          <aside className="h-fit rounded-2xl border border-deep/10 bg-white p-6">
            <p className="eyebrow">{dictionary.teachers.availabilityLabel}</p>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              {dictionary.teachers.availabilityText}
            </p>
            <div className="gold-rule my-6 w-16" aria-hidden="true" />
            <p className="text-xs leading-relaxed text-muted-foreground">{dictionary.common.sampleNotice}</p>
          </aside>
        </div>
      </section>

      <CtaBand
        eyebrow={dictionary.teachers.eyebrow}
        title={dictionary.home.finalTitle}
        text={dictionary.home.finalText}
        primaryHref={localePath(locale, "free-trial")}
        primaryLabel={dictionary.teachers.cta}
        secondaryHref={localePath(locale, "teachers")}
        secondaryLabel={dictionary.nav.faculty}
      />
    </>
  );
}
