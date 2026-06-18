import React from "react";

/**
 * Loading — A centered spinner with optional text and dark mode support.
 * Falls back gracefully for screen readers.
 */
const Loading = ({ text = "Loading...", size = "md", className = "" }) => {
  const sizeClasses = {
    sm: "h-5 w-5 border-2",
    md: "h-8 w-8 border-[3px]",
    lg: "h-12 w-12 border-4",
  };

  return (
    <div className={`flex flex-col items-center justify-center py-12 ${className}`}>
      <div
        className={`${sizeClasses[size] || sizeClasses.md} animate-spin rounded-full border-solid border-theme/30 border-r-theme align-[-0.125em] motion-reduce:animate-[spin_1.5s_linear_infinite]`}
        role="status"
        aria-label={text}
      />
      {text && (
        <p className="mt-4 text-sm text-gray-500 dark:text-dark-muted animate-pulse" aria-hidden="true">
          {text}
        </p>
      )}
    </div>
  );
};

export default Loading;
