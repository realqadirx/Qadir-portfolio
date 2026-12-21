const skeletonBase =
  "skeleton-shimmer overflow-hidden rounded-2xl border border-white/10 bg-white/[0.045] shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]";

const Skeleton = ({ className = "" }) => <div className={`${skeletonBase} ${className}`} aria-hidden="true" />;

export const TextSkeleton = ({ lines = 3, className = "" }) => (
  <div className={`grid gap-2.5 ${className}`} aria-hidden="true">
    {Array.from({ length: lines }, (_, index) => (
      <Skeleton
        key={index}
        className={`h-4 ${index === lines - 1 ? "w-2/3" : "w-full"}`}
      />
    ))}
  </div>
);

export const MediaSkeleton = ({ className = "" }) => (
  <Skeleton className={`aspect-[16/10] w-full rounded-[1.5rem] ${className}`} />
);

export const SkeletonCard = ({ className = "", children }) => (
  <div
    className={`rounded-[28px] border border-white/10 bg-white/[0.03] p-5 shadow-[0_20px_60px_rgba(0,0,0,0.22)] backdrop-blur-xl ${className}`}
    aria-hidden="true"
  >
    {children ?? (
      <div className="grid gap-4">
        <Skeleton className="h-12 w-12 rounded-2xl" />
        <TextSkeleton lines={3} />
        <div className="flex flex-wrap gap-2">
          <Skeleton className="h-8 w-20 rounded-full" />
          <Skeleton className="h-8 w-24 rounded-full" />
          <Skeleton className="h-8 w-16 rounded-full" />
        </div>
      </div>
    )}
  </div>
);

export default Skeleton;
