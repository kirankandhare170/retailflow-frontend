import productService from "../../services/productService";

import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  Package,
  AlertTriangle,
  TrendingDown,
  Boxes,
  Plus,
  Eye
} from "lucide-react";

import SearchBar from "../../components/common/SearchBar";
import Select from "../../components/common/Select";
import DataTable from "../../components/common/DataTable";
import Button from "../../components/common/Button";
import { formatCurrency } from "../../utils/currency";

function InventoryPage() {
  const [inventory, setInventory] = useState([]);

  useEffect(() => {
    productService
      .getProducts()
      .then((data) => setInventory(data.filter((p) => p.active)))
      .catch(() => alert("Unable to load inventory."));
  }, []);
  const [search, setSearch] = useState("");
  const [stockStatus, setStockStatus] = useState("ALL");

  const getStockStatus = (product) => {
    if (product.stock <= 0) return "OUT_OF_STOCK";
    if (product.stock <= product.minimumStock) return "LOW_STOCK";
    return "IN_STOCK";
  };

  const filteredInventory = useMemo(() => {
    return inventory.filter((product) => {
      const searchMatch =
        product.name.toLowerCase().includes(search.toLowerCase()) ||
        product.sku.toLowerCase().includes(search.toLowerCase());

      const statusMatch =
        stockStatus === "ALL" ||
        getStockStatus(product) === stockStatus;

      return searchMatch && statusMatch;
    });
  }, [inventory, search, stockStatus]);

  const totalProducts = inventory.length;

  const lowStockCount = inventory.filter(
    (product) =>
      product.stock > 0 &&
      product.stock <= product.minimumStock
  ).length;

  const outOfStockCount = inventory.filter(
    (product) => product.stock <= 0
  ).length;

  const totalStockValue = inventory.reduce(
    (total, product) =>
      total + product.stock * product.purchasePrice,
    0
  );

  const columns = [
    {
      key: "product",
      label: "Product",
      render: (_, row) => (
        <div>
          <p className="font-semibold text-gray-900">
            {row.name}
          </p>
          <p className="text-xs text-gray-500">
            {row.sku}
          </p>
        </div>
      )
    },
    {
      key: "category",
      label: "Category"
    },
    {
      key: "stock",
      label: "Available Stock",
      render: (value) => (
        <span className="font-semibold text-gray-800">
          {value}
        </span>
      )
    },
    {
      key: "minimumStock",
      label: "Minimum Stock"
    },
    {
      key: "purchasePrice",
      label: "Cost Price",
      render: (value) => formatCurrency(value)
    },
    {
      key: "status",
      label: "Stock Status",
      render: (_, row) => {
        const status = getStockStatus(row);

        const styles = {
          IN_STOCK: "bg-green-50 text-green-700",
          LOW_STOCK: "bg-yellow-50 text-yellow-700",
          OUT_OF_STOCK: "bg-red-50 text-red-700"
        };

        const labels = {
          IN_STOCK: "In Stock",
          LOW_STOCK: "Low Stock",
          OUT_OF_STOCK: "Out of Stock"
        };

        return (
          <span
            className={`rounded-full px-3 py-1 text-xs font-semibold ${styles[status]}`}
          >
            {labels[status]}
          </span>
        );
      }
    },
    {
      key: "actions",
      label: "Actions",
      render: (_, row) => (
        <Link
          to={`/app/inventory/adjustments?productId=${row.id}`}
          className="inline-flex items-center gap-1 text-sm font-medium text-blue-600 hover:text-blue-800"
        >
          <Eye size={15} />
          View
        </Link>
      )
    }
  ];

  return (
    <div className="space-y-6">

      {/* Page heading */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            Inventory Management
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            Monitor stock levels and inventory value.
          </p>
        </div>

        <Link to="/app/inventory/adjustments">
          <Button icon={<Plus size={17} />}>
            Stock Adjustment
          </Button>
        </Link>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">

        <StatCard
          title="Total Products"
          value={totalProducts}
          icon={<Package size={21} />}
          color="blue"
        />

        <StatCard
          title="Low Stock"
          value={lowStockCount}
          icon={<AlertTriangle size={21} />}
          color="yellow"
        />

        <StatCard
          title="Out of Stock"
          value={outOfStockCount}
          icon={<TrendingDown size={21} />}
          color="red"
        />

        <StatCard
          title="Stock Value"
          value={formatCurrency(totalStockValue)}
          icon={<Boxes size={21} />}
          color="green"
        />

      </div>

      {/* Filters */}
      <div className="flex flex-col gap-3 rounded-xl border border-gray-200 bg-white p-4 sm:flex-row">

        <div className="flex-1">
          <SearchBar
            value={search}
            onChange={setSearch}
            placeholder="Search product name or SKU..."
          />
        </div>

        <div className="w-full sm:w-56">
          <Select
            value={stockStatus}
            onChange={setStockStatus}
            options={[
              { value: "ALL", label: "All Stock" },
              { value: "IN_STOCK", label: "In Stock" },
              { value: "LOW_STOCK", label: "Low Stock" },
              { value: "OUT_OF_STOCK", label: "Out of Stock" }
            ]}
          />
        </div>

      </div>

      {/* Inventory table */}
      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white">

        <div className="border-b border-gray-100 p-5">
          <h2 className="font-semibold text-gray-900">
            Stock Overview
          </h2>
          <p className="mt-1 text-sm text-gray-500">
            Showing {filteredInventory.length} of {totalProducts} products
          </p>
        </div>

        <DataTable
          columns={columns}
          data={filteredInventory}
          rowKey="id"
          emptyTitle="No inventory found"
          emptyDescription="Try changing your search or stock filter."
        />

      </div>

    </div>
  );
}

function StatCard({ title, value, icon, color }) {
  const colors = {
    blue: "bg-blue-50 text-blue-600",
    yellow: "bg-yellow-50 text-yellow-600",
    red: "bg-red-50 text-red-600",
    green: "bg-green-50 text-green-600"
  };

  return (
    <div className="rounded-xl border border-gray-200 bg-white p-5">
      <div className="flex items-center justify-between">
        <p className="text-sm text-gray-500">{title}</p>
        <div className={`rounded-lg p-2 ${colors[color]}`}>
          {icon}
        </div>
      </div>

      <p className="mt-4 text-xl font-bold text-gray-900">
        {value}
      </p>
    </div>
  );
}

export default InventoryPage;
