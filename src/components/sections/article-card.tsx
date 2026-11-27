import Link from "next/link";
import { ArrowUpRightIcon } from "lucide-react";
import { localize, type Article } from "@/data";
import { localePath, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n";

export function ArticleCard({ article, locale, dictionary }: { article: Article; locale: Locale; dictionary: Dictionary }) {
  const content = localize(article, locale);

  return (
    <article className="card-lift rounded-2xl border border-deep/10 bg-white p-6">
      <p className="eyebrow">{dictionary.blog.published}</p>
      <h3 className="font-display mt-3 text-2xl leading-snug text-deep">{content.title}</h3>
      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{content.excerpt}</p>
      <Link
        href={localePath(locale, `blog/${article.slug}`)}
        className="mt-6 inline-flex items-center gap-1 text-sm font-bold text-deep underline-offset-4 hover:text-mid hover:underline"
      >
        {dictionary.blog.readArticle}
        <ArrowUpRightIcon className="size-4" aria-hidden="true" />
      </Link>
    </article>
  );
}
