import React from "react";
import { FaSearch } from "react-icons/fa";

/**
 * Searchbox — A reusable search input with icon and dark mode support.
 */
const Searchbox = ({ text = "Search...", searchQuery, setSearchQuery }) => {
  return (
    <div className="relative my-5 mx-auto md:w-[500px] transition-colors duration-200">
      <div className="flex items-center border-2 dark:border-dark-border bg-white dark:bg-dark-card rounded-full px-5 py-2.5 shadow-sm dark:shadow-gray-900/20">
        <FaSearch className="text-gray-400 dark:text-dark-muted text-sm mr-3 flex-shrink-0" />
        <input
          type="text"
          id="search-input"
          name="search"
          placeholder={text}
          className="w-full outline-none bg-transparent text-gray-700 dark:text-dark-text placeholder-gray-400 dark:placeholder-dark-muted text-sm"
          onChange={(e) => setSearchQuery(e.target.value)}
          value={searchQuery}
        />
      </div>
    </div>
  );
};

export default Searchbox;
