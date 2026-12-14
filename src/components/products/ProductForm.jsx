
import { useState } from "react";
import { Save, Package } from "lucide-react";

import Input from "../common/Input";
import Select from "../common/Select";
import Button from "../common/Button";

const initialForm = {
  name: "",
  sku: "",
  barcode: "",
  category: "",
  purchasePrice: "",
  sellingPrice: "",
  gstRate: "18",
  openingStock: "0",
  minimumStock: "5",
  description: ""
};

const categoryOptions = [
  { value: "GROCERY", label: "Grocery" },
  { value: "ELECTRONICS", label: "Electronics" },
  { value: "CLOTHING", label: "Clothing" },
  { value: "FOOD", label: "Food & Beverages" },
  { value: "HOUSEHOLD", label: "Household" },
  { value: "OTHER", label: "Other" }
];

const gstOptions = [
  { value: "0", label: "0%" },
  { value: "5", label: "5%" },
  { value: "12", label: "12%" },
  { value: "18", label: "18%" },
  { value: "28", label: "28%" }
];

function ProductForm({
  initialData = null,
  onSubmit,
  loading = false
}) {
  const [form, setForm] = useState(() => ({
    ...initialForm,
    ...initialData,
    purchasePrice: initialData?.purchasePrice?.toString() ?? "",
    sellingPrice: initialData?.sellingPrice?.toString() ?? "",
    gstRate: initialData?.gstRate?.toString() ?? "18",
    openingStock: initialData?.openingStock?.toString() ?? "0",
    minimumStock: initialData?.minimumStock?.toString() ?? "5"
  }));

  const [errors, setErrors] = useState({});

  const handleChange = (field, value) => {
    setForm((previous) => ({
      ...previous,
      [field]: value
    }));

    setErrors((previous) => ({
      ...previous,
      [field]: ""
    }));
  };

  const validate = () => {
    const newErrors = {};

    if (!form.name.trim()) {
      newErrors.name = "Product name is required";
    }

    if (!form.sku.trim()) {
      newErrors.sku = "SKU is required";
    }

    if (!form.category) {
      newErrors.category = "Please select a category";
    }

    if (
      form.purchasePrice === "" ||
      !Number.isFinite(Number(form.purchasePrice)) ||
      Number(form.purchasePrice) < 0
    ) {
      newErrors.purchasePrice = "Enter a valid purchase price";
    }

    if (
      form.sellingPrice === "" ||
      !Number.isFinite(Number(form.sellingPrice)) ||
      Number(form.sellingPrice) < 0
    ) {
      newErrors.sellingPrice = "Enter a valid selling price";
    }

    if (
      form.gstRate === "" ||
      !Number.isFinite(Number(form.gstRate)) ||
      Number(form.gstRate) < 0 ||
      Number(form.gstRate) > 100
    ) {
      newErrors.gstRate = "Enter a valid GST percentage";
    }

    if (
      form.openingStock === "" ||
      !Number.isFinite(Number(form.openingStock)) ||
      Number(form.openingStock) < 0
    ) {
      newErrors.openingStock = "Enter valid opening stock";
    }

    if (
      form.minimumStock === "" ||
      !Number.isFinite(Number(form.minimumStock)) ||
      Number(form.minimumStock) < 0
    ) {
      newErrors.minimumStock = "Enter a valid minimum stock";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!validate()) return;

    onSubmit?.({
      ...form,
      purchasePrice: Number(form.purchasePrice),
      sellingPrice: Number(form.sellingPrice),
      gstRate: Number(form.gstRate),
      openingStock: Number(form.openingStock),
      minimumStock: Number(form.minimumStock)
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">

      {/* Basic Information */}
      <section className="rounded-xl border border-gray-200 bg-white p-5">
        <div className="mb-5 flex items-center gap-3">
          <div className="rounded-lg bg-blue-50 p-2 text-blue-600">
            <Package size={20} />
          </div>

          <div>
            <h2 className="font-bold text-gray-900">
              Basic Information
            </h2>
            <p className="text-xs text-gray-500">
              Enter product identification details
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          <Input
            label="Product Name"
            placeholder="Enter product name"
            value={form.name}
            onChange={(value) => handleChange("name", value)}
            error={errors.name}
            required
          />

          <Input
            label="SKU"
            placeholder="Example: RICE-001"
            value={form.sku}
            onChange={(value) => handleChange("sku", value)}
            error={errors.sku}
            required
          />

          <Input
            label="Barcode"
            placeholder="Enter barcode (optional)"
            value={form.barcode}
            onChange={(value) => handleChange("barcode", value)}
          />

          <Select
            label="Category"
            options={categoryOptions}
            value={form.category}
            onChange={(value) => handleChange("category", value)}
            placeholder="Select category"
            error={errors.category}
            required
          />
        </div>

        <div className="mt-5">
          <label className="mb-2 block text-sm font-medium text-gray-700">
            Description
          </label>

          <textarea
            rows="3"
            value={form.description}
            onChange={(event) =>
              handleChange("description", event.target.value)
            }
            placeholder="Enter product description"
            className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          />
        </div>
      </section>

      {/* Pricing Information */}
      <section className="rounded-xl border border-gray-200 bg-white p-5">
        <h2 className="mb-5 font-bold text-gray-900">
          Pricing & Tax Information
        </h2>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          <Input
            label="Purchase Price (₹)"
            inputType="number"
            min="0"
            step="0.01"
            value={form.purchasePrice}
            onChange={(value) => handleChange("purchasePrice", value)}
            error={errors.purchasePrice}
            required
          />

          <Input
            label="Selling Price (₹)"
            inputType="number"
            min="0"
            step="0.01"
            value={form.sellingPrice}
            onChange={(value) => handleChange("sellingPrice", value)}
            error={errors.sellingPrice}
            required
          />

          <Select
            label="GST Rate"
            options={gstOptions}
            value={form.gstRate}
            onChange={(value) => handleChange("gstRate", value)}
            error={errors.gstRate}
            required
          />
        </div>
      </section>

      {/* Inventory Information */}
      <section className="rounded-xl border border-gray-200 bg-white p-5">
        <h2 className="mb-5 font-bold text-gray-900">
          Inventory Information
        </h2>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          <Input
            label="Opening Stock"
            inputType="number"
            min="0"
            step="0.001"
            value={form.openingStock}
            onChange={(value) => handleChange("openingStock", value)}
            error={errors.openingStock}
            required
          />

          <Input
            label="Minimum Stock Level"
            inputType="number"
            min="0"
            step="0.001"
            value={form.minimumStock}
            onChange={(value) => handleChange("minimumStock", value)}
            error={errors.minimumStock}
            required
          />
        </div>
      </section>

      {/* Submit */}
      <div className="flex justify-end">
        <Button
          type="submit"
          loading={loading}
          disabled={loading}
          icon={<Save size={18} />}
        >
          {initialData ? "Update Product" : "Save Product"}
        </Button>
      </div>
    </form>
  );
}

export default ProductForm;
