import { defaultLocale, isLocale, type Locale } from "./config";
import { en } from "./en";
import { fr } from "./fr";
import { es } from "./es";
import { de } from "./de";
import { ar } from "./ar";
import { pt } from "./pt";
import type { Dictionary } from "./types";

const dictionaries: Record<Locale, Dictionary> = { en, fr, es, de, ar, pt };

export type { Dictionary };

export function getDictionary(locale: string | Locale): Dictionary {
  return dictionaries[isLocale(locale) ? locale : defaultLocale];
}
