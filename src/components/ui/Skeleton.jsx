export function Skeleton({ className = '' }) {
  return <div className={`animate-pulse rounded-md bg-ink/8 dark:bg-white/10 ${className}`} aria-hidden="true" />;
}

export function ProductSkeletonGrid({ count = 6 }) {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: count }).map((_, index) => (
        <div key={index} className="rounded-md border border-ink/10 p-4 dark:border-white/10">
          <Skeleton className="aspect-[4/5]" />
          <Skeleton className="mt-5 h-4 w-2/3" />
          <Skeleton className="mt-3 h-4 w-1/2" />
          <Skeleton className="mt-6 h-11 w-full" />
        </div>
      ))}
    </div>
  );
}
