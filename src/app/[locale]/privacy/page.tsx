import Link from "next/link";
import { ArrowRightIcon, InfoIcon } from "lucide-react";
import { PageHero } from "@/components/sections/page-hero";
import { getDictionary } from "@/i18n";
import { localePath } from "@/i18n/config";
import { requireLocale } from "@/lib/locale-params";

export default async function PrivacyPage({ params }: { params: Promise<{ locale: string }> }) {
  const locale = await requireLocale(params);
  const dictionary = getDictionary(locale);

  return (
    <>
      <PageHero
        eyebrow={dictionary.footer.privacy}
        title={dictionary.legal.privacyTitle}
        text={dictionary.legal.privacyIntro}
      />

      <section className="mx-auto max-w-4xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-gold/40 bg-gold/10 p-5">
          <p className="flex items-start gap-3 text-sm font-semibold text-deep">
            <InfoIcon className="mt-0.5 size-4 shrink-0 text-gold" aria-hidden="true" />
            {dictionary.legal.reviewNotice}
          </p>
        </div>

        <div className="mt-10 space-y-4">
          {dictionary.legal.privacySections.map((section, index) => (
            <article key={section.title} className="rounded-2xl border border-deep/10 bg-white p-6">
              <div className="flex items-center gap-3">
                <span className="font-display text-xl text-gold/70" aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h2 className="font-display text-xl text-deep">{section.title}</h2>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{section.body}</p>
            </article>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap gap-x-6 gap-y-3 border-t border-deep/10 pt-6">
          <Link
            href={localePath(locale, "terms")}
            className="inline-flex items-center gap-1 text-sm font-bold text-deep underline-offset-4 hover:text-mid hover:underline"
          >
            {dictionary.footer.terms}
            <ArrowRightIcon className="size-4" aria-hidden="true" />
          </Link>
          <Link
            href={localePath(locale, "contact")}
            className="inline-flex items-center gap-1 text-sm font-bold text-deep underline-offset-4 hover:text-mid hover:underline"
          >
            {dictionary.nav.contact}
            <ArrowRightIcon className="size-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </>
  );
}
