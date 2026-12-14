import { useEffect, useState } from "react";
import productService from "../../services/productService";
import inventoryService from "../../services/inventoryService";

import { Link } from "react-router-dom";
import {
  ArrowLeft,
  PackagePlus,
  PackageMinus,
  ClipboardList
} from "lucide-react";

import Input from "../../components/common/Input";
import Select from "../../components/common/Select";
import Button from "../../components/common/Button";
import DataTable from "../../components/common/DataTable";
import { formatDate } from "../../utils/date";

function StockAdjustmentsPage() {
  const [products, setProducts] = useState([]);
  const [adjustments, setAdjustments] = useState([]);

  const [formData, setFormData] = useState({
    productId: "",
    type: "ADD",
    quantity: "",
    reason: "PURCHASE",
    notes: ""
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const load = async () => {
    try {
      const items = await productService.getProducts();
      setProducts(items.filter((p) => p.active));
      setAdjustments(await inventoryService.getAdjustmentHistory());
    } catch (error) {
      alert(error.response?.data?.message || "Request failed.");
    }
  };

  useEffect(() => {
    load();
  }, []);

  const selectedProduct = products.find(
    (product) => product.id === Number(formData.productId)
  );

  const handleChange = (field, value) => {
    setFormData((previous) => ({
      ...previous,
      [field]: value
    }));

    setErrors((previous) => ({
      ...previous,
      [field]: ""
    }));

    setMessage("");
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.productId) {
      newErrors.productId = "Please select a product.";
    }

    if (!formData.quantity || Number(formData.quantity) <= 0) {
      newErrors.quantity = "Enter a quantity greater than zero.";
    }

    if (
      selectedProduct &&
      formData.type === "REMOVE" &&
      Number(formData.quantity) > selectedProduct.stock
    ) {
      newErrors.quantity = "Cannot remove more than available stock.";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!validateForm()) return;

    setLoading(true);
    setMessage("");

    try {
      await inventoryService.createAdjustment({
        ...formData,
        productId: Number(formData.productId),
        quantity: Number(formData.quantity)
      });
      await load();

      setFormData({
        productId: "",
        type: "ADD",
        quantity: "",
        reason: "PURCHASE",
        notes: ""
      });

      setMessage("Adjustment recorded.");
    } catch (error) {
      setMessage(error.response?.data?.message || "Unable to record adjustment.");
    } finally {
      setLoading(false);
    }
  };

  const columns = [
    {
      key: "productName",
      label: "Product",
      render: (_, row) => (
        <div>
          <p className="font-medium text-gray-900">
            {row.productName}
          </p>
          <p className="text-xs text-gray-500">
            {row.sku}
          </p>
        </div>
      )
    },
    {
      key: "type",
      label: "Adjustment",
      render: (value) => (
        <span
          className={`rounded-full px-3 py-1 text-xs font-semibold ${
            value === "ADD"
              ? "bg-green-50 text-green-700"
              : "bg-red-50 text-red-700"
          }`}
        >
          {value === "ADD" ? "Stock Added" : "Stock Removed"}
        </span>
      )
    },
    {
      key: "quantity",
      label: "Quantity"
    },
    {
      key: "reason",
      label: "Reason"
    },
    {
      key: "date",
      label: "Date",
      render: (value) => formatDate(value)
    }
  ];

  return (
    <div className="space-y-6">

      {/* Heading */}
      <div>
        <Link
          to="/app/inventory"
          className="mb-3 inline-flex items-center gap-2 text-sm text-gray-500 hover:text-blue-600"
        >
          <ArrowLeft size={16} />
          Back to Inventory
        </Link>

        <h1 className="text-2xl font-bold text-gray-900">
          Stock Adjustments
        </h1>

        <p className="mt-1 text-sm text-gray-500">
          Record stock additions, removals and corrections.
        </p>
      </div>

      {/* Adjustment form */}
      <div className="rounded-xl border border-gray-200 bg-white p-5 sm:p-7">

        <div className="mb-6 flex items-center gap-3">
          <div className="rounded-lg bg-blue-50 p-3 text-blue-600">
            <ClipboardList size={23} />
          </div>

          <div>
            <h2 className="font-semibold text-gray-900">
              New Stock Adjustment
            </h2>
            <p className="text-sm text-gray-500">
              Enter the details of the stock movement.
            </p>
          </div>
        </div>

        {message && (
          <div
            role="status"
            className="mb-5 rounded-lg bg-blue-50 p-3 text-sm text-blue-700"
          >
            {message}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

            <Select
              label="Select Product"
              placeholder="Choose a product"
              value={formData.productId}
              onChange={(value) => handleChange("productId", value)}
              error={errors.productId}
              options={products.map((product) => ({
                value: String(product.id),
                label: `${product.name} (${product.sku})`
              }))}
              required
            />

            <Select
              label="Adjustment Type"
              value={formData.type}
              onChange={(value) => handleChange("type", value)}
              options={adjustmentTypes}
              required
            />

            <Input
              label="Quantity"
              type="number"
              min="1"
              placeholder="Enter quantity"
              value={formData.quantity}
              onChange={(value) => handleChange("quantity", value)}
              error={errors.quantity}
              required
            />

            <Select
              label="Reason"
              value={formData.reason}
              onChange={(value) => handleChange("reason", value)}
              options={reasons}
              required
            />

          </div>

          {selectedProduct && (
            <div className="rounded-lg bg-gray-50 p-4">
              <p className="text-sm text-gray-500">
                Current available stock
              </p>
              <p className="mt-1 text-xl font-bold text-gray-900">
                {selectedProduct.stock} units
              </p>
            </div>
          )}

          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
              Notes
            </label>

            <textarea
              rows="3"
              value={formData.notes}
              onChange={(event) =>
                handleChange("notes", event.target.value)
              }
              placeholder="Add additional information..."
              className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
          </div>

          <div className="flex flex-col justify-end gap-3 sm:flex-row">

            <Button
              type="button"
              variant="outline"
              onClick={() => {
                setFormData({
                  productId: "",
                  type: "ADD",
                  quantity: "",
                  reason: "PURCHASE",
                  notes: ""
                });
                setErrors({});
                setMessage("");
              }}
            >
              Reset
            </Button>

            <Button
              type="submit"
              loading={loading}
              icon={
                formData.type === "ADD"
                  ? <PackagePlus size={17} />
                  : <PackageMinus size={17} />
              }
            >
              Save Adjustment
            </Button>

          </div>

        </form>
      </div>

      {/* Adjustment history */}
      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white">

        <div className="border-b border-gray-100 p-5">
          <h2 className="font-semibold text-gray-900">
            Recent Adjustments
          </h2>
          <p className="mt-1 text-sm text-gray-500">
            {adjustments.length} demo records
          </p>
        </div>

        <DataTable
          columns={columns}
          data={adjustments}
          rowKey="id"
          emptyTitle="No adjustments yet"
          emptyDescription="Your stock adjustment history will appear here."
        />

      </div>

    </div>
  );
}

export default StockAdjustmentsPage;
