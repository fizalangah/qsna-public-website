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
type NavGroup = { label: string; icon: LucideIcon; items: NavItem[] };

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
    return `inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-2 text-sm font-medium transition-colors xl:px-3 xl:text-[15px] ${
      highlighted ? "bg-white/10 text-ivory" : "text-ivory/85 hover:bg-white/10 hover:text-ivory"
    }`;
  }

  const groups: NavGroup[] = [
    {
      label: dictionary.nav.courses,
      icon: BookOpenIcon,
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
      icon: Globe2Icon,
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
      icon: InfoIcon,
      items: [
        { label: dictionary.nav.aboutUs, href: localePath(locale, "about") },
        { label: dictionary.nav.faculty, href: localePath(locale, "teachers") },
        { label: dictionary.nav.howItWorks, href: localePath(locale, "how-it-works") },
        { label: dictionary.nav.studentReviews, href: localePath(locale, "reviews") },
      ],
    },
    {
      label: dictionary.nav.resources,
      icon: FolderOpenIcon,
      items: [
        { label: dictionary.nav.blogArticles, href: localePath(locale, "blog") },
        { label: dictionary.nav.studentResources, href: localePath(locale, "student-resources") },
        { label: dictionary.nav.faq, href: localePath(locale, "faq") },
      ],
    },
  ];

  const directLinks: NavItem[] = [
    { label: dictionary.nav.pricing, href: localePath(locale, "pricing") },
    { label: dictionary.nav.contact, href: localePath(locale, "contact") },
  ];

  const homeHref = localePath(locale);
  const trialHref = localePath(locale, "free-trial");
  const trialClasses =
    "inline-flex h-10 items-center justify-center rounded-full bg-gold px-4 text-xs font-bold tracking-wide text-deep-2 transition-colors hover:bg-[#c49a52] xl:h-11 xl:px-5 xl:text-sm";

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-deep-2/95 text-ivory shadow-[0_12px_35px_-28px_rgba(0,0,0,0.9)] backdrop-blur-md">
      <div className="mx-auto flex h-18 max-w-7xl items-center gap-3 px-4 sm:px-6 lg:px-8">
        <Logo
          locale={locale}
          label={`${dictionary.meta.siteName} — ${dictionary.nav.home}`}
          invert
        />

        <nav
          className="flex min-w-0 flex-1 items-center justify-end gap-2 overflow-x-auto [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden lg:justify-center lg:gap-3 xl:gap-4"
          aria-label={dictionary.a11y.primaryNavigation}
        >
          <Link href={homeHref} className={navLinkClass(homeHref)}>
            {dictionary.nav.home}
          </Link>
          {groups.map((group) => {
            const GroupIcon = group.icon;
            return (
              <DropdownMenu key={group.label}>
                <DropdownMenuTrigger
                  openOnHover
                  delay={60}
                  closeDelay={160}
                  render={
                    <button
                      type="button"
                      className={navLinkClass(undefined, group.items.some((item) => isActive(item.href)))}
                    >
                      <GroupIcon className="hidden size-4 text-ivory/85 xl:block" aria-hidden="true" />
                      {group.label}
                      <ChevronDownIcon className="size-3.5 opacity-70" aria-hidden="true" />
                    </button>
                  }
                />
                <DropdownMenuContent
                  align="start"
                  className={`${
                    group.label === dictionary.nav.globalClasses
                      ? "max-h-none min-w-72 overflow-y-visible"
                      : "max-h-[min(28rem,70vh)] min-w-72 overflow-y-auto"
                  } rounded-2xl bg-ivory p-2 text-deep shadow-[0_24px_60px_-24px_rgba(7,25,20,0.5)]`}
                >
                  <DropdownMenuGroup>
                    {group.label !== dictionary.nav.globalClasses && (
                      <>
                        <DropdownMenuLabel className="px-2.5 py-2 text-[0.65rem] font-bold tracking-[0.16em] text-deep/70 uppercase">
                          {group.label}
                        </DropdownMenuLabel>
                        <DropdownMenuSeparator className="-mx-2 my-1.5 bg-deep/10" />
                      </>
                    )}
                    {group.items.map((item) => {
                      const ItemIcon = iconForHref(item.href);
                      const flag = flagForHref(item.href);
                      return (
                        <DropdownMenuItem
                          key={item.href}
                          render={<Link href={item.href} />}
                          className="gap-2.5 rounded-xl px-2.5 py-2 text-[15px] text-deep focus:bg-deep/5 focus:text-deep"
                        >
                          <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-deep/10 text-deep transition-colors group-focus/dropdown-menu-item:bg-deep/15 group-data-[highlighted]/dropdown-menu-item:bg-deep/15">
                            {flag ? (
                              <span className="text-base leading-none" aria-hidden="true">
                                {flag}
                              </span>
                            ) : (
                              <ItemIcon className="size-4" aria-hidden="true" />
                            )}
                          </span>
                          <span className="truncate">{item.label}</span>
                        </DropdownMenuItem>
                      );
                    })}
                  </DropdownMenuGroup>
                </DropdownMenuContent>
              </DropdownMenu>
            );
          })}
          {directLinks.map((item) => (
            <Link key={item.href} href={item.href} className={navLinkClass(item.href)}>
              {item.label}
            </Link>
          ))}
          <div className="shrink-0">
            <LanguageSwitcher locale={locale} dictionary={dictionary} />
          </div>
          <Link href={trialHref} className={`${trialClasses} shrink-0`}>
            {dictionary.nav.bookFreeTrial}
          </Link>
        </nav>
      </div>
      <div className="h-px bg-gradient-to-r from-transparent via-gold/60 to-transparent" />
    </header>
  );
}
