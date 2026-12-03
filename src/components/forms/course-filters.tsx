"use client";

import { useMemo, useState } from "react";
import { SearchIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { CourseCard } from "@/components/sections/course-card";
import { getCategory, localize, type Category, type Course } from "@/data";
import type { Dictionary } from "@/i18n";
import type { Locale } from "@/i18n/config";
import type { ClassFormat, LearningLanguage, Level } from "@/data/types";

type Filters = {
  search: string;
  category: string;
  level: string;
  language: string;
  format: string;
};

type CourseFiltersProps = {
  courses: Course[];
  categories: Category[];
  locale: Locale;
  dictionary: Dictionary;
  initial: Filters;
};

const emptyFilters: Filters = {
  search: "",
  category: "all",
  level: "all",
  language: "all",
  format: "all",
};

export function CourseFilters({ courses, categories, locale, dictionary, initial }: CourseFiltersProps) {
  const [filters, setFilters] = useState<Filters>(initial);

  const levels: Level[] = ["beginner", "intermediate", "advanced"];
  const languages: LearningLanguage[] = ["english", "arabic", "urdu"];
  const formats: ClassFormat[] = ["one-to-one", "group"];

  const levelLabel = (level: Level) =>
    dictionary.common[
      ({ beginner: "beginner", intermediate: "intermediate", advanced: "advanced" } as const)[level]
    ];

  const languageLabel = (language: LearningLanguage) =>
    dictionary.common[
      ({ english: "english", arabic: "arabic", urdu: "urdu" } as const)[language]
    ];

  const formatLabel = (format: ClassFormat) =>
    dictionary.common[({ "one-to-one": "oneToOne", group: "group" } as const)[format]];

  const filtered = useMemo(() => {
    const term = filters.search.trim().toLowerCase();

    return courses.filter((course) => {
      const content = localize(course, locale);
      const category = getCategory(course.categoryId);
      const categoryName = category ? localize(category, locale).name : "";
      const haystack = [
        content.title,
        content.summary,
        ...content.description,
        ...content.outcomes,
        categoryName,
      ]
        .join(" ")
        .toLowerCase();

      if (term && !haystack.includes(term)) return false;
      if (filters.category !== "all" && course.categoryId !== filters.category) return false;
      if (filters.level !== "all" && course.level !== filters.level) return false;
      if (filters.language !== "all" && !course.languages.includes(filters.language as LearningLanguage)) return false;
      if (filters.format !== "all" && !course.formats.includes(filters.format as ClassFormat)) return false;
      return true;
    });
  }, [courses, filters, locale]);

  function setFilter<K extends keyof Filters>(key: K, value: Filters[K]) {
    setFilters((current) => ({ ...current, [key]: value }));
  }

  const selectClass = "w-full justify-between border-deep/15 bg-white";

  return (
    <div>
      <div className="rounded-2xl border border-deep/10 bg-white p-5 sm:p-6">
        <div className="grid gap-4 lg:grid-cols-[1.6fr_1fr_1fr_1fr_1fr]">
          <div className="space-y-2">
            <Label htmlFor="course-search">{dictionary.common.search}</Label>
            <div className="relative">
              <SearchIcon
                className="pointer-events-none absolute top-1/2 start-3 size-4 -translate-y-1/2 text-muted-foreground"
                aria-hidden="true"
              />
              <Input
                id="course-search"
                value={filters.search}
                onChange={(event) => setFilter("search", event.target.value)}
                placeholder={dictionary.courses.searchPlaceholder}
                className={`${selectClass} ps-9`}
              />
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="course-category">{dictionary.courses.categoryLabel}</Label>
            <Select value={filters.category} onValueChange={(value) => setFilter("category", value ?? "all")}>
              <SelectTrigger id="course-category" className={selectClass}>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">{dictionary.courses.allCategories}</SelectItem>
                {categories.map((category) => (
                  <SelectItem key={category.id} value={category.id}>
                    {localize(category, locale).name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label htmlFor="course-level">{dictionary.courses.levelLabel}</Label>
            <Select value={filters.level} onValueChange={(value) => setFilter("level", value ?? "all")}>
              <SelectTrigger id="course-level" className={selectClass}>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">{dictionary.courses.allLevels}</SelectItem>
                {levels.map((level) => (
                  <SelectItem key={level} value={level}>
                    {String(levelLabel(level))}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label htmlFor="course-language">{dictionary.courses.languageLabel}</Label>
            <Select value={filters.language} onValueChange={(value) => setFilter("language", value ?? "all")}>
              <SelectTrigger id="course-language" className={selectClass}>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">{dictionary.courses.allLanguages}</SelectItem>
                {languages.map((language) => (
                  <SelectItem key={language} value={language}>
                    {String(languageLabel(language))}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label htmlFor="course-format">{dictionary.courses.formatLabel}</Label>
            <Select value={filters.format} onValueChange={(value) => setFilter("format", value ?? "all")}>
              <SelectTrigger id="course-format" className={selectClass}>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">{dictionary.courses.allFormats}</SelectItem>
                {formats.map((format) => (
                  <SelectItem key={format} value={format}>
                    {String(formatLabel(format))}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
        <div className="mt-4 flex items-center justify-between gap-4 border-t border-deep/10 pt-4">
          <p aria-live="polite" className="text-sm text-muted-foreground">
            <span className="font-bold text-deep">{filtered.length}</span> {dictionary.courses.resultLabel}
          </p>
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={() => setFilters(emptyFilters)}
            className="text-deep hover:bg-deep/5"
          >
            {dictionary.common.reset}
          </Button>
        </div>
      </div>

      {filtered.length > 0 ? (
        <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((course) => (
            <CourseCard key={course.slug} course={course} locale={locale} dictionary={dictionary} />
          ))}
        </div>
      ) : (
        <div className="mt-8 rounded-2xl border border-dashed border-deep/20 bg-white p-12 text-center">
          <h2 className="font-display text-2xl text-deep">{dictionary.courses.emptyTitle}</h2>
          <p className="mt-3 text-muted-foreground">{dictionary.courses.emptyText}</p>
          <Button
            type="button"
            onClick={() => setFilters(emptyFilters)}
            className="mt-6 rounded-full bg-deep text-ivory hover:bg-mid"
          >
            {dictionary.common.reset}
          </Button>
        </div>
      )}
    </div>
  );
}
