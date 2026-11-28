"use client";

import { usePathname, useRouter } from "next/navigation";
import { CheckIcon, ChevronDownIcon, LanguagesIcon } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { locales, localeNames, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n";

type LanguageSwitcherProps = {
  locale: Locale;
  dictionary: Dictionary;
  variant?: "header" | "mobile" | "compact";
};

export function LanguageSwitcher({ locale, dictionary, variant = "header" }: LanguageSwitcherProps) {
  const router = useRouter();
  const pathname = usePathname();

  function switchLocale(next: Locale) {
    const segments = pathname.split("/");
    if (segments.length > 1) {
      segments[1] = next;
    } else {
      segments.push(next);
    }
    const { search, hash } = window.location;
    router.push(`${segments.join("/") || `/${next}`}${search}${hash}`);
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        openOnHover
        delay={60}
        closeDelay={160}
        render={
          <Button
            variant="ghost"
            size="sm"
            className={
              variant === "header"
                ? "gap-1.5 rounded-full border border-deep/15 bg-white/5 px-3 text-ivory hover:bg-white/10 hover:text-ivory"
                : variant === "compact"
                  ? "size-9 justify-center rounded-full border border-deep/15 bg-white/5 px-0 text-ivory hover:bg-white/10 hover:text-ivory"
                  : "w-full justify-between rounded-md border border-deep/15 px-3 text-deep"
            }
            aria-label={`${dictionary.a11y.chooseLanguage}: ${localeNames[locale]}`}
          >
            <span className="inline-flex items-center gap-2">
              <LanguagesIcon className="size-4" aria-hidden="true" />
              {variant !== "compact" && <span>{localeNames[locale]}</span>}
            </span>
            {variant !== "compact" && <ChevronDownIcon className="size-3.5 opacity-70" aria-hidden="true" />}
          </Button>
        }
      />
      <DropdownMenuContent align="end" className="min-w-40 rounded-xl bg-ivory p-1.5 text-deep shadow-[0_24px_60px_-24px_rgba(7,25,20,0.5)]">
        <DropdownMenuGroup>
          <DropdownMenuLabel className="px-2 py-1.5 text-[0.6rem] font-bold tracking-[0.16em] text-deep/70 uppercase">
            {dictionary.nav.language}
          </DropdownMenuLabel>
          {locales.map((option) => (
            <DropdownMenuItem
              key={option}
              onClick={() => switchLocale(option)}
              className="rounded-lg px-2 py-1.5 text-[13px] focus:bg-deep/5 focus:text-deep"
            >
              <span className="flex-1">{localeNames[option]}</span>
              {option === locale && <CheckIcon className="size-4 text-mid" aria-hidden="true" />}
            </DropdownMenuItem>
          ))}
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
