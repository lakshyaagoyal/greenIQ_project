import React from "react";
import { motion } from "framer-motion";
import { IoMdSchool } from "react-icons/io";
import { FaHome, FaRedo } from "react-icons/fa";

/**
 * ServerError — 500 error page.
 * Uses anchor tags (not <Link>) because this component renders outside
 * the BrowserRouter context (inside ErrorBoundary).
 */
const ServerError = ({ errorMessage, onRetry }) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-red-50 dark:from-dark-bg dark:via-gray-900 dark:to-dark-bg flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center max-w-lg"
      >
        <a href="/" className="inline-block mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-red-500 to-orange-600 rounded-2xl shadow-lg">
            <IoMdSchool className="text-white text-3xl" />
          </div>
        </a>

        <div className="mb-8">
          <div className="text-[100px] md:text-[140px] font-bold text-gray-100 dark:text-gray-800 select-none leading-none">
            500
          </div>
          <div className="-mt-10">
            <div className="inline-block bg-white dark:bg-dark-card rounded-2xl shadow-xl px-8 py-4">
              <div className="text-4xl mb-1">⚠️</div>
              <p className="text-xl font-bold text-gray-800 dark:text-dark-text">
                Something went wrong
              </p>
            </div>
          </div>
        </div>

        <p className="text-gray-500 dark:text-dark-muted mb-6 max-w-sm mx-auto leading-relaxed">
          We encountered an unexpected error. Our team has been notified and we're working on a fix.
        </p>

        {errorMessage && (
          <details className="text-left mb-6 max-w-md mx-auto">
            <summary className="cursor-pointer text-sm text-gray-400 dark:text-dark-muted hover:text-gray-600 dark:hover:text-dark-text transition-colors">
              Error details
            </summary>
            <pre className="mt-2 p-3 bg-gray-100 dark:bg-dark-border rounded-lg text-xs text-red-600 dark:text-red-400 overflow-auto max-h-32">
              {errorMessage}
            </pre>
          </details>
        )}

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          {onRetry && (
            <button
              onClick={onRetry}
              className="flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-red-600 to-orange-600 text-white rounded-xl hover:from-red-700 hover:to-orange-700 transition-all shadow-lg shadow-red-200 dark:shadow-red-900/30"
            >
              <FaRedo />
              Try Again
            </button>
          )}

          <a
            href="/"
            className="flex items-center justify-center gap-2 px-6 py-3 bg-white dark:bg-dark-card border border-gray-200 dark:border-dark-border rounded-xl text-gray-700 dark:text-dark-text hover:bg-gray-50 dark:hover:bg-dark-border transition-all shadow-sm"
          >
            <FaHome />
            Home Page
          </a>
        </div>

        <div className="mt-10 text-sm text-gray-400 dark:text-dark-muted">
          <p>If the problem persists, please <a href="/contact" className="text-green-600 hover:text-green-700 transition-colors">contact support</a>.</p>
        </div>
      </motion.div>
    </div>
  );
};

export default ServerError;
