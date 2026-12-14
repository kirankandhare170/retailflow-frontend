
import {
  TrendingUp,
  TrendingDown,
  IndianRupee
} from "lucide-react";

import { formatCurrency } from "../../utils/currency";

function StatCard({
  title,
  value = 0,
  change,
  changeLabel = "vs last month",
  icon: Icon = IndianRupee,
  type = "number",
  trend = "up",
  iconColor = "blue"
}) {
  const colorClasses = {
    blue: "bg-blue-50 text-blue-600",
    green: "bg-green-50 text-green-600",
    purple: "bg-purple-50 text-purple-600",
    orange: "bg-orange-50 text-orange-600",
    red: "bg-red-50 text-red-600"
  };

  const formattedValue =
    type === "currency"
      ? formatCurrency(value)
      : Number(value).toLocaleString("en-IN");

  const isPositive = trend === "up";

  return (
    <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm transition-shadow hover:shadow-md">

      {/* Top section */}
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-gray-500">
          {title}
        </p>

        <div
          className={`
            flex h-11 w-11 items-center justify-center
            rounded-xl
            ${colorClasses[iconColor] || colorClasses.blue}
          `}
        >
          <Icon size={22} />
        </div>
      </div>

      {/* Value */}
      <h3 className="mt-4 text-2xl font-bold tracking-tight text-gray-900">
        {formattedValue}
      </h3>

      {/* Growth indicator */}
      {change !== undefined && change !== null && (
        <div className="mt-3 flex items-center gap-2">
          <span
            className={`
              inline-flex items-center gap-1 rounded-md
              px-2 py-1 text-xs font-semibold
              ${
                isPositive
                  ? "bg-green-50 text-green-700"
                  : "bg-red-50 text-red-700"
              }
            `}
          >
            {isPositive ? (
              <TrendingUp size={13} />
            ) : (
              <TrendingDown size={13} />
            )}

            {change}
          </span>

          <span className="text-xs text-gray-400">
            {changeLabel}
          </span>
        </div>
      )}
    </div>
  );
}

export default StatCard;
