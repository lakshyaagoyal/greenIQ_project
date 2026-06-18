import React, { useState, useEffect } from "react";
import { getMyFees } from "../api/admin";
import { GetUserQuery } from "../api/user";
import SkeletonLoader from "../Components/SkeletonLoader";
import DownloadReport from "../Components/DownloadReport";
import PrintTable from "../Components/PrintTable";

const StudentFees = () => {
  const [feesData, setFeesData] = useState(null);
  const [loading, setLoading] = useState(true);
  const userQuery = GetUserQuery();
  const user = userQuery?.data;

  useEffect(() => {
    const fetchFees = async () => {
      try {
        const res = await getMyFees();
        setFeesData(res.message);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchFees();
  }, []);

  if (loading) return <div className="base-container py-8"><SkeletonLoader type="card" count={4} /></div>;

  return (
    <div className="base-container py-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-800 dark:text-white">Fee Structure & Payments</h1>
      </div>

      {feesData?.fees?.length > 0 ? (
        <DownloadReport
          title={`${user?.name || "Student"} - Fee Statement`}
          subtitle={`Academic Year 2024-2025 | Generated on ${new Date().toLocaleDateString()}`}
          fileName={`fee_statement_${user?.name || "student"}`}
        >
          {feesData?.summary && (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
              <div className="bg-blue-50 dark:bg-blue-900/30 p-6 rounded-xl text-center">
                <div className="text-3xl font-bold text-blue-600 dark:text-blue-400">${(feesData.summary.totalAmount || 0).toLocaleString()}</div>
                <div className="text-gray-500 dark:text-dark-muted text-sm">Total Fees</div>
              </div>
              <div className="bg-green-50 dark:bg-green-900/30 p-6 rounded-xl text-center">
                <div className="text-3xl font-bold text-green-600 dark:text-green-400">${(feesData.summary.totalPaid || 0).toLocaleString()}</div>
                <div className="text-gray-500 dark:text-dark-muted text-sm">Paid</div>
              </div>
              <div className="bg-red-50 dark:bg-red-900/30 p-6 rounded-xl text-center">
                <div className="text-3xl font-bold text-red-600 dark:text-red-400">${((feesData.summary.totalAmount || 0) - (feesData.summary.totalPaid || 0)).toLocaleString()}</div>
                <div className="text-gray-500 dark:text-dark-muted text-sm">Due</div>
              </div>
              <div className="bg-yellow-50 dark:bg-yellow-900/30 p-6 rounded-xl text-center">
                <div className="text-3xl font-bold text-yellow-600 dark:text-yellow-400">{feesData.summary.totalRecords}</div>
                <div className="text-gray-500 dark:text-dark-muted text-sm">Records</div>
              </div>
            </div>
          )}

          <div className="bg-white dark:bg-dark-card rounded-xl shadow-md overflow-hidden transition-colors duration-200">
            <PrintTable
              columns={[
                { key: "feeType", label: "Fee Type", className: "font-medium" },
                { key: "amount", label: "Amount", render: (f) => `$${f.amount}` },
                { key: "paidAmount", label: "Paid", render: (f) => `$${f.paidAmount}` },
                { key: "dueDate", label: "Due Date", render: (f) => f.dueDate ? new Date(f.dueDate).toLocaleDateString() : "-" },
                { key: "status", label: "Status", render: (f) => (
                  <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                    f.status === "PAID" ? "bg-green-100 dark:bg-green-900/50 text-green-700 dark:text-green-300" :
                    f.status === "PARTIAL" ? "bg-blue-100 dark:bg-blue-900/50 text-blue-700 dark:text-blue-300" :
                    f.status === "OVERDUE" ? "bg-red-100 dark:bg-red-900/50 text-red-700 dark:text-red-300" :
                    "bg-yellow-100 dark:bg-yellow-900/50 text-yellow-700 dark:text-yellow-300"
                  }`}>{f.status}</span>
                )},
              ]}
              data={feesData?.fees || []}
              emptyMessage="No fee records found."
            />
          </div>
        </DownloadReport>
      ) : (
        <>
          {feesData?.summary && (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
              <div className="bg-blue-50 dark:bg-blue-900/30 p-6 rounded-xl text-center">
                <div className="text-3xl font-bold text-blue-600 dark:text-blue-400">${(feesData.summary.totalAmount || 0).toLocaleString()}</div>
                <div className="text-gray-500 dark:text-dark-muted text-sm">Total Fees</div>
              </div>
              <div className="bg-green-50 dark:bg-green-900/30 p-6 rounded-xl text-center">
                <div className="text-3xl font-bold text-green-600 dark:text-green-400">${(feesData.summary.totalPaid || 0).toLocaleString()}</div>
                <div className="text-gray-500 dark:text-dark-muted text-sm">Paid</div>
              </div>
              <div className="bg-red-50 dark:bg-red-900/30 p-6 rounded-xl text-center">
                <div className="text-3xl font-bold text-red-600 dark:text-red-400">${((feesData.summary.totalAmount || 0) - (feesData.summary.totalPaid || 0)).toLocaleString()}</div>
                <div className="text-gray-500 dark:text-dark-muted text-sm">Due</div>
              </div>
              <div className="bg-yellow-50 dark:bg-yellow-900/30 p-6 rounded-xl text-center">
                <div className="text-3xl font-bold text-yellow-600 dark:text-yellow-400">{feesData.summary.totalRecords}</div>
                <div className="text-gray-500 dark:text-dark-muted text-sm">Records</div>
              </div>
            </div>
          )}

          <div className="bg-white dark:bg-dark-card rounded-xl shadow-md overflow-hidden transition-colors duration-200">
            <PrintTable
              columns={[
                { key: "feeType", label: "Fee Type" },
                { key: "amount", label: "Amount", render: (f) => `$${f.amount}` },
                { key: "paidAmount", label: "Paid", render: (f) => `$${f.paidAmount}` },
                { key: "dueDate", label: "Due Date", render: (f) => f.dueDate ? new Date(f.dueDate).toLocaleDateString() : "-" },
                { key: "status", label: "Status", render: (f) => (
                  <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                    f.status === "PAID" ? "bg-green-100 dark:bg-green-900/50 text-green-700 dark:text-green-300" :
                    f.status === "PARTIAL" ? "bg-blue-100 dark:bg-blue-900/50 text-blue-700 dark:text-blue-300" :
                    f.status === "OVERDUE" ? "bg-red-100 dark:bg-red-900/50 text-red-700 dark:text-red-300" :
                    "bg-yellow-100 dark:bg-yellow-900/50 text-yellow-700 dark:text-yellow-300"
                  }`}>{f.status}</span>
                )},
              ]}
              data={feesData?.fees || []}
              emptyMessage="No fee records found."
            />
          </div>
        </>
      )}
    </div>
  );
};

export default StudentFees;
