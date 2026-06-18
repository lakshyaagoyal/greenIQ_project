import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { IoMdSchool } from "react-icons/io";
import { FaHome, FaArrowLeft, FaSearch } from "react-icons/fa";

const NotFound = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-green-50 dark:from-dark-bg dark:via-gray-900 dark:to-dark-bg flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center max-w-lg"
      >
        {/* Logo */}
        <Link to="/" aria-label="GreenIQ - Go to homepage" className="inline-block mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-green-500 to-emerald-600 rounded-2xl shadow-lg">
            <IoMdSchool className="text-white text-3xl" />
          </div>
        </Link>

        {/* 404 visual */}
        <div className="relative mb-8">
          <div className="text-[120px] md:text-[160px] font-bold text-gray-100 dark:text-gray-800 select-none">
            404
          </div>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="bg-white dark:bg-dark-card rounded-2xl shadow-xl p-6 -mt-4">
              <div className="text-5xl mb-2">🌿</div>
              <p className="text-xl font-bold text-gray-800 dark:text-dark-text">
                Page Not Found
              </p>
            </div>
          </div>
        </div>

        <p className="text-gray-500 dark:text-dark-muted mb-8 max-w-sm mx-auto leading-relaxed">
          Looks like this page wandered off the learning path. Let's get you back on track.
        </p>

        {/* Action buttons */}
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <button
            onClick={() => navigate(-1)}
            aria-label="Go back to previous page"
            className="flex items-center justify-center gap-2 px-6 py-3 bg-white dark:bg-dark-card border border-gray-200 dark:border-dark-border rounded-xl text-gray-700 dark:text-dark-text hover:bg-gray-50 dark:hover:bg-dark-border transition-all shadow-sm"
          >
            <FaArrowLeft className="text-sm" />
            Go Back
          </button>

          <Link
            to="/"
            className="flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-xl hover:from-green-700 hover:to-emerald-700 transition-all shadow-lg shadow-green-200 dark:shadow-green-900/30"
          >
            <FaHome />
            Home Page
          </Link>

          <Link
            to="/contact"
            className="flex items-center justify-center gap-2 px-6 py-3 bg-white dark:bg-dark-card border border-gray-200 dark:border-dark-border rounded-xl text-gray-700 dark:text-dark-text hover:bg-gray-50 dark:hover:bg-dark-border transition-all shadow-sm"
          >
            <FaSearch />
            Contact Us
          </Link>
        </div>

        {/* Quick links */}
        <div className="mt-10 pt-8 border-t border-gray-100 dark:border-dark-border">
          <p className="text-sm text-gray-400 dark:text-dark-muted mb-4">
            Try these popular pages instead:
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            {[
              { to: "/about", label: "About Us" },
              { to: "/faculty", label: "Faculty" },
              { to: "/exams", label: "Exams" },
              { to: "/notices", label: "Notices" },
              { to: "/calendar", label: "Calendar" },
            ].map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className="px-4 py-2 bg-gray-100 dark:bg-dark-card rounded-full text-sm text-gray-600 dark:text-dark-muted hover:bg-green-100 dark:hover:bg-green-900/30 hover:text-green-700 dark:hover:text-green-300 transition-all"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default NotFound;
