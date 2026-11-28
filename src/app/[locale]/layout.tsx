import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { WhatsAppFab } from "@/components/layout/whatsapp-fab";
import { getDictionary } from "@/i18n";
import { isLocale, localeDirections, locales } from "@/i18n/config";
import { getOpenGraphLocale } from "@/lib/metadata";
import "@/app/globals.css";

type LocaleLayoutProps = {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale = isLocale(rawLocale) ? rawLocale : "en";
  const dictionary = getDictionary(locale);

  return {
    title: {
      default: dictionary.meta.homeTitle,
      template: `%s | ${dictionary.meta.shortName}`,
    },
    description: dictionary.meta.homeDescription,
    applicationName: dictionary.meta.shortName,
    openGraph: {
      type: "website",
      siteName: dictionary.meta.siteName,
      title: dictionary.meta.homeTitle,
      description: dictionary.meta.homeDescription,
      locale: getOpenGraphLocale(locale),
    },
  };
}

export default async function LocaleLayout({ children, params }: LocaleLayoutProps) {
  const { locale: rawLocale } = await params;
  if (!isLocale(rawLocale)) {
    notFound();
  }

  const dictionary = getDictionary(rawLocale);

  return (
    <html lang={rawLocale} dir={localeDirections[rawLocale]}>
      <body className="min-h-screen bg-ivory text-deep antialiased">
        <a
          href="#main-content"
          className="sr-only rounded-md bg-deep px-4 py-2 text-ivory focus:not-sr-only focus:fixed focus:top-3 focus:start-3 focus:z-100"
        >
          {dictionary.nav.skipToContent}
        </a>
        <div id="top" className="flex min-h-screen flex-col">
          <Header locale={rawLocale} dictionary={dictionary} />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <Footer locale={rawLocale} dictionary={dictionary} />
        </div>
        <WhatsAppFab dictionary={dictionary} />
      </body>
    </html>
  );
}
