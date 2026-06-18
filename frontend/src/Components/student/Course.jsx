import { useCoursesQuery } from "../../api/course";
import Error from "../Error";
import SkeletonLoader from "../SkeletonLoader";
import Searchbox from "../SearchBox";
import React, { useState } from "react";
import { GetUserQuery } from "../../api/user";
import { SiBookstack } from "react-icons/si";
import { HiOutlineSearch } from "react-icons/hi";

function Courses() {
  const userData = GetUserQuery();
  const user = userData?.data;
  const classname = user?.classname || "11";
  
  const { data, isLoading, isError } = useCoursesQuery(classname);
  const [searchQuery, setSearchQuery] = useState("");

  if (isError) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <Error />
      </div>
    );
  }

  if (!isLoading && data && data.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px] text-center">
        <SiBookstack className="text-5xl text-gray-300 dark:text-dark-muted mb-4" />
        <h3 className="text-lg font-semibold text-gray-700 dark:text-dark-text mb-1">No Courses Found</h3>
        <p className="text-sm text-gray-500 dark:text-dark-muted">Courses not found for your class.</p>
      </div>
    );
  }

  return (
    <div>
      {isLoading ? (
        <SkeletonLoader type="card" count={6} />
      ) : (
        <div className="space-y-6">
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Courses</h1>
              <p className="text-sm text-gray-500 dark:text-dark-muted mt-1">
                Browse courses for Class {classname}
              </p>
            </div>
            <div className="relative w-full sm:w-72">
              <HiOutlineSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Search courses..."
                className="w-full pl-10 pr-4 py-2.5 bg-white dark:bg-dark-card border border-gray-200 dark:border-dark-border rounded-xl text-sm text-gray-900 dark:text-dark-text placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500 transition-all"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>

          {/* Course Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {data
              ?.filter((course) =>
                course.name?.toLowerCase().includes(searchQuery.toLowerCase())
              )
              .map((course) => (
                <div
                  key={course.id}
                  className="group bg-white dark:bg-dark-card rounded-xl border border-gray-100 dark:border-dark-border overflow-hidden hover:shadow-lg hover:border-emerald-200 dark:hover:border-emerald-800 transition-all duration-300 hover:-translate-y-0.5"
                >
                  {/* Image section */}
                  <div
                    className="h-40 bg-gray-100 dark:bg-dark-border bg-cover bg-center relative"
                    style={{ backgroundImage: `url(${course.img})` }}
                  >
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                    <div className="absolute bottom-3 left-3 opacity-0 group-hover:opacity-100 transition-opacity">
                      <span className="px-2.5 py-1 bg-white/90 text-gray-800 text-xs font-medium rounded-lg">
                        View Details
                      </span>
                    </div>
                  </div>

                  {/* Content section */}
                  <div className="p-5">
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-1 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                      {course.name}
                    </h3>
                    <p className="text-sm text-gray-500 dark:text-dark-muted line-clamp-2">
                      {course.description}
                    </p>
                  </div>
                </div>
              ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default Courses;
