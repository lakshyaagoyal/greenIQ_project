import React from "react";

/**
 * SkeletonLoader — A collection of skeleton loading shapes with shimmer animation.
 * Mimics the structure of real content to reduce perceived loading time.
 *
 * @param {Object} props
 * @param {"card"|"table"|"text"|"profile"|"chart"|"list"|"dashboard"} props.type - Predefined skeleton layout
 * @param {number} props.count - Number of skeleton items to render (for list/text types)
 * @param {string} props.className - Additional CSS classes
 */
const SkeletonLoader = ({ type = "text", count = 1, className = "" }) => {
  const shimmer = "animate-shimmer bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 dark:from-dark-border dark:via-dark-bg dark:to-dark-border bg-[length:200%_100%]";

  const SkeletonBlock = ({ width = "100%", height = "16px", rounded = "rounded-md", extra = "" }) => (
    <div className={`${shimmer} ${rounded} ${extra}`} style={{ width, height }} />
  );

  const SkeletonAvatar = ({ size = "48px" }) => (
    <div className={`${shimmer} rounded-full flex-shrink-0`} style={{ width: size, height: size }} />
  );

  // Dashboard skeleton — mimics the admin dashboard layout
  if (type === "dashboard") {
    return (
      <div className={`space-y-6 ${className}`}>
        {/* Header */}
        <div className="flex justify-between items-center">
          <SkeletonBlock width="200px" height="32px" />
          <SkeletonBlock width="120px" height="36px" rounded="rounded-xl" />
        </div>
        {/* Stats cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="bg-white dark:bg-dark-card rounded-xl p-6 shadow-sm space-y-3">
              <SkeletonBlock width="36px" height="36px" rounded="rounded-lg" />
              <SkeletonBlock width="60px" height="28px" />
              <SkeletonBlock width="80px" height="12px" />
            </div>
          ))}
        </div>
        {/* Table skeleton */}
        <div className="bg-white dark:bg-dark-card rounded-xl p-6 shadow-sm space-y-4">
          <div className="flex gap-4">
            {Array.from({ length: 4 }).map((_, i) => (
              <SkeletonBlock key={i} width="120px" height="14px" />
            ))}
          </div>
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="flex gap-4">
              {Array.from({ length: 4 }).map((_, j) => (
                <SkeletonBlock key={j} width={j === 0 ? "160px" : "100px"} height="14px" />
              ))}
            </div>
          ))}
        </div>
      </div>
    );
  }

  // Card skeleton — mimics a content card
  if (type === "card") {
    return (
      <div className={`space-y-4 ${className}`}>
        {Array.from({ length: count }).map((_, i) => (
          <div key={i} className="bg-white dark:bg-dark-card rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-dark-border space-y-4">
            <div className="flex items-center gap-4">
              <SkeletonAvatar size="48px" />
              <div className="flex-1 space-y-2">
                <SkeletonBlock width="60%" height="16px" />
                <SkeletonBlock width="40%" height="12px" />
              </div>
            </div>
            <SkeletonBlock width="100%" height="12px" />
            <SkeletonBlock width="90%" height="12px" />
            <SkeletonBlock width="70%" height="12px" />
            <div className="flex gap-2 pt-2">
              <SkeletonBlock width="80px" height="30px" rounded="rounded-lg" />
              <SkeletonBlock width="100px" height="30px" rounded="rounded-lg" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  // Table skeleton — mimics a data table with rows
  if (type === "table") {
    return (
      <div className={`bg-white dark:bg-dark-card rounded-xl shadow-sm overflow-hidden ${className}`}>
        {/* Header */}
        <div className="bg-gray-50 dark:bg-dark-border px-4 py-3 flex gap-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <SkeletonBlock key={i} width={i === 0 ? "200px" : "120px"} height="14px" extra="flex-1" />
          ))}
        </div>
        {/* Body rows */}
        {Array.from({ length: count || 5 }).map((_, i) => (
          <div key={i} className="px-4 py-3.5 flex gap-4 border-t border-gray-100 dark:border-dark-border">
            {Array.from({ length: 4 }).map((_, j) => (
              <SkeletonBlock key={j} width={j === 0 ? "200px" : "120px"} height="14px" extra="flex-1" />
            ))}
          </div>
        ))}
      </div>
    );
  }

  // List skeleton — rows with avatar + text
  if (type === "list") {
    return (
      <div className={`space-y-3 ${className}`}>
        {Array.from({ length: count }).map((_, i) => (
          <div key={i} className="flex items-center gap-3 p-3 bg-white dark:bg-dark-card rounded-xl">
            <SkeletonAvatar size="40px" />
            <div className="flex-1 space-y-1.5">
              <SkeletonBlock width="50%" height="14px" />
              <SkeletonBlock width="70%" height="11px" />
            </div>
            <SkeletonBlock width="60px" height="24px" rounded="rounded-full" />
          </div>
        ))}
      </div>
    );
  }

  // Profile skeleton — mimics a user profile page
  if (type === "profile") {
    return (
      <div className={`max-w-2xl mx-auto space-y-6 ${className}`}>
        <div className="bg-white dark:bg-dark-card rounded-2xl p-8 shadow-sm space-y-6">
          <div className="flex items-center gap-6">
            <SkeletonAvatar size="96px" />
            <div className="space-y-3">
              <SkeletonBlock width="180px" height="24px" />
              <SkeletonBlock width="120px" height="16px" />
            </div>
          </div>
          <div className="border-t dark:border-dark-border pt-6 space-y-4">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="flex justify-between">
                <SkeletonBlock width="100px" height="16px" />
                <SkeletonBlock width="200px" height="16px" />
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // Chart skeleton — mimics a chart area
  if (type === "chart") {
    return (
      <div className={`bg-white dark:bg-dark-card rounded-xl p-6 shadow-sm ${className}`}>
        <div className="flex justify-between items-center mb-6">
          <SkeletonBlock width="150px" height="20px" />
          <SkeletonBlock width="80px" height="32px" rounded="rounded-lg" />
        </div>
        <div className="flex items-end gap-2 h-[200px]">
          {Array.from({ length: 12 }).map((_, i) => (
            <div key={i} className="flex-1 flex flex-col items-center gap-1">
              <div
                className={`${shimmer} w-full rounded-t-md`}
                style={{ height: `${30 + Math.random() * 70}%` }}
              />
              <SkeletonBlock width="20px" height="10px" />
            </div>
          ))}
        </div>
      </div>
    );
  }

  // Default text skeleton — multiple lines
  return (
    <div className={`space-y-3 ${className}`}>
      <SkeletonBlock width="40%" height="24px" rounded="rounded-lg" />
      {Array.from({ length: count }).map((_, i) => (
        <SkeletonBlock
          key={i}
          width={`${85 - i * 10}%`}
          height="12px"
          extra="last:w-1/3"
        />
      ))}
    </div>
  );
};

export default SkeletonLoader;
