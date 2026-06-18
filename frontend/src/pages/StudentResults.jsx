import React, { useState, useEffect } from "react";
import { getMyResults } from "../api/admin";
import { GetUserQuery } from "../api/user";
import SkeletonLoader from "../Components/SkeletonLoader";
import DownloadReport from "../Components/DownloadReport";
import PrintTable from "../Components/PrintTable";

const StudentResults = () => {
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(true);
  const userQuery = GetUserQuery();
  const user = userQuery?.data;

  useEffect(() => {
    const fetchResults = async () => {
      try {
        const res = await getMyResults();
        setResults(res.message);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchResults();
  }, []);

  if (loading) return <div className="base-container py-8"><SkeletonLoader type="card" count={4} /></div>;

  return (
    <div className="base-container py-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-800 dark:text-white">My Exam Results</h1>
      </div>

      {results?.results?.length > 0 ? (
        <DownloadReport
          title={`${user?.name || "Student"} - Exam Results`}
          subtitle={`Academic Year 2024-2025 | Generated on ${new Date().toLocaleDateString()}`}
          fileName={`exam_results_${user?.name || "student"}`}
        >
          {results?.summary && (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
              <div className="bg-blue-50 dark:bg-blue-900/30 p-6 rounded-xl text-center">
                <div className="text-3xl font-bold text-blue-600 dark:text-blue-400">{results.summary.totalExams}</div>
                <div className="text-gray-500 dark:text-dark-muted text-sm">Total Exams</div>
              </div>
              <div className="bg-green-50 dark:bg-green-900/30 p-6 rounded-xl text-center">
                <div className="text-3xl font-bold text-green-600 dark:text-green-400">{results.summary.obtainedMarks}</div>
                <div className="text-gray-500 dark:text-dark-muted text-sm">Marks Obtained</div>
              </div>
              <div className="bg-purple-50 dark:bg-purple-900/30 p-6 rounded-xl text-center">
                <div className="text-3xl font-bold text-purple-600 dark:text-purple-400">{results.summary.totalMarks}</div>
                <div className="text-gray-500 dark:text-dark-muted text-sm">Total Marks</div>
              </div>
              <div className="bg-orange-50 dark:bg-orange-900/30 p-6 rounded-xl text-center">
                <div className="text-3xl font-bold text-orange-600 dark:text-orange-400">{results.summary.percentage}%</div>
                <div className="text-gray-500 dark:text-dark-muted text-sm">Overall %</div>
              </div>
            </div>
          )}

          <div className="bg-white dark:bg-dark-card rounded-xl shadow-md overflow-hidden transition-colors duration-200">
            <PrintTable
              columns={[
                { key: "examName", label: "Exam", className: "text-left font-medium" },
                { key: "subject", label: "Subject" },
                { key: "examDate", label: "Date", render: (r) => new Date(r.examDate).toLocaleDateString() },
                { key: "marksObtained", label: "Marks", render: (r) => <><span className="font-bold dark:text-dark-text">{r.marksObtained}</span><span className="text-gray-400 dark:text-dark-muted"> / {r.totalMarks}</span></> },
                { key: "grade", label: "Grade", render: (r) => (
                  <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                    r.grade === "A+" ? "bg-green-100 dark:bg-green-900/50 text-green-700 dark:text-green-300" :
                    r.grade === "A" ? "bg-blue-100 dark:bg-blue-900/50 text-blue-700 dark:text-blue-300" :
                    r.grade === "B+" || r.grade === "B" ? "bg-yellow-100 dark:bg-yellow-900/50 text-yellow-700 dark:text-yellow-300" :
                    "bg-red-100 dark:bg-red-900/50 text-red-700 dark:text-red-300"
                  }`}>{r.grade || "-"}</span>
                )},
              ]}
              data={results?.results || []}
              emptyMessage="No results found."
            />
          </div>
        </DownloadReport>
      ) : (
        <>
          {results?.summary && (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
              <div className="bg-blue-50 dark:bg-blue-900/30 p-6 rounded-xl text-center">
                <div className="text-3xl font-bold text-blue-600 dark:text-blue-400">{results.summary.totalExams}</div>
                <div className="text-gray-500 dark:text-dark-muted text-sm">Total Exams</div>
              </div>
              <div className="bg-green-50 dark:bg-green-900/30 p-6 rounded-xl text-center">
                <div className="text-3xl font-bold text-green-600 dark:text-green-400">{results.summary.obtainedMarks}</div>
                <div className="text-gray-500 dark:text-dark-muted text-sm">Marks Obtained</div>
              </div>
              <div className="bg-purple-50 dark:bg-purple-900/30 p-6 rounded-xl text-center">
                <div className="text-3xl font-bold text-purple-600 dark:text-purple-400">{results.summary.totalMarks}</div>
                <div className="text-gray-500 dark:text-dark-muted text-sm">Total Marks</div>
              </div>
              <div className="bg-orange-50 dark:bg-orange-900/30 p-6 rounded-xl text-center">
                <div className="text-3xl font-bold text-orange-600 dark:text-orange-400">{results.summary.percentage}%</div>
                <div className="text-gray-500 dark:text-dark-muted text-sm">Overall %</div>
              </div>
            </div>
          )}

          <div className="bg-white dark:bg-dark-card rounded-xl shadow-md overflow-hidden transition-colors duration-200">
            <PrintTable
              columns={[
                { key: "examName", label: "Exam" },
                { key: "subject", label: "Subject" },
                { key: "examDate", label: "Date", render: (r) => new Date(r.examDate).toLocaleDateString() },
                { key: "marksObtained", label: "Marks", render: (r) => <><span className="font-bold dark:text-dark-text">{r.marksObtained}</span><span className="text-gray-400 dark:text-dark-muted"> / {r.totalMarks}</span></> },
                { key: "grade", label: "Grade", render: (r) => (
                  <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                    r.grade === "A+" ? "bg-green-100 dark:bg-green-900/50 text-green-700 dark:text-green-300" :
                    r.grade === "A" ? "bg-blue-100 dark:bg-blue-900/50 text-blue-700 dark:text-blue-300" :
                    r.grade === "B+" || r.grade === "B" ? "bg-yellow-100 dark:bg-yellow-900/50 text-yellow-700 dark:text-yellow-300" :
                    "bg-red-100 dark:bg-red-900/50 text-red-700 dark:text-red-300"
                  }`}>{r.grade || "-"}</span>
                )},
              ]}
              data={results?.results || []}
              emptyMessage="No results found."
            />
          </div>
        </>
      )}
    </div>
  );
};

export default StudentResults;
