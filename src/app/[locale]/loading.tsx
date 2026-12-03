"use client";

import { Skeleton } from "@/components/ui/skeleton";
import { useClientLocale } from "@/lib/client-locale";

export default function Loading() {
  const { dictionary } = useClientLocale();

  return (
    <div aria-busy="true" aria-live="polite">
      <div className="border-b border-deep/10 bg-[#F1ECE1]">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-18">
          <Skeleton className="h-3 w-36 bg-deep/10" />
          <Skeleton className="mt-5 h-12 w-2/3 max-w-3xl bg-deep/10" />
          <Skeleton className="mt-5 h-4 w-full max-w-2xl bg-deep/10" />
          <Skeleton className="mt-3 h-4 w-3/4 max-w-xl bg-deep/10" />
        </div>
      </div>
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, index) => (
            <div key={index} className="rounded-2xl border border-deep/10 bg-white p-6">
              <Skeleton className="h-3 w-24" />
              <Skeleton className="mt-5 h-7 w-3/4" />
              <Skeleton className="mt-4 h-4 w-full" />
              <Skeleton className="mt-2 h-4 w-5/6" />
              <Skeleton className="mt-6 h-4 w-28" />
            </div>
          ))}
        </div>
      </div>
      <span className="sr-only">{dictionary.common.loading}</span>
    </div>
  );
}
