import { SectionSkeleton } from "@/components/sections/section-skeleton";

export default function Loading() {
  return (
    <div className="pt-24">
      <SectionSkeleton />
      <SectionSkeleton />
    </div>
  );
}
