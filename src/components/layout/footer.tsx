import Link from "next/link";
import { ArrowUpIcon } from "lucide-react";
import { Logo } from "./logo";
import { getCategories, getRegions, localize } from "@/data";
import { localePath, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n";
import { siteConfig } from "@/lib/site-config";

type FooterProps = {
  locale: Locale;
  dictionary: Dictionary;
};

export function Footer({ locale, dictionary }: FooterProps) {
  const categories = getCategories();
  const regions = getRegions();

  const columns = [
    {
      title: dictionary.footer.disciplinesTitle,
      links: categories.slice(0, 6).map((category) => ({
        label: localize(category, locale).name,
        href: `${localePath(locale, "courses")}?category=${category.slug}`,
      })),
    },
    {
      title: dictionary.footer.academyTitle,
      links: [
        { label: dictionary.nav.aboutUs, href: localePath(locale, "about") },
        { label: dictionary.nav.faculty, href: localePath(locale, "teachers") },
        { label: dictionary.nav.howItWorks, href: localePath(locale, "how-it-works") },
        { label: dictionary.nav.studentReviews, href: localePath(locale, "reviews") },
        { label: dictionary.nav.learningPaths, href: localePath(locale, "learning-paths") },
        { label: dictionary.nav.exploreIslam, href: localePath(locale, "explore-islam") },
        { label: dictionary.nav.blogArticles, href: localePath(locale, "blog") },
      ],
    },
    {
      title: dictionary.footer.admissionsTitle,
      links: [
        { label: dictionary.nav.pricing, href: localePath(locale, "pricing") },
        { label: dictionary.nav.bookFreeTrial, href: localePath(locale, "free-trial") },
        { label: dictionary.nav.contact, href: localePath(locale, "contact") },
        { label: dictionary.nav.faq, href: localePath(locale, "faq") },
        ...regions.slice(0, 4).map((region) => ({
          label: localize(region, locale).name,
          href: localePath(locale, `global-classes/${region.slug}`),
        })),
      ],
    },
    {
      title: dictionary.footer.supportTitle,
      links: [
        { label: dictionary.nav.studentResources, href: localePath(locale, "student-resources") },
        { label: dictionary.footer.privacy, href: localePath(locale, "privacy") },
        { label: dictionary.footer.terms, href: localePath(locale, "terms") },
      ],
    },
  ];

  return (
    <footer className="surface-deep geometric-bg border-t border-white/10">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[1.2fr_2.8fr]">
          <div className="space-y-5">
            <Logo locale={locale} label={dictionary.meta.siteName} invert />
            <p className="max-w-sm font-display text-2xl leading-snug text-ivory/90">
              {dictionary.footer.tagline}
            </p>
            <div className="space-y-1.5 text-sm text-ivory/70">
              <p>{dictionary.nav.globalClasses}</p>
              <div className="flex flex-wrap gap-x-3 gap-y-1">
                {regions.map((region) => (
                  <Link
                    key={region.slug}
                    href={localePath(locale, `global-classes/${region.slug}`)}
                    className="text-xs underline-offset-4 hover:text-gold hover:underline"
                  >
                    {localize(region, locale).name}
                  </Link>
                ))}
              </div>
              <p className="pt-2 text-xs text-ivory/55">{siteConfig.whatsapp.number}</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
            {columns.map((column) => (
              <div key={column.title}>
                <h3 className="eyebrow mb-4 text-gold">{column.title}</h3>
                <ul className="space-y-2.5">
                  {column.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="text-sm text-ivory/75 transition-colors hover:text-gold"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-6 border-t border-white/10 pt-6 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap items-center gap-4 text-xs text-ivory/60">
            <span>© {new Date().getFullYear()} {dictionary.meta.siteName}. {dictionary.footer.rights}</span>
            <Link href={localePath(locale, "privacy")} className="hover:text-gold">
              {dictionary.footer.privacy}
            </Link>
            <Link href={localePath(locale, "terms")} className="hover:text-gold">
              {dictionary.footer.terms}
            </Link>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <div className="flex items-center gap-3">
              {siteConfig.social.map((social) => (
                <span
                  key={social.id}
                  title={`${social.label}: ${dictionary.footer.socialPending}`}
                  className="rounded-full border border-white/15 px-2.5 py-1 text-[0.65rem] text-ivory/45"
                >
                  {social.label}
                </span>
              ))}
            </div>
            <a href="#top" className="inline-flex items-center gap-1 text-xs text-ivory/70 hover:text-gold">
              {dictionary.footer.backToTop}
              <ArrowUpIcon className="size-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
