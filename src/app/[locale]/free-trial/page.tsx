import type { Metadata } from "next";
import { FreeTrialForm } from "@/components/forms/free-trial-form";
import { PageHero } from "@/components/sections/page-hero";
import { getDictionary } from "@/i18n";
import { requireLocale } from "@/lib/locale-params";
import { createPageMetadata } from "@/lib/metadata";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const locale = await requireLocale(params);
  const dictionary = getDictionary(locale);
  return createPageMetadata({
    locale,
    title: dictionary.trial.title,
    description: dictionary.trial.text,
    path: "free-trial",
  });
}

export default async function FreeTrialPage({ params }: { params: Promise<{ locale: string }> }) {
  const locale = await requireLocale(params);
  const dictionary = getDictionary(locale);

  return (
    <>
      <PageHero
        eyebrow={dictionary.trial.eyebrow}
        title={dictionary.trial.title}
        text={dictionary.trial.text}
      />
      <section className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
        <FreeTrialForm locale={locale} dictionary={dictionary} />
      </section>
    </>
  );
}
