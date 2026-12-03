import Link from "next/link";
import { ArrowUpRightIcon } from "lucide-react";
import { getPathCourses, localize, type LearningPath } from "@/data";
import { localePath, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n";
import { SampleBadge } from "./sample-badge";

export function PathCard({ path, locale, dictionary }: { path: LearningPath; locale: Locale; dictionary: Dictionary }) {
  const content = localize(path, locale);
  const courses = getPathCourses(path);

  return (
    <article className="card-lift rounded-2xl border border-deep/10 bg-white p-6">
      <div className="mb-5 flex items-center justify-between gap-2">
        <span className="eyebrow">{dictionary.paths.sequenceLabel}</span>
        <SampleBadge dictionary={dictionary} compact />
      </div>
      <h3 className="font-display text-2xl text-deep">{content.title}</h3>
      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{content.summary}</p>
      <p className="mt-5 text-xs font-bold tracking-wide text-mid uppercase">
        {dictionary.paths.includesLabel}: {courses.length} {dictionary.courses.title.toLowerCase()}
      </p>
      <Link
        href={localePath(locale, `learning-paths/${path.slug}`)}
        className="mt-6 inline-flex items-center gap-1 text-sm font-bold text-deep underline-offset-4 hover:text-mid hover:underline"
      >
        {dictionary.common.learnMore}
        <ArrowUpRightIcon className="size-4" aria-hidden="true" />
      </Link>
    </article>
  );
}
