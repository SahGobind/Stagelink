import React from 'react';

/**
 * Skeleton — Shimmer/pulse loading placeholder.
 *
 * Usage:
 *   <Skeleton className="h-6 w-32" />           // Text line
 *   <Skeleton className="h-40 w-full" rounded /> // Card
 *   <Skeleton circle className="w-12 h-12" />    // Avatar
 */
const Skeleton = ({
  className = '',
  circle = false,
  rounded = false,
  children,
  ...rest
}) => {
  const shapeClass = circle
    ? 'rounded-full'
    : rounded
    ? 'rounded-2xl'
    : 'rounded-lg';

  return (
    <div
      className={`animate-pulse bg-neutral-800/60 ${shapeClass} ${className}`}
      aria-hidden="true"
      {...rest}
    >
      {children && <div className="invisible">{children}</div>}
    </div>
  );
};

/**
 * SkeletonText — Multiple shimmer lines for paragraph placeholders.
 */
export const SkeletonText = ({ lines = 3, className = '' }) => (
  <div className={`space-y-2.5 ${className}`}>
    {Array.from({ length: lines }).map((_, i) => (
      <Skeleton
        key={i}
        className={`h-3.5 ${i === lines - 1 ? 'w-3/4' : 'w-full'}`}
      />
    ))}
  </div>
);

/**
 * SkeletonCard — Card-shaped loading placeholder.
 */
export const SkeletonCard = ({ className = '' }) => (
  <div
    className={`bg-neutral-900/50 rounded-2xl border border-neutral-800/50 p-5 space-y-4 ${className}`}
  >
    <div className="flex items-center gap-3">
      <Skeleton circle className="w-10 h-10" />
      <div className="flex-1 space-y-2">
        <Skeleton className="h-3.5 w-2/3" />
        <Skeleton className="h-2.5 w-1/3" />
      </div>
    </div>
    <SkeletonText lines={2} />
    <div className="flex items-center gap-2 pt-2">
      <Skeleton className="h-7 w-20 rounded-full" />
      <Skeleton className="h-7 w-16 rounded-full" />
    </div>
  </div>
);

/**
 * SkeletonTable — Table row loading placeholder.
 */
export const SkeletonTable = ({ rows = 5, cols = 4, className = '' }) => (
  <div className={`space-y-2 ${className}`}>
    {Array.from({ length: rows }).map((_, r) => (
      <div key={r} className="flex items-center gap-4 py-3 px-4 bg-neutral-900/30 rounded-xl">
        {Array.from({ length: cols }).map((_, c) => (
          <Skeleton
            key={c}
            className={`h-3.5 ${c === 0 ? 'w-1/4' : c === cols - 1 ? 'w-16' : 'flex-1'}`}
          />
        ))}
      </div>
    ))}
  </div>
);

export default Skeleton;
