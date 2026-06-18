import React from "react";

/**
 * Error — A centered error message component with dark mode support.
 * Optionally accepts a custom message.
 */
const Error = ({ message = "Something went wrong. Please try again.", icon = "😕", onRetry }) => {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-4 text-center" role="alert">
      <div className="text-6xl mb-4" aria-hidden="true">{icon}</div>
      <h3 className="text-xl font-bold text-gray-700 dark:text-dark-text mb-2">
        Oops!
      </h3>
      <p className="text-gray-500 dark:text-dark-muted max-w-md mb-6 leading-relaxed">
        {message}
      </p>
      {onRetry && (
        <button
          onClick={onRetry}
          className="px-6 py-2.5 bg-theme text-white rounded-xl hover:bg-green-700 transition-colors duration-200 font-medium text-sm"
        >
          Try Again
        </button>
      )}
    </div>
  );
};

export default Error;
