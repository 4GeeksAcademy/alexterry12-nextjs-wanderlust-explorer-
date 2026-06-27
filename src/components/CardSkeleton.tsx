export default function CardSkeleton() {
  return (
    <div className="overflow-hidden rounded-[28px] border border-black/10 bg-white shadow-[0_20px_50px_rgba(15,23,42,0.08)]">
      <div className="aspect-[4/3] animate-pulse bg-black/10" />
      <div className="space-y-4 p-5">
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-2">
            <div className="h-3 w-20 animate-pulse rounded-full bg-black/10" />
            <div className="h-5 w-44 animate-pulse rounded-full bg-black/10" />
          </div>
          <div className="h-7 w-14 animate-pulse rounded-full bg-black/10" />
        </div>
        <div className="space-y-2">
          <div className="h-3 w-full animate-pulse rounded-full bg-black/10" />
          <div className="h-3 w-5/6 animate-pulse rounded-full bg-black/10" />
        </div>
        <div className="flex items-center justify-between">
          <div className="h-3 w-28 animate-pulse rounded-full bg-black/10" />
          <div className="h-3 w-16 animate-pulse rounded-full bg-black/10" />
        </div>
      </div>
    </div>
  );
}
