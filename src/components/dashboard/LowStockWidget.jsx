
import { Link } from "react-router-dom";
import {
  AlertTriangle,
  Package,
  ArrowRight
} from "lucide-react";

const sampleLowStock = [
  {
    id: 1,
    name: "Rice 25kg",
    sku: "RICE-025",
    stock: 5,
    minimumStock: 20
  },
  {
    id: 2,
    name: "Cooking Oil 5L",
    sku: "OIL-005",
    stock: 3,
    minimumStock: 15
  },
  {
    id: 3,
    name: "Sugar 1kg",
    sku: "SUGAR-001",
    stock: 2,
    minimumStock: 10
  },
  {
    id: 4,
    name: "Wheat Flour 10kg",
    sku: "FLOUR-010",
    stock: 8,
    minimumStock: 25
  }
];

function LowStockWidget({
  products = sampleLowStock,
  loading = false
}) {
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">

      {/* Heading */}
      <div className="mb-5 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="rounded-lg bg-orange-50 p-2 text-orange-600">
            <AlertTriangle size={20} />
          </div>

          <div>
            <h2 className="font-bold text-gray-900">
              Low Stock Alerts
            </h2>

            <p className="text-xs text-gray-500">
              Products needing restocking
            </p>
          </div>
        </div>

        <span className="rounded-full bg-red-50 px-3 py-1 text-xs font-semibold text-red-600">
          {products.length} Alerts
        </span>
      </div>

      {/* Loading */}
      {loading ? (
        <div className="py-8 text-center text-sm text-gray-500">
          Loading stock information...
        </div>
      ) : products.length === 0 ? (
        <div className="py-8 text-center">
          <Package
            size={32}
            className="mx-auto text-green-500"
          />
          <p className="mt-3 text-sm font-medium text-gray-700">
            All products are sufficiently stocked.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {products.map((product) => {
            const percentage = Math.min(
              (product.stock / Math.max(product.minimumStock, 1)) * 100,
              100
            );

            return (
              <div key={product.id}>
                <div className="mb-2 flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-gray-800">
                      {product.name}
                    </p>

                    <p className="text-xs text-gray-400">
                      SKU: {product.sku}
                    </p>
                  </div>

                  <div className="shrink-0 text-right">
                    <p className="text-sm font-bold text-red-600">
                      {product.stock} left
                    </p>

                    <p className="text-xs text-gray-400">
                      Min: {product.minimumStock}
                    </p>
                  </div>
                </div>

                <div className="h-2 overflow-hidden rounded-full bg-gray-100">
                  <div
                    className="h-full rounded-full bg-red-500"
                    style={{ width: `${percentage}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Footer */}
      <Link
        to="/app/inventory"
        className="mt-5 flex items-center justify-center gap-2 border-t border-gray-100 pt-4 text-sm font-semibold text-blue-600 hover:text-blue-700"
      >
        View Inventory
        <ArrowRight size={16} />
      </Link>
    </div>
  );
}

export default LowStockWidget;
