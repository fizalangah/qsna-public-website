import type { Locale } from "@/i18n/config";
import { articles } from "./articles";
import { categories } from "./categories";
import { courses } from "./courses";
import { faqs } from "./faqs";
import { learningPaths } from "./learning-paths";
import { regions } from "./regions";
import { teachers } from "./teachers";
import type { Article, Category, Course, FaqItem, LearningPath, Region, Teacher } from "./types";

export type { Article, Category, Course, FaqItem, LearningPath, Region, Teacher } from "./types";

export const siteData = { articles, categories, courses, faqs, learningPaths, regions, teachers };

export function getCategories(): Category[] {
  return categories;
}

export function getCategory(id: string): Category | undefined {
  return categories.find((category) => category.id === id || category.slug === id);
}

export function getCourses(): Course[] {
  return courses;
}

export function getFeaturedCourses(): Course[] {
  return courses.filter((course) => course.featured);
}

export function getCourse(slug: string): Course | undefined {
  return courses.find((course) => course.slug === slug);
}

export function getCoursesByCategory(categoryId: string): Course[] {
  return courses.filter((course) => course.categoryId === categoryId);
}

export function getLearningPaths(): LearningPath[] {
  return learningPaths;
}

export function getLearningPath(slug: string): LearningPath | undefined {
  return learningPaths.find((path) => path.slug === slug);
}

export function getPathCourses(path: LearningPath): Course[] {
  return path.courseSlugs
    .map((slug) => getCourse(slug))
    .filter((course): course is Course => Boolean(course));
}

export function getTeachers(): Teacher[] {
  return teachers;
}

export function getTeacher(slug: string): Teacher | undefined {
  return teachers.find((teacher) => teacher.slug === slug);
}

export function getFaqs(): FaqItem[] {
  return faqs;
}

export function getArticles(): Article[] {
  return articles;
}

export function getArticle(slug: string): Article | undefined {
  return articles.find((article) => article.slug === slug);
}

export function getRegions(): Region[] {
  return regions;
}

export function getRegion(slug: string): Region | undefined {
  return regions.find((region) => region.slug === slug);
}

export function localize<T>(value: { i18n: Record<Locale, T> }, locale: Locale): T {
  return value.i18n[locale];
}
