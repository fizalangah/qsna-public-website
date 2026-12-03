import Link from "next/link";
import { ArrowUpRightIcon } from "lucide-react";
import { getCategory, localize, type Course } from "@/data";
import { localePath, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n";
import type { ClassFormat, LearningLanguage, Level } from "@/data/types";
import { SampleBadge } from "./sample-badge";

const levelKeys: Record<Level, keyof Dictionary["common"]> = {
  beginner: "beginner",
  intermediate: "intermediate",
  advanced: "advanced",
};

const languageKeys: Record<LearningLanguage, keyof Dictionary["common"]> = {
  english: "english",
  arabic: "arabic",
  urdu: "urdu",
};

const formatKeys: Record<ClassFormat, keyof Dictionary["common"]> = {
  "one-to-one": "oneToOne",
  group: "group",
};

export function CourseCard({ course, locale, dictionary }: { course: Course; locale: Locale; dictionary: Dictionary }) {
  const content = localize(course, locale);
  const category = getCategory(course.categoryId);
  const categoryName = category ? localize(category, locale).name : "";

  return (
    <article className="card-lift rounded-2xl border border-deep/10 bg-white p-6">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
        <span className="eyebrow">{categoryName}</span>
        <SampleBadge dictionary={dictionary} compact />
      </div>
      <h3 className="font-display text-2xl leading-snug text-deep">{content.title}</h3>
      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{content.summary}</p>
      <div className="mt-5 flex flex-wrap gap-2">
        <span className="rounded-full bg-deep/5 px-2.5 py-1 text-xs font-semibold text-deep/75">
          {String(dictionary.common[levelKeys[course.level]])}
        </span>
        {course.languages.slice(0, 2).map((language) => (
          <span
            key={language}
            className="rounded-full bg-deep/5 px-2.5 py-1 text-xs font-semibold text-deep/75"
          >
            {String(dictionary.common[languageKeys[language]])}
          </span>
        ))}
        {course.formats.map((format) => (
          <span
            key={format}
            className="rounded-full bg-deep/5 px-2.5 py-1 text-xs font-semibold text-deep/75"
          >
            {String(dictionary.common[formatKeys[format]])}
          </span>
        ))}
      </div>
      <Link
        href={localePath(locale, `courses/${course.slug}`)}
        className="mt-6 inline-flex items-center gap-1 text-sm font-bold text-deep underline-offset-4 hover:text-mid hover:underline"
      >
        {dictionary.common.learnMore}
        <ArrowUpRightIcon className="size-4" aria-hidden="true" />
      </Link>
    </article>
  );
}
