
import { useState } from "react";
import { RotateCcw } from "lucide-react";

import SearchBar from "../common/SearchBar";
import Select from "../common/Select";
import Button from "../common/Button";

const categoryOptions = [
  { value: "ALL", label: "All Categories" },
  { value: "GROCERY", label: "Grocery" },
  { value: "ELECTRONICS", label: "Electronics" },
  { value: "CLOTHING", label: "Clothing" },
  { value: "FOOD", label: "Food & Beverages" },
  { value: "HOUSEHOLD", label: "Household" },
  { value: "OTHER", label: "Other" }
];

const stockOptions = [
  { value: "ALL", label: "All Stock" },
  { value: "IN_STOCK", label: "In Stock" },
  { value: "LOW_STOCK", label: "Low Stock" },
  { value: "OUT_OF_STOCK", label: "Out of Stock" }
];

const statusOptions = [
  { value: "ALL", label: "All Status" },
  { value: "ACTIVE", label: "Active" },
  { value: "INACTIVE", label: "Inactive" }
];

function ProductFilters({
  onFilterChange
}) {
  const [filters, setFilters] = useState({
    search: "",
    category: "ALL",
    stockStatus: "ALL",
    status: "ALL"
  });

  const updateFilter = (field, value) => {
    const updatedFilters = {
      ...filters,
      [field]: value
    };

    setFilters(updatedFilters);
    onFilterChange?.(updatedFilters);
  };

  const resetFilters = () => {
    const defaultFilters = {
      search: "",
      category: "ALL",
      stockStatus: "ALL",
      status: "ALL"
    };

    setFilters(defaultFilters);
    onFilterChange?.(defaultFilters);
  };

  return (
    <div className="rounded-xl border border-gray-200 bg-white p-4">

      <div className="grid grid-cols-1 items-end gap-4 sm:grid-cols-2 lg:grid-cols-4">

        {/* Search */}
        <div>
          <label className="mb-2 block text-sm font-medium text-gray-700">
            Search Products
          </label>

          <SearchBar
            value={filters.search}
            onChange={(value) => updateFilter("search", value)}
            placeholder="Search name or SKU..."
          />
        </div>

        {/* Category */}
        <Select
          label="Category"
          options={categoryOptions}
          value={filters.category}
          onChange={(value) => updateFilter("category", value)}
        />

        {/* Stock */}
        <Select
          label="Stock Status"
          options={stockOptions}
          value={filters.stockStatus}
          onChange={(value) => updateFilter("stockStatus", value)}
        />

        {/* Active Status */}
        <Select
          label="Product Status"
          options={statusOptions}
          value={filters.status}
          onChange={(value) => updateFilter("status", value)}
        />
      </div>

      {/* Reset */}
      <div className="mt-4 flex justify-end">
        <Button
          variant="outline"
          size="sm"
          icon={<RotateCcw size={15} />}
          onClick={resetFilters}
        >
          Reset Filters
        </Button>
      </div>
    </div>
  );
}

export default ProductFilters;
