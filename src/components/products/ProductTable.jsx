
import {
  Edit,
  Trash2,
  Package
} from "lucide-react";

import DataTable from "../common/DataTable";
import Button from "../common/Button";
import { formatCurrency } from "../../utils/currency";

function ProductTable({
  products = [],
  loading = false,
  onEdit,
  onDelete
}) {
  const columns = [
    {
      key: "name",
      label: "Product",
      render: (value, row) => (
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
            <Package size={20} />
          </div>

          <div>
            <p className="font-semibold text-gray-900">
              {row?.name || "-"}
            </p>

            <p className="text-xs text-gray-400">
              {row?.barcode || "No barcode"}
            </p>
          </div>
        </div>
      )
    },
    {
      key: "sku",
      label: "SKU",
      className: "font-medium text-gray-600"
    },
    {
      key: "category",
      label: "Category"
    },
    {
      key: "purchasePrice",
      label: "Purchase Price",
      render: (value) => formatCurrency(value)
    },
    {
      key: "sellingPrice",
      label: "Selling Price",
      render: (value) => (
        <span className="font-semibold text-gray-900">
          {formatCurrency(value)}
        </span>
      )
    },
    {
      key: "stock",
      label: "Stock",
      render: (value, row) => {
        const stock = Number(value ?? 0);
        const minimumStock = Number(row?.minimumStock ?? 0);
        const isLowStock = stock <= minimumStock;

        return (
          <span
            className={`
              rounded-full px-3 py-1 text-xs font-semibold
              ${
                isLowStock
                  ? "bg-red-50 text-red-600"
                  : "bg-green-50 text-green-700"
              }
            `}
          >
            {stock}
          </span>
        );
      }
    },
    {
      key: "status",
      label: "Status",
      render: (value, row) => {
        const isActive = row?.active !== false;

        return (
          <span
            className={`
              rounded-full px-3 py-1 text-xs font-semibold
              ${
                isActive
                  ? "bg-green-50 text-green-700"
                  : "bg-gray-100 text-gray-600"
              }
            `}
          >
            {isActive ? "Active" : "Inactive"}
          </span>
        );
      }
    },
    {
      key: "actions",
      label: "Actions",
      render: (value, row) => (
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="sm"
            icon={<Edit size={16} />}
            onClick={(event) => {
              event?.stopPropagation?.();
              onEdit?.(row);
            }}
          />

          <Button
            variant="ghost"
            size="sm"
            icon={<Trash2 size={16} />}
            onClick={(event) => {
              event?.stopPropagation?.();
              onDelete?.(row);
            }}
            className="text-red-600 hover:bg-red-50"
          />
        </div>
      )
    }
  ];

  return (
    <DataTable
      columns={columns}
      data={products}
      loading={loading}
      emptyTitle="No products found"
      emptyDescription="Add your first product to start managing inventory."
    />
  );
}

export default ProductTable;
