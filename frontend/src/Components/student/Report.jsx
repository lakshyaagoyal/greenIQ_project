import React from "react";
import { GetUserQuery } from "../../api/user";

const Report = () => {
  const data = GetUserQuery();
  const user = data?.data;

  return (
    <div className="base-container py-[5vh] dark:text-dark-text transition-colors duration-200">
      <h1 className="text-3xl font-merri mb-8 dark:text-dark-text">My Reports</h1>
      <div className="max-w-4xl mx-auto">
        {user ? (
          <div className="bg-white dark:bg-dark-card shadow-lg dark:shadow-gray-900/30 rounded-lg p-8 text-center transition-colors duration-200">
            <h2 className="text-2xl font-bold text-gray-800 dark:text-dark-text mb-4">Progress Reports</h2>
            <p className="text-gray-500 dark:text-dark-muted mb-6">Track your academic performance and test results here.</p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-green-50 p-6 rounded-lg">
                <h3 className="text-lg font-semibold text-gray-800 dark:text-dark-text">Tests Taken</h3>
                <p className="text-3xl font-bold text-theme mt-2">0</p>
              </div>
              <div className="bg-blue-50 p-6 rounded-lg">
                <h3 className="text-lg font-semibold text-gray-800">Average Score</h3>
                <p className="text-3xl font-bold text-blue-500 mt-2">--</p>
              </div>
              <div className="bg-purple-50 p-6 rounded-lg">
                <h3 className="text-lg font-semibold text-gray-800">Courses Completed</h3>
                <p className="text-3xl font-bold text-purple-500 mt-2">0</p>
              </div>
            </div>
          </div>
        ) : (
          <p className="text-gray-500">Please log in to view your reports.</p>
        )}
      </div>
    </div>
  );
};

export default Report;
