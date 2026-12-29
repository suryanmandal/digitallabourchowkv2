import React from "react";

interface SkeletonProps {
  className?: string;
}

export function Skeleton({ className = "" }: SkeletonProps) {
  return (
    <div
      aria-hidden="true"
      className={`animate-pulse rounded-xl bg-slate-200/80 ${className}`}
    />
  );
}

export function DarkSkeleton({ className = "" }: SkeletonProps) {
  return (
    <div
      aria-hidden="true"
      className={`animate-pulse rounded-xl bg-slate-800/80 ${className}`}
    />
  );
}

export function PageRouteSkeleton() {
  return (
    <div className="w-full min-h-[75vh] bg-white px-6 py-10 sm:py-14 max-w-7xl mx-auto space-y-10">
      {/* Hero Skeleton */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-6 space-y-4">
          <Skeleton className="h-6 w-48 rounded-full" />
          <Skeleton className="h-12 w-full max-w-lg" />
          <Skeleton className="h-12 w-4/5 max-w-md" />
          <Skeleton className="h-4 w-full max-w-md" />
          <div className="flex gap-3 pt-2">
            <Skeleton className="h-11 w-36 rounded-xl" />
            <Skeleton className="h-11 w-36 rounded-xl" />
          </div>
        </div>
        <div className="lg:col-span-6">
          <Skeleton className="w-full aspect-[16/10] rounded-3xl" />
        </div>
      </div>

      {/* Cards Grid Skeleton */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {[0, 1, 2].map((idx) => (
          <div
            key={idx}
            className="p-5 rounded-2xl border border-slate-100 bg-slate-50/60 space-y-3"
          >
            <Skeleton className="h-40 w-full rounded-xl" />
            <Skeleton className="h-5 w-3/4" />
            <Skeleton className="h-3.5 w-full" />
            <Skeleton className="h-3.5 w-2/3" />
          </div>
        ))}
      </div>
    </div>
  );
}

export function SectionSkeleton({ heightClass = "min-h-[320px]" }: { heightClass?: string }) {
  return (
    <div
      aria-busy="true"
      aria-label="Loading section"
      className={`w-full py-12 px-6 max-w-7xl mx-auto ${heightClass}`}
    >
      <div className="space-y-4">
        <Skeleton className="h-5 w-36 rounded-full" />
        <Skeleton className="h-9 w-72 max-w-full" />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 pt-4">
          <Skeleton className="h-44 w-full rounded-2xl" />
          <Skeleton className="h-44 w-full rounded-2xl hidden md:block" />
          <Skeleton className="h-44 w-full rounded-2xl hidden md:block" />
        </div>
      </div>
    </div>
  );
}

export function BlogPageSkeleton() {
  return (
    <div className="w-full bg-[#FAFAFC] min-h-screen">
      {/* Dark Hero Skeleton */}
      <div className="w-full min-h-[520px] bg-slate-950 px-6 sm:px-10 py-14 flex flex-col justify-end">
        <div className="max-w-7xl mx-auto w-full space-y-4">
          <DarkSkeleton className="h-6 w-36 rounded-full" />
          <DarkSkeleton className="h-12 w-full max-w-2xl" />
          <DarkSkeleton className="h-5 w-4/5 max-w-xl" />
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4">
            {[0, 1, 2, 3].map((idx) => (
              <DarkSkeleton key={idx} className="h-16 w-full rounded-xl" />
            ))}
          </div>
        </div>
      </div>

      {/* Stories Carousel + Latest Grid Skeleton */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {[0, 1, 2, 3].map((idx) => (
            <div key={idx} className="rounded-2xl bg-white p-3 border border-slate-200/80 space-y-3">
              <Skeleton className="h-44 w-full rounded-xl" />
              <Skeleton className="h-4 w-24 rounded-full" />
              <Skeleton className="h-5 w-full" />
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7 xl:col-span-8 space-y-4">
            {[0, 1, 2, 3].map((idx) => (
              <div
                key={idx}
                className="bg-white rounded-2xl p-5 border border-slate-200/80 flex flex-col sm:flex-row gap-5"
              >
                <Skeleton className="w-full sm:w-44 h-36 rounded-xl shrink-0" />
                <div className="flex-1 space-y-2.5">
                  <Skeleton className="h-4 w-28 rounded-full" />
                  <Skeleton className="h-6 w-11/12" />
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-3/4" />
                </div>
              </div>
            ))}
          </div>
          <div className="lg:col-span-5 xl:col-span-4 space-y-4">
            <div className="bg-white rounded-2xl p-6 border border-slate-200/80 space-y-4">
              <Skeleton className="h-6 w-36" />
              {[0, 1, 2, 3].map((idx) => (
                <div key={idx} className="flex items-center gap-3">
                  <Skeleton className="w-16 h-14 rounded-lg shrink-0" />
                  <div className="flex-1 space-y-2">
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-3 w-1/2" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function BlogPostSkeleton() {
  return (
    <div className="w-full bg-[#FAFAFC] min-h-screen py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto space-y-6">
        <Skeleton className="h-5 w-32" />
        <Skeleton className="h-6 w-28 rounded-full" />
        <Skeleton className="h-11 w-full" />
        <Skeleton className="h-11 w-4/5" />
        <div className="flex items-center gap-4">
          <Skeleton className="h-4 w-32" />
          <Skeleton className="h-4 w-24" />
          <Skeleton className="h-4 w-24" />
        </div>
        <Skeleton className="w-full aspect-[16/9] rounded-3xl" />
        <div className="space-y-3 pt-4">
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-11/12" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-4/5" />
        </div>
      </div>
    </div>
  );
}

export function AdminCardsSkeleton({ count = 4 }: { count?: number }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
      {Array.from({ length: count }).map((_, idx) => (
        <div
          key={idx}
          className="p-5 rounded-2xl bg-[#0F172A] border border-slate-800 flex items-center justify-between"
        >
          <div className="space-y-2.5 flex-1">
            <DarkSkeleton className="h-3 w-24" />
            <DarkSkeleton className="h-8 w-16" />
            <DarkSkeleton className="h-3 w-32" />
          </div>
          <DarkSkeleton className="w-12 h-12 rounded-xl shrink-0" />
        </div>
      ))}
    </div>
  );
}

export function AdminTableSkeleton({ rows = 5 }: { rows?: number }) {
  return (
    <div className="divide-y divide-slate-800/70">
      {Array.from({ length: rows }).map((_, idx) => (
        <div key={idx} className="p-4 sm:px-6 flex items-center justify-between gap-4">
          <div className="space-y-2 flex-1">
            <DarkSkeleton className="h-4 w-2/5" />
            <DarkSkeleton className="h-3 w-3/5" />
          </div>
          <DarkSkeleton className="h-6 w-20 rounded-full shrink-0" />
          <DarkSkeleton className="h-7 w-24 rounded-lg shrink-0" />
        </div>
      ))}
    </div>
  );
}
