export function SkeletonCard() {
  return (
    <div className="flex-shrink-0 w-[200px] md:w-[240px]">
      <div className="skeleton aspect-[2/3] w-full rounded-md" />
      <div className="mt-2 space-y-2">
        <div className="skeleton h-4 w-3/4" />
        <div className="skeleton h-3 w-1/2" />
      </div>
    </div>
  );
}

export function SkeletonRow() {
  return (
    <div className="flex gap-2 px-4 md:px-12 overflow-hidden">
      {Array.from({ length: 8 }).map((_, i) => (
        <SkeletonCard key={i} />
      ))}
    </div>
  );
}

export function SkeletonHero() {
  return (
    <div className="relative h-[85vh] w-full">
      <div className="absolute inset-0 skeleton rounded-none" />
      <div className="absolute bottom-[15%] left-12 space-y-4">
        <div className="skeleton h-12 w-96" />
        <div className="skeleton h-5 w-[500px]" />
        <div className="skeleton h-5 w-[400px]" />
        <div className="flex gap-3 mt-6">
          <div className="skeleton h-12 w-36 rounded-md" />
          <div className="skeleton h-12 w-44 rounded-md" />
        </div>
      </div>
    </div>
  );
}

export function SkeletonDetail() {
  return (
    <div className="min-h-screen bg-netflix-black pt-20">
      <div className="relative h-[50vh]">
        <div className="absolute inset-0 skeleton rounded-none" />
      </div>
      <div className="px-4 md:px-12 -mt-32 relative z-10 space-y-4">
        <div className="skeleton h-10 w-80" />
        <div className="skeleton h-5 w-96" />
        <div className="skeleton h-5 w-[600px]" />
        <div className="skeleton h-5 w-[500px]" />
      </div>
    </div>
  );
}
