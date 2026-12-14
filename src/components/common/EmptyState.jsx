
import { PackageOpen } from "lucide-react";
import Button from "./Button";

function EmptyState({
  icon: Icon = PackageOpen,
  title = "No records found",
  description = "There is no data available right now.",
  actionLabel,
  onAction,
  className = ""
}) {
  return (
    <div
      className={`
        flex min-h-64 flex-col items-center
        justify-center rounded-xl border border-dashed
        border-gray-300 bg-white px-6 py-10 text-center
        ${className}
      `}
    >
      <div className="mb-4 rounded-full bg-blue-50 p-4">
        <Icon size={32} className="text-blue-600" />
      </div>

      <h3 className="text-lg font-semibold text-gray-900">
        {title}
      </h3>

      <p className="mt-2 max-w-sm text-sm text-gray-500">
        {description}
      </p>

      {actionLabel && onAction && (
        <Button
          className="mt-5"
          onClick={onAction}
        >
          {actionLabel}
        </Button>
      )}
    </div>
  );
}

export default EmptyState;
