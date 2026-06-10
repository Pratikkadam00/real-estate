import { Skeleton } from "@/components/ui/skeleton";

export function SectionSkeleton() {
  return (
    <section className="mx-auto w-full max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <Skeleton className="mb-5 h-5 w-40" />
      <Skeleton className="mb-8 h-12 w-full max-w-2xl" />
      <div className="grid auto-rows-[120px] gap-4 md:grid-cols-4">
        <Skeleton className="h-full md:col-span-2 md:row-span-2" />
        <Skeleton className="h-full md:col-span-2" />
        <Skeleton className="h-full" />
        <Skeleton className="h-full" />
        <Skeleton className="h-full md:col-span-2" />
      </div>
    </section>
  );
}
