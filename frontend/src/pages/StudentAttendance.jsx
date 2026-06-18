import React, { useState, useEffect } from "react";
import { getMyAttendance } from "../api/admin";
import { GetUserQuery } from "../api/user";
import SkeletonLoader from "../Components/SkeletonLoader";
import DownloadReport from "../Components/DownloadReport";
import PrintTable from "../Components/PrintTable";

const StudentAttendance = () => {
  const userData = GetUserQuery();
  const user = userData?.data;
  const [attendance, setAttendance] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAttendance = async () => {
      try {
        const res = await getMyAttendance();
        setAttendance(res.message);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchAttendance();
  }, []);

  if (loading) return <div className="base-container py-8"><SkeletonLoader type="card" count={4} /></div>;

  return (
    <div className="base-container py-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-800 dark:text-white">My Attendance</h1>
      </div>

      {attendance?.records?.length > 0 ? (
        <DownloadReport
          title={`${user?.name || "Student"} - Attendance Report`}
          subtitle={`Generated on ${new Date().toLocaleDateString()}`}
          fileName={`attendance_${user?.name || "student"}`}
        >
          {attendance?.summary && (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
              <div className="bg-green-50 dark:bg-green-900/30 p-6 rounded-xl text-center">
                <div className="text-3xl font-bold text-green-600 dark:text-green-400">{attendance.summary.present}</div>
                <div className="text-gray-500 dark:text-dark-muted text-sm">Present</div>
              </div>
              <div className="bg-red-50 dark:bg-red-900/30 p-6 rounded-xl text-center">
                <div className="text-3xl font-bold text-red-600 dark:text-red-400">{attendance.summary.absent}</div>
                <div className="text-gray-500 dark:text-dark-muted text-sm">Absent</div>
              </div>
              <div className="bg-yellow-50 dark:bg-yellow-900/30 p-6 rounded-xl text-center">
                <div className="text-3xl font-bold text-yellow-600 dark:text-yellow-400">{attendance.summary.late}</div>
                <div className="text-gray-500 dark:text-dark-muted text-sm">Late</div>
              </div>
              <div className="bg-blue-50 dark:bg-blue-900/30 p-6 rounded-xl text-center">
                <div className="text-3xl font-bold text-blue-600 dark:text-blue-400">{attendance.summary.percentage}%</div>
                <div className="text-gray-500 dark:text-dark-muted text-sm">Attendance %</div>
              </div>
            </div>
          )}

          <div className="bg-white dark:bg-dark-card rounded-xl shadow-md overflow-hidden transition-colors duration-200">
            <PrintTable
              columns={[
                { key: "date", label: "Date", render: (r) => new Date(r.date).toLocaleDateString() },
                { key: "status", label: "Status", render: (r) => (
                  <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                    r.status === "PRESENT" ? "bg-green-100 dark:bg-green-900/50 text-green-700 dark:text-green-300" :
                    r.status === "ABSENT" ? "bg-red-100 dark:bg-red-900/50 text-red-700 dark:text-red-300" :
                    r.status === "LATE" ? "bg-yellow-100 dark:bg-yellow-900/50 text-yellow-700 dark:text-yellow-300" :
                    "bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300"
                  }`}>{r.status}</span>
                )},
              ]}
              data={attendance?.records || []}
              emptyMessage="No attendance records found."
            />
          </div>
        </DownloadReport>
      ) : (
        <>
          {attendance?.summary && (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
              <div className="bg-green-50 dark:bg-green-900/30 p-6 rounded-xl text-center">
                <div className="text-3xl font-bold text-green-600 dark:text-green-400">{attendance.summary.present}</div>
                <div className="text-gray-500 dark:text-dark-muted text-sm">Present</div>
              </div>
              <div className="bg-red-50 dark:bg-red-900/30 p-6 rounded-xl text-center">
                <div className="text-3xl font-bold text-red-600 dark:text-red-400">{attendance.summary.absent}</div>
                <div className="text-gray-500 dark:text-dark-muted text-sm">Absent</div>
              </div>
              <div className="bg-yellow-50 dark:bg-yellow-900/30 p-6 rounded-xl text-center">
                <div className="text-3xl font-bold text-yellow-600 dark:text-yellow-400">{attendance.summary.late}</div>
                <div className="text-gray-500 dark:text-dark-muted text-sm">Late</div>
              </div>
              <div className="bg-blue-50 dark:bg-blue-900/30 p-6 rounded-xl text-center">
                <div className="text-3xl font-bold text-blue-600 dark:text-blue-400">{attendance.summary.percentage}%</div>
                <div className="text-gray-500 dark:text-dark-muted text-sm">Attendance %</div>
              </div>
            </div>
          )}

          <div className="bg-white dark:bg-dark-card rounded-xl shadow-md overflow-hidden transition-colors duration-200">
            <PrintTable
              columns={[
                { key: "date", label: "Date", render: (r) => new Date(r.date).toLocaleDateString() },
                { key: "status", label: "Status", render: (r) => (
                  <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                    r.status === "PRESENT" ? "bg-green-100 dark:bg-green-900/50 text-green-700 dark:text-green-300" :
                    r.status === "ABSENT" ? "bg-red-100 dark:bg-red-900/50 text-red-700 dark:text-red-300" :
                    r.status === "LATE" ? "bg-yellow-100 dark:bg-yellow-900/50 text-yellow-700 dark:text-yellow-300" :
                    "bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300"
                  }`}>{r.status}</span>
                )},
              ]}
              data={attendance?.records || []}
              emptyMessage="No attendance records found."
            />
          </div>
        </>
      )}
    </div>
  );
};

export default StudentAttendance;
