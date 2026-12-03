"use client";

import { usePathname } from "next/navigation";
import { getDictionary } from "@/i18n";
import { defaultLocale, isLocale, localePath } from "@/i18n/config";

export function useClientLocale() {
  const pathname = usePathname();
  const segment = pathname?.split("/")[1] ?? "";
  const locale = isLocale(segment) ? segment : defaultLocale;

  return {
    locale,
    dictionary: getDictionary(locale),
    homeHref: localePath(locale),
  };
}
