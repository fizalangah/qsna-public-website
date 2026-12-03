import Link from "next/link";
import { ArrowUpRightIcon } from "lucide-react";
import { localize, type Teacher } from "@/data";
import { localePath, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n";
import { SampleBadge } from "./sample-badge";

export function TeacherCard({ teacher, locale, dictionary }: { teacher: Teacher; locale: Locale; dictionary: Dictionary }) {
  const content = localize(teacher, locale);
  const initials = content.name
    .split(" ")
    .filter((word) => !word.toLowerCase().includes("sample"))
    .slice(0, 2)
    .map((word) => word[0])
    .join("");

  return (
    <article className="card-lift rounded-2xl border border-deep/10 bg-white p-6">
      <div className="mb-5 flex items-start justify-between gap-3">
        <div className="flex size-16 items-center justify-center rounded-full border border-gold/40 bg-gold/10 font-display text-2xl text-deep">
          {initials || "QS"}
        </div>
        <SampleBadge dictionary={dictionary} compact />
      </div>
      <p className="eyebrow">{dictionary.teachers.profileLabel}</p>
      <h3 className="font-display mt-2 text-2xl text-deep">{content.name}</h3>
      <p className="mt-1 text-sm font-semibold text-mid">{content.role}</p>
      <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{content.bio}</p>
      <div className="mt-5 flex flex-wrap gap-2">
        {content.subjects.map((subject) => (
          <span key={subject} className="rounded-full bg-deep/5 px-2.5 py-1 text-xs font-semibold text-deep/75">
            {subject}
          </span>
        ))}
      </div>
      <Link
        href={localePath(locale, `teachers/${teacher.slug}`)}
        className="mt-6 inline-flex items-center gap-1 text-sm font-bold text-deep underline-offset-4 hover:text-mid hover:underline"
      >
        {dictionary.common.learnMore}
        <ArrowUpRightIcon className="size-4" aria-hidden="true" />
      </Link>
    </article>
  );
}
