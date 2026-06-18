import React from "react";

/**
 * PrintTable Component
 *
 * A reusable, dark-mode-aware table component.
 *
 * @param {Object} props
 * @param {Array<{key: string, label: string, render?: Function, className?: string}>} props.columns - Column definitions
 * @param {Array<Object>} props.data - Table data rows
 * @param {string} props.emptyMessage - Message when no data
 * @param {boolean} props.compact - Compact mode for dense data
 * @param {string} props.className - Additional classes for the wrapper
 */
const PrintTable = ({
  columns = [],
  data = [],
  emptyMessage = "No data found.",
  compact = false,
  className = "",
}) => {
  if (!data || data.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="text-4xl mb-3">📋</div>
        <p className="text-gray-400 dark:text-dark-muted">{emptyMessage}</p>
      </div>
    );
  }

  return (
    <div className={`overflow-x-auto ${className}`}>
      <table className="w-full">
        <thead>
          <tr className="bg-gray-50 dark:bg-dark-border">
            {columns.map((col) => (
              <th
                key={col.key}
                className={`text-left font-semibold text-gray-600 dark:text-dark-muted uppercase tracking-wider ${
                  compact ? "px-2 py-1.5 text-[10px]" : "px-4 py-3 text-xs"
                } ${col.className || ""}`}
              >
                {col.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100 dark:divide-dark-border">
          {data.map((row, index) => (
            <tr
              key={row.id || index}
              className="hover:bg-gray-50 dark:hover:bg-dark-border transition-colors duration-150"
            >
              {columns.map((col) => (
                <td
                  key={col.key}
                  className={`text-gray-700 dark:text-dark-text ${
                    compact ? "px-2 py-1" : "px-4 py-3 text-sm"
                  }`}
                >
                  {col.render ? col.render(row) : row[col.key] ?? "-"}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default PrintTable;
