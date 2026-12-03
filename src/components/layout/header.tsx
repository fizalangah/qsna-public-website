"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ArrowUpRightIcon,
  BookOpenIcon,
  ChevronDownIcon,
  CircleHelpIcon,
  CompassIcon,
  FolderOpenIcon,
  Globe2Icon,
  InfoIcon,
  ListChecksIcon,
  MapPinIcon,
  MenuIcon,
  NewspaperIcon,
  RouteIcon,
  SparklesIcon,
  StarIcon,
  UsersRoundIcon,
  type LucideIcon,
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Logo } from "./logo";
import { LanguageSwitcher } from "./language-switcher";
import { getRegions, localize } from "@/data";
import { localePath, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n";

type HeaderProps = {
  locale: Locale;
  dictionary: Dictionary;
};

type NavItem = { label: string; href: string };
type TopLink = { label: string; compactLabel: string; href: string };
type NavGroup = { label: string; compactLabel: string; items: NavItem[] };
type CompactLabels = {
  home: string;
  courses: string;
  global: string;
  about: string;
  resources: string;
  pricing: string;
  contact: string;
  trial: string;
};

const compact: Record<Locale, CompactLabels> = {
  en: { home: "Home", courses: "Courses", global: "Global", about: "About", resources: "Resources", pricing: "Pricing", contact: "Contact", trial: "Free Trial" },
  fr: { home: "Accueil", courses: "Cours", global: "Régions", about: "À propos", resources: "Ressources", pricing: "Tarifs", contact: "Contact", trial: "Essai" },
  es: { home: "Inicio", courses: "Cursos", global: "Regiones", about: "Acerca de", resources: "Recursos", pricing: "Precios", contact: "Contacto", trial: "Prueba" },
  de: { home: "Start", courses: "Kurse", global: "Regionen", about: "Über uns", resources: "Ressourcen", pricing: "Preise", contact: "Kontakt", trial: "Probe" },
  ar: { home: "الرئيسية", courses: "الدورات", global: "المناطق", about: "عن", resources: "المصادر", pricing: "الأسعار", contact: "اتصل", trial: "تجربة" },
  pt: { home: "Início", courses: "Cursos", global: "Regiões", about: "Sobre", resources: "Recursos", pricing: "Preços", contact: "Contacto", trial: "Teste" },
};

const regionFlags: Record<string, string> = {
  usa: "🇺🇸",
  uk: "🇬🇧",
  canada: "🇨🇦",
  australia: "🇦🇺",
  europe: "🇪🇺",
  gulf: "🇸🇦",
  ireland: "🇮🇪",
  "new-zealand": "🇳🇿",
  singapore: "🇸🇬",
  "south-africa": "🇿🇦",
};

function flagForHref(href: string): string | undefined {
  return Object.entries(regionFlags).find(([slug]) => href.includes(`/global-classes/${slug}`))?.[1];
}

function iconForHref(href: string): LucideIcon {
  if (href.includes("level=beginner")) return SparklesIcon;
  if (href.includes("learning-paths")) return RouteIcon;
  if (href.includes("explore-islam")) return CompassIcon;
  if (href.includes("courses")) return BookOpenIcon;
  if (href.includes("global-classes")) return href.endsWith("/global-classes") ? Globe2Icon : MapPinIcon;
  if (href.includes("teachers")) return UsersRoundIcon;
  if (href.includes("how-it-works")) return ListChecksIcon;
  if (href.includes("reviews")) return StarIcon;
  if (href.includes("about")) return InfoIcon;
  if (href.includes("blog")) return NewspaperIcon;
  if (href.includes("student-resources")) return FolderOpenIcon;
  if (href.includes("faq")) return CircleHelpIcon;
  return ArrowUpRightIcon;
}

export function Header({ locale, dictionary }: HeaderProps) {
  const regions = getRegions();
  const pathname = usePathname();

  function isActive(href: string) {
    const [path] = href.split("?");
    return path === localePath(locale) ? pathname === path : pathname === path || pathname.startsWith(`${path}/`);
  }

  function navLinkClass(href?: string, active = false) {
    const highlighted = active || (href ? isActive(href) : false);
    return `inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-full px-2 py-2 text-[11px] font-semibold transition-colors sm:px-2.5 sm:text-xs xl:px-3 xl:text-[13px] ${
      highlighted ? "bg-white/10 text-ivory" : "text-ivory/90 hover:bg-white/10 hover:text-ivory"
    }`;
  }

  const groups: NavGroup[] = [
    {
      label: dictionary.nav.courses,
      compactLabel: compact[locale].courses,
      items: [
        { label: dictionary.nav.allCourses, href: localePath(locale, "courses") },
        { label: dictionary.nav.learningPaths, href: localePath(locale, "learning-paths") },
        { label: dictionary.nav.exploreIslam, href: localePath(locale, "explore-islam") },
        {
          label: `${dictionary.nav.allCourses} · ${dictionary.common.beginner}`,
          href: `${localePath(locale, "courses")}?level=beginner`,
        },
      ],
    },
    {
      label: dictionary.nav.globalClasses,
      compactLabel: compact[locale].global,
      items: [
        { label: dictionary.regions.indexLabel, href: localePath(locale, "global-classes") },
        ...regions.map((region) => ({
          label: localize(region, locale).name,
          href: localePath(locale, `global-classes/${region.slug}`),
        })),
      ],
    },
    {
      label: dictionary.nav.about,
      compactLabel: compact[locale].about,
      items: [
        { label: dictionary.nav.aboutUs, href: localePath(locale, "about") },
        { label: dictionary.nav.faculty, href: localePath(locale, "teachers") },
        { label: dictionary.nav.howItWorks, href: localePath(locale, "how-it-works") },
        { label: dictionary.nav.studentReviews, href: localePath(locale, "reviews") },
      ],
    },
    {
      label: dictionary.nav.resources,
      compactLabel: compact[locale].resources,
      items: [
        { label: dictionary.nav.blogArticles, href: localePath(locale, "blog") },
        { label: dictionary.nav.studentResources, href: localePath(locale, "student-resources") },
        { label: dictionary.nav.faq, href: localePath(locale, "faq") },
      ],
    },
  ];

  const directLinks: TopLink[] = [
    {
      label: dictionary.nav.pricing,
      compactLabel: compact[locale].pricing,
      href: localePath(locale, "pricing"),
    },
    {
      label: dictionary.nav.contact,
      compactLabel: compact[locale].contact,
      href: localePath(locale, "contact"),
    },
  ];

  const homeHref = localePath(locale);
  const trialHref = localePath(locale, "free-trial");
  const trialClasses =
    "inline-flex h-9 shrink-0 items-center justify-center rounded-full bg-gold px-3 text-[11px] font-bold tracking-wide text-deep-2 transition-colors hover:bg-[#c49a52] sm:h-10 sm:px-4 sm:text-xs xl:h-10 xl:px-4 xl:text-[13px]";

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-deep-2/95 text-ivory shadow-[0_12px_35px_-28px_rgba(0,0,0,0.9)] backdrop-blur-md">
      <div className="mx-auto flex h-17 max-w-7xl items-center justify-between gap-2 px-4 sm:px-6 lg:px-8">
        <Logo
          locale={locale}
          label={`${dictionary.meta.siteName} — ${dictionary.nav.home}`}
          responsive
          invert
        />

        <div className="flex shrink-0 items-center gap-1.5">
          <LanguageSwitcher locale={locale} dictionary={dictionary} variant="header" />
          <Link
            href={trialHref}
            className={`${trialClasses} hidden lg:inline-flex`}
            aria-label={dictionary.nav.bookFreeTrial}
          >
            {compact[locale].trial}
          </Link>

          <div className="lg:hidden">
            <Sheet>
              <SheetTrigger
                render={
                  <Button
                    variant="ghost"
                    size="icon"
                    className="text-ivory hover:bg-white/10 hover:text-ivory"
                    aria-label={dictionary.nav.openMenu}
                  >
                    <MenuIcon className="size-5" aria-hidden="true" />
                  </Button>
                }
              />
              <SheetContent
                side={locale === "ar" ? "left" : "right"}
                closeLabel={dictionary.nav.closeMenu}
                className="overflow-y-auto bg-ivory p-0 text-deep"
              >
                <SheetHeader className="border-b border-deep/10 bg-deep-2 p-5 text-ivory">
                  <SheetTitle className="font-display text-xl text-ivory">
                    {dictionary.meta.shortName}
                  </SheetTitle>
                  <SheetDescription className="text-ivory/70">
                    {dictionary.meta.siteName}
                  </SheetDescription>
                </SheetHeader>
                <div className="space-y-6 p-5">
                  <nav className="space-y-5" aria-label={dictionary.a11y.primaryNavigation}>
                    <Link href={homeHref} className="block font-display text-lg">
                      {dictionary.nav.home}
                    </Link>
                    {groups.map((group) => (
                      <div key={group.label} className="space-y-2 border-t border-deep/10 pt-4">
                        <p className="eyebrow">{group.label}</p>
                        {group.items.map((item) => (
                          <Link
                            key={item.href}
                            href={item.href}
                            className="block rounded-md px-2 py-1.5 text-sm text-deep/80 hover:bg-deep/5 hover:text-deep"
                          >
                            {item.label}
                          </Link>
                        ))}
                      </div>
                    ))}
                    <div className="space-y-2 border-t border-deep/10 pt-4">
                      {directLinks.map((item) => (
                        <Link key={item.href} href={item.href} className="block font-display text-lg">
                          {item.label}
                        </Link>
                      ))}
                    </div>
                  </nav>
                  <Link href={trialHref} className={`${trialClasses} w-full`}>
                    {dictionary.nav.bookFreeTrial}
                  </Link>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>

      <div className="hidden border-t border-white/10 lg:block">
        <nav
          className="mx-auto flex max-w-7xl items-center gap-1 overflow-x-auto px-3 py-2 [-ms-overflow-style:none] [scrollbar-width:none] sm:gap-1.5 sm:px-6 [&::-webkit-scrollbar]:hidden lg:justify-center lg:px-8"
          aria-label={dictionary.a11y.primaryNavigation}
        >
          <Link
            href={homeHref}
            className={navLinkClass(homeHref)}
            aria-label={dictionary.nav.home}
            title={dictionary.nav.home}
          >
            {compact[locale].home}
          </Link>
          {groups.map((group) => (
            <DropdownMenu key={group.label}>
              <DropdownMenuTrigger
                openOnHover
                delay={60}
                closeDelay={160}
                render={
                  <button
                    type="button"
                    className={navLinkClass(undefined, group.items.some((item) => isActive(item.href)))}
                    aria-label={group.label}
                    title={group.label}
                  >
                    {group.compactLabel}
                    <ChevronDownIcon className="size-3.5 opacity-70" aria-hidden="true" />
                  </button>
                }
              />
              <DropdownMenuContent
                align="start"
                className={`${
                  group.label === dictionary.nav.globalClasses
                    ? "max-h-none min-w-56 overflow-y-visible"
                    : "max-h-[min(24rem,65vh)] min-w-56 overflow-y-auto"
                } rounded-xl bg-ivory p-1.5 text-deep shadow-[0_24px_60px_-24px_rgba(7,25,20,0.5)]`}
              >
                <DropdownMenuGroup>
                  {group.label !== dictionary.nav.globalClasses && (
                    <>
                      <DropdownMenuLabel className="px-2 py-1.5 text-[0.6rem] font-bold tracking-[0.16em] text-deep/70 uppercase">
                        {group.label}
                      </DropdownMenuLabel>
                      <DropdownMenuSeparator className="-mx-1.5 my-1 bg-deep/10" />
                    </>
                  )}
                  {group.items.map((item) => {
                    const ItemIcon = iconForHref(item.href);
                    const flag = flagForHref(item.href);
                    return (
                      <DropdownMenuItem
                        key={item.href}
                        render={<Link href={item.href} />}
                        className="gap-2 rounded-lg px-2 py-1.5 text-[13px] text-deep focus:bg-deep/5 focus:text-deep"
                      >
                        <span className="grid size-7 shrink-0 place-items-center rounded-md bg-deep/10 text-deep transition-colors group-focus/dropdown-menu-item:bg-deep/15 group-data-[highlighted]/dropdown-menu-item:bg-deep/15">
                          {flag ? (
                            <span className="text-sm leading-none" aria-hidden="true">
                              {flag}
                            </span>
                          ) : (
                              <ItemIcon className="size-3.5" aria-hidden="true" />
                          )}
                        </span>
                        <span className="truncate">{item.label}</span>
                      </DropdownMenuItem>
                    );
                  })}
                </DropdownMenuGroup>
              </DropdownMenuContent>
            </DropdownMenu>
          ))}
          {directLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={navLinkClass(item.href)}
              aria-label={item.label}
              title={item.label}
            >
              {item.compactLabel}
            </Link>
          ))}
        </nav>
      </div>
      <div className="h-px bg-gradient-to-r from-transparent via-gold/60 to-transparent" />
    </header>
  );
}
