import Link from "next/link";
import { ArrowRightIcon, MessageCircleIcon } from "lucide-react";
import { CtaBand } from "@/components/sections/cta-band";
import { PageHero } from "@/components/sections/page-hero";
import { getDictionary } from "@/i18n";
import { localePath } from "@/i18n/config";
import { requireLocale } from "@/lib/locale-params";
import { siteConfig, whatsappUrl } from "@/lib/site-config";

export default async function ContactPage({ params }: { params: Promise<{ locale: string }> }) {
  const locale = await requireLocale(params);
  const dictionary = getDictionary(locale);

  return (
    <>
      <PageHero eyebrow={dictionary.contact.eyebrow} title={dictionary.contact.title} text={dictionary.contact.text} />

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-2">
          <a
            href={whatsappUrl(dictionary.whatsapp.greeting)}
            target="_blank"
            rel="noopener noreferrer"
            className="card-lift rounded-2xl border border-deep/10 bg-white p-6 sm:p-8"
          >
            <span
              className="flex size-12 items-center justify-center rounded-full bg-[#25D366]/10"
              aria-hidden="true"
            >
              <MessageCircleIcon className="size-5 text-[#25D366]" />
            </span>
            <h2 className="font-display mt-5 text-2xl text-deep">{dictionary.contact.whatsappTitle}</h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{dictionary.contact.whatsappText}</p>
            <p className="mt-4 text-sm font-bold text-deep" dir="ltr">
              {siteConfig.whatsapp.number}
            </p>
            <span className="mt-6 inline-flex items-center gap-1 text-sm font-bold text-mid">
              {dictionary.contact.whatsappCta}
              <ArrowRightIcon className="size-4" aria-hidden="true" />
            </span>
          </a>

          <div className="rounded-2xl border border-deep/10 bg-[#F1ECE1] p-6 sm:p-8">
            <p className="eyebrow">{dictionary.footer.admissionsTitle}</p>
            <h2 className="font-display mt-3 text-2xl text-deep">{dictionary.contact.detailsTitle}</h2>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{dictionary.contact.detailsText}</p>
            <Link
              href={localePath(locale, "free-trial")}
              className="mt-7 inline-flex items-center gap-1 text-sm font-bold text-deep underline-offset-4 hover:text-mid hover:underline"
            >
              {dictionary.contact.trialCta}
              <ArrowRightIcon className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <CtaBand
        eyebrow={dictionary.nav.bookFreeTrial}
        title={dictionary.trial.title}
        text={dictionary.trial.text}
        primaryHref={localePath(locale, "free-trial")}
        primaryLabel={dictionary.contact.trialCta}
        secondaryHref={localePath(locale, "faq")}
        secondaryLabel={dictionary.nav.faq}
      />
    </>
  );
}
