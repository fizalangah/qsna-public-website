import type { Metadata } from "next";
import { getDictionary } from "@/i18n";
import { locales, localePath } from "@/i18n/config";
import type { Locale } from "@/i18n/config";

const openGraphLocales: Record<Locale, string> = {
  en: "en_US",
  fr: "fr_FR",
  es: "es_ES",
  de: "de_DE",
  ar: "ar_AR",
  pt: "pt_PT",
};

export function getOpenGraphLocale(locale: Locale): string {
  return openGraphLocales[locale];
}

type PageMetadataOptions = {
  locale: Locale;
  title: string;
  description: string;
  path?: string;
  withAlternates?: boolean;
};

export function createPageMetadata({
  locale,
  title,
  description,
  path = "",
  withAlternates = true,
}: PageMetadataOptions): Metadata {
  const dictionary = getDictionary(locale);

  return {
    title,
    description,
    ...(withAlternates
      ? {
          alternates: {
            canonical: localePath(locale, path),
            languages: Object.fromEntries(locales.map((option) => [option, localePath(option, path)])),
          },
        }
      : {}),
    openGraph: {
      type: "website",
      siteName: dictionary.meta.siteName,
      title,
      description,
      locale: openGraphLocales[locale],
    },
  };
}
