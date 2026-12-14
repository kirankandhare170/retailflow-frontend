
import { PackageOpen } from "lucide-react";
import EmptyState from "./EmptyState";
import LoadingSpinner from "./LoadingSpinner";

function DataTable({
  columns = [],
  data = [],
  loading = false,
  emptyTitle = "No records found",
  emptyDescription = "There are no records to display.",
  rowKey = "id",
  onRowClick,
  className = "",
}) {
  if (loading) {
    return <LoadingSpinner text="Loading records..." />;
  }

  if (!data.length) {
    return (
      <EmptyState
        icon={PackageOpen}
        title={emptyTitle}
        description={emptyDescription}
      />
    );
  }

  return (
    <div
      className={`
        w-full overflow-x-auto rounded-xl
        border border-gray-200 bg-white
        ${className}
      `}
    >
      <table className="w-full min-w-max text-left text-sm">
        <thead className="bg-gray-50">
          <tr>
            {columns.map((column) => (
              <th
                key={column.key}
                className={`
                  px-5 py-4 font-semibold text-gray-600
                  ${column.headerClassName || ""}
                `}
              >
                {column.label}
              </th>
            ))}
          </tr>
        </thead>

        <tbody className="divide-y divide-gray-100">
          {data.map((row, index) => (
            <tr
              key={row[rowKey] ?? index}
              onClick={() => onRowClick?.(row)}
              className={`
                transition-colors
                ${onRowClick ? "cursor-pointer hover:bg-gray-50" : ""}
              `}
            >
              {columns.map((column) => {
                const value = row[column.key];

                return (
                  <td
                    key={column.key}
                    className={`
                      px-5 py-4 text-gray-700
                      ${column.className || ""}
                    `}
                  >
                    {column.render
                      ? column.render(value, row, index)
                      : value ?? "-"}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default DataTable;
