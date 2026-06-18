import React, { useEffect, useState } from "react";
import { useTestsQuery } from "../../api/test";
import Error from "../Error";
import SkeletonLoader from "../SkeletonLoader";
import { AiFillEye, AiOutlineSearch } from "react-icons/ai";
import { PiExamFill } from "react-icons/pi";
import TestViewer from "./TestViewer";

const Test = () => {
  const queries = useTestsQuery();
  const { data, isLoading, isError } = queries;
  const [test, setTest] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTest, setActiveTest] = useState(null);

  useEffect(() => {
    setTest(data);
  }, [data]);

  const filteredTests = test?.filter((item) =>
    item.subject?.name?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (isError) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <Error />
      </div>
    );
  }

  return (
    <div>
      {isLoading ? (
        <SkeletonLoader type="table" count={5} />
      ) : (
        <div className="space-y-6">
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Available Tests</h1>
              <p className="text-sm text-gray-500 dark:text-dark-muted mt-1">
                Attempt tests and track your progress
              </p>
            </div>
            <div className="relative w-full sm:w-72">
              <AiOutlineSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Search by subject..."
                className="w-full pl-10 pr-4 py-2.5 bg-white dark:bg-dark-card border border-gray-200 dark:border-dark-border rounded-xl text-sm text-gray-900 dark:text-dark-text placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500 transition-all"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>

          {/* Empty state */}
          {(!filteredTests || filteredTests.length === 0) ? (
            <div className="flex flex-col items-center justify-center min-h-[300px] text-center">
              <PiExamFill className="text-5xl text-gray-300 dark:text-dark-muted mb-4" />
              <h3 className="text-lg font-semibold text-gray-700 dark:text-dark-text mb-1">No Tests Available</h3>
              <p className="text-sm text-gray-500 dark:text-dark-muted">Check back later for new tests.</p>
            </div>
          ) : (
            <div className="overflow-hidden rounded-xl border border-gray-100 dark:border-dark-border bg-white dark:bg-dark-card shadow-sm">
              <table className="w-full">
                <thead>
                  <tr className="bg-gray-50 dark:bg-dark-border">
                    <th className="px-4 py-3.5 text-left text-xs font-semibold text-gray-500 dark:text-dark-muted uppercase tracking-wider">Subject</th>
                    <th className="px-4 py-3.5 text-left text-xs font-semibold text-gray-500 dark:text-dark-muted uppercase tracking-wider">Description</th>
                    <th className="px-4 py-3.5 text-left text-xs font-semibold text-gray-500 dark:text-dark-muted uppercase tracking-wider hidden md:table-cell">Date</th>
                    <th className="px-4 py-3.5 text-left text-xs font-semibold text-gray-500 dark:text-dark-muted uppercase tracking-wider hidden md:table-cell">Created By</th>
                    <th className="px-4 py-3.5 text-right text-xs font-semibold text-gray-500 dark:text-dark-muted uppercase tracking-wider">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 dark:divide-dark-border">
                  {filteredTests?.map((item) => (
                    <tr key={item.id} className="hover:bg-gray-50 dark:hover:bg-dark-border/50 transition-colors">
                      <td className="px-4 py-3.5">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 bg-emerald-100 dark:bg-emerald-900/30 rounded-lg flex items-center justify-center">
                            <PiExamFill className="text-emerald-600 dark:text-emerald-400 text-sm" />
                          </div>
                          <span className="text-sm font-medium text-gray-900 dark:text-white">
                            {item.subject?.name}
                          </span>
                        </div>
                      </td>
                      <td className="px-4 py-3.5 text-sm text-gray-600 dark:text-dark-muted max-w-[200px] truncate">
                        {item.description}
                      </td>
                      <td className="px-4 py-3.5 text-sm text-gray-500 dark:text-dark-muted hidden md:table-cell">
                        {new Date(item?.createdAt).toLocaleDateString("en-US", {
                          year: "numeric",
                          month: "long",
                          day: "numeric",
                        })}
                      </td>
                      <td className="px-4 py-3.5 text-sm text-gray-500 dark:text-dark-muted hidden md:table-cell">
                        {item.owner?.name}
                      </td>
                      <td className="px-4 py-3.5 text-right">
                        <button
                          onClick={() => setActiveTest({ id: item.id, title: item.title })}
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 text-sm font-medium text-emerald-600 bg-emerald-50 dark:bg-emerald-900/20 hover:bg-emerald-100 dark:hover:bg-emerald-900/30 rounded-lg transition-all"
                          aria-label={`View test: ${item.title}`}
                        >
                          <AiFillEye />
                          View
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {activeTest && (
        <TestViewer
          testId={activeTest.id}
          testTitle={activeTest.title}
          onClose={() => setActiveTest(null)}
        />
      )}
    </div>
  );
};

export default Test;
