import type { Locale } from "@/i18n/config";

export type Localized<T> = Record<Locale, T>;

export type LocalizedText = Localized<string>;

export type Level = "beginner" | "intermediate" | "advanced";

export type LearningLanguage = "english" | "arabic" | "urdu";

export type ClassFormat = "one-to-one" | "group";

export interface Category {
  id: string;
  slug: string;
  i18n: Localized<{ name: string; description: string }>;
}

export interface Course {
  slug: string;
  categoryId: string;
  level: Level;
  languages: LearningLanguage[];
  formats: ClassFormat[];
  featured: boolean;
  i18n: Localized<{
    title: string;
    summary: string;
    description: string[];
    outcomes: string[];
  }>;
}

export interface LearningPath {
  slug: string;
  courseSlugs: string[];
  i18n: Localized<{
    title: string;
    summary: string;
    description: string[];
  }>;
}

export interface Teacher {
  slug: string;
  i18n: Localized<{
    name: string;
    role: string;
    bio: string;
    subjects: string[];
  }>;
}

export interface FaqItem {
  id: string;
  i18n: Localized<{ question: string; answer: string }>;
}

export interface Article {
  slug: string;
  category: string;
  i18n: Localized<{
    title: string;
    excerpt: string;
    body: string[];
  }>;
}

export interface Region {
  slug: string;
  i18n: Localized<{
    name: string;
    headline: string;
    intro: string;
    bullets: string[];
  }>;
}

export function defineLocalized<T>(value: Localized<T>): Localized<T> {
  return value;
}
