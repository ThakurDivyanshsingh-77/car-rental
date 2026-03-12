import { Skeleton } from "@/components/ui/skeleton";

const CarCardSkeleton = () => {
  return (
    <div className="premium-card group overflow-hidden">
      {/* Image skeleton */}
      <div className="relative h-52 overflow-hidden">
        <Skeleton className="h-full w-full" />
        
        {/* Rating badge skeleton */}
        <div className="absolute right-3 top-3">
          <Skeleton className="h-6 w-16 rounded-full" />
        </div>
      </div>

      <div className="p-5">
        {/* Title and brand skeleton */}
        <div className="mb-1.5 flex items-center justify-between">
          <Skeleton className="h-5 w-32" />
          <Skeleton className="h-5 w-16 rounded-full" />
        </div>

        {/* Location skeleton */}
        <div className="mb-3">
          <Skeleton className="h-3 w-24" />
        </div>

        {/* Specs skeleton */}
        <div className="mb-5 flex items-center gap-3">
          <Skeleton className="h-6 w-20 rounded-lg" />
          <Skeleton className="h-6 w-20 rounded-lg" />
          <Skeleton className="h-6 w-16 rounded-lg" />
        </div>

        {/* Price and button skeleton */}
        <div className="flex items-center justify-between border-t border-border/50 pt-4">
          <div className="flex items-center gap-1">
            <Skeleton className="h-8 w-16" />
            <Skeleton className="h-4 w-10" />
          </div>
          <Skeleton className="h-9 w-24 rounded-lg" />
        </div>
      </div>
    </div>
  );
};

export default CarCardSkeleton;
