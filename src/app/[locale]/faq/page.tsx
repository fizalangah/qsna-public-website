import { CtaBand } from "@/components/sections/cta-band";
import { FaqAccordion } from "@/components/sections/faq-accordion";
import { PageHero } from "@/components/sections/page-hero";
import { getFaqs } from "@/data";
import { getDictionary } from "@/i18n";
import { localePath } from "@/i18n/config";
import { requireLocale } from "@/lib/locale-params";

export default async function FaqPage({ params }: { params: Promise<{ locale: string }> }) {
  const locale = await requireLocale(params);
  const dictionary = getDictionary(locale);

  return (
    <>
      <PageHero eyebrow={dictionary.faqPage.eyebrow} title={dictionary.faqPage.title} text={dictionary.faqPage.text} />

      <section className="mx-auto max-w-4xl px-4 py-20 sm:px-6 lg:px-8">
        <FaqAccordion items={getFaqs()} locale={locale} />
      </section>

      <CtaBand
        eyebrow={dictionary.faqPage.eyebrow}
        title={dictionary.faqPage.moreTitle}
        text={dictionary.faqPage.moreText}
        primaryHref={localePath(locale, "contact")}
        primaryLabel={dictionary.faqPage.contactCta}
        secondaryHref={localePath(locale, "free-trial")}
        secondaryLabel={dictionary.nav.bookFreeTrial}
      />
    </>
  );
}
