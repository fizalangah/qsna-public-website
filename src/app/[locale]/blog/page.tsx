import { ArticleCard } from "@/components/sections/article-card";
import { CtaBand } from "@/components/sections/cta-band";
import { PageHero } from "@/components/sections/page-hero";
import { SectionHeading } from "@/components/sections/section-heading";
import { getArticles } from "@/data";
import { getDictionary } from "@/i18n";
import { localePath } from "@/i18n/config";
import { requireLocale } from "@/lib/locale-params";

export default async function BlogPage({ params }: { params: Promise<{ locale: string }> }) {
  const locale = await requireLocale(params);
  const dictionary = getDictionary(locale);
  const articles = getArticles();

  return (
    <>
      <PageHero eyebrow={dictionary.blog.eyebrow} title={dictionary.blog.title} text={dictionary.blog.text} />

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        {articles.length === 0 ? (
          <div className="rounded-2xl border border-deep/10 bg-white p-6 sm:p-8">
            <SectionHeading center eyebrow={dictionary.blog.eyebrow} title={dictionary.blog.empty} />
          </div>
        ) : (
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {articles.map((article) => (
              <ArticleCard key={article.slug} article={article} locale={locale} dictionary={dictionary} />
            ))}
          </div>
        )}
      </section>

      <CtaBand
        eyebrow={dictionary.home.finalEyebrow}
        title={dictionary.home.finalTitle}
        text={dictionary.home.finalText}
        primaryHref={localePath(locale, "free-trial")}
        primaryLabel={dictionary.nav.bookFreeTrial}
        secondaryHref={localePath(locale, "learning-paths")}
        secondaryLabel={dictionary.nav.learningPaths}
      />
    </>
  );
}
