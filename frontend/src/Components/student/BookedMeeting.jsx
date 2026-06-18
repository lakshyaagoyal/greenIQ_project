import React from "react";
import { FaUserGraduate, FaStickyNote } from "react-icons/fa";

function BookedMeeting({ notes, name, status }) {
  const statusColor = {
    requested: "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/50 dark:text-yellow-300",
    confirmed: "bg-green-100 text-green-700 dark:bg-green-900/50 dark:text-green-300",
    cancelled: "bg-red-100 text-red-700 dark:bg-red-900/50 dark:text-red-300",
    completed: "bg-blue-100 text-blue-700 dark:bg-blue-900/50 dark:text-blue-300",
  };

  const statusBadge = statusColor[status?.toLowerCase()] || "bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-300";

  return (
    <div className="bg-white dark:bg-dark-card rounded-2xl shadow-md border border-gray-100 dark:border-dark-border p-6 hover:shadow-lg transition-all duration-200">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-emerald-600 rounded-xl flex items-center justify-center shadow-md">
            <FaUserGraduate className="text-white text-xl" />
          </div>
          <div>
            <h3 className="font-bold text-gray-800 dark:text-dark-text text-lg">{name || "Unknown Mentor"}</h3>
            <p className="text-xs text-gray-400 dark:text-dark-muted">Scheduled Meeting</p>
          </div>
        </div>
        <span className={`px-3 py-1.5 rounded-full text-xs font-bold ${statusBadge}`}>
          {status || "Pending"}
        </span>
      </div>

      {notes && (
        <div className="flex items-start gap-2 mt-3 pt-3 border-t border-gray-100 dark:border-dark-border">
          <FaStickyNote className="text-gray-400 dark:text-dark-muted mt-0.5 flex-shrink-0" />
          <p className="text-sm text-gray-600 dark:text-dark-muted leading-relaxed">{notes}</p>
        </div>
      )}

      {!notes && (
        <div className="text-sm text-gray-400 dark:text-dark-muted italic mt-3 pt-3 border-t border-gray-100 dark:border-dark-border">
          No additional notes
        </div>
      )}
    </div>
  );
}

export default BookedMeeting;
