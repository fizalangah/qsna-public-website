import Link from "next/link";
import { ArrowLeftIcon } from "lucide-react";
import { notFound } from "next/navigation";
import { CtaBand } from "@/components/sections/cta-band";
import { PageHero } from "@/components/sections/page-hero";
import { getArticle, localize } from "@/data";
import { getDictionary } from "@/i18n";
import { localePath } from "@/i18n/config";
import { requireLocale } from "@/lib/locale-params";

export default async function ArticleDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const locale = await requireLocale(params);
  const dictionary = getDictionary(locale);
  const { slug } = await params;
  const article = getArticle(slug);

  if (!article) {
    notFound();
  }

  const content = localize(article, locale);

  return (
    <>
      <PageHero eyebrow={dictionary.blog.published} title={content.title} text={content.excerpt} />

      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <Link
          href={localePath(locale, "blog")}
          className="inline-flex items-center gap-2 text-sm font-bold text-deep underline-offset-4 hover:text-mid hover:underline"
        >
          <ArrowLeftIcon className="size-4" aria-hidden="true" />
          {dictionary.blog.eyebrow}
        </Link>
      </section>

      <article className="mx-auto max-w-3xl px-4 pb-20 sm:px-6 lg:px-8">
        <div className="gold-rule mb-10 w-20" aria-hidden="true" />
        {content.body.map((paragraph) => (
          <p key={paragraph} className="mb-6 text-base leading-8 text-deep/85">
            {paragraph}
          </p>
        ))}
        <p className="mt-10 border-t border-deep/10 pt-6 text-sm text-muted-foreground">
          {dictionary.blog.eyebrow}
        </p>
      </article>

      <CtaBand
        eyebrow={dictionary.home.finalEyebrow}
        title={dictionary.home.finalTitle}
        text={dictionary.home.finalText}
        primaryHref={localePath(locale, "free-trial")}
        primaryLabel={dictionary.nav.bookFreeTrial}
        secondaryHref={localePath(locale, "blog")}
        secondaryLabel={dictionary.common.viewAll}
      />
    </>
  );
}
