import Link from "next/link";
import { ArrowUpRightIcon } from "lucide-react";
import { localize, type Region } from "@/data";
import { localePath, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n";

export function RegionCard({ region, locale, dictionary }: { region: Region; locale: Locale; dictionary: Dictionary }) {
  const content = localize(region, locale);

  return (
    <article className="card-lift rounded-2xl border border-deep/10 bg-white p-6">
      <p className="eyebrow">{dictionary.regions.eyebrow}</p>
      <h3 className="font-display mt-3 text-2xl text-deep">{content.name}</h3>
      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{content.headline}</p>
      <Link
        href={localePath(locale, `global-classes/${region.slug}`)}
        className="mt-6 inline-flex items-center gap-1 text-sm font-bold text-deep underline-offset-4 hover:text-mid hover:underline"
      >
        {dictionary.common.learnMore}
        <ArrowUpRightIcon className="size-4" aria-hidden="true" />
      </Link>
    </article>
  );
}
