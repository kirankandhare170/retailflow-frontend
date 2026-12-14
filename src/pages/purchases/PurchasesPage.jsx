import { useEffect, useMemo, useState } from "react";
import purchaseService from "../../services/purchaseService";
import supplierService from "../../services/supplierService";
import productService from "../../services/productService";

import {
  Plus,
  ShoppingBag,
  Package,
  IndianRupee,
  Eye
} from "lucide-react";

import Button from "../../components/common/Button";
import Input from "../../components/common/Input";
import Select from "../../components/common/Select";
import Modal from "../../components/common/Modal";
import SearchBar from "../../components/common/SearchBar";
import DataTable from "../../components/common/DataTable";

import { formatCurrency } from "../../utils/currency";
import { formatDate } from "../../utils/date";

function PurchasesPage() {
  const [purchases, setPurchases] = useState([]);
  const [search, setSearch] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [viewingPurchase, setViewingPurchase] = useState(null);

  const [formData, setFormData] = useState({
    supplierId: "",
    purchaseDate: new Date().toISOString().slice(0, 10),
    paymentStatus: "PENDING",
    notes: ""
  });

  const [purchaseItems, setPurchaseItems] = useState([
    { productId: "", quantity: 1, costPrice: 0, gstRate: 18 }
  ]);

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const [suppliers, setSuppliers] = useState([]);
  const [products, setProducts] = useState([]);

  const load = async () => {
    try {
      setPurchases(await purchaseService.getPurchases());
      const list = await supplierService.getSuppliers();
      setSuppliers(list.filter((x) => x.active));
      const items = await productService.getProducts();
      setProducts(items.filter((p) => p.active).map((p) => ({ ...p, costPrice: p.purchasePrice || 0 })));
    } catch (error) {
      alert(error.response?.data?.message || "Request failed.");
    }
  };

  useEffect(() => {
    load();
  }, []);

  const filteredPurchases = useMemo(() => {
    const value = search.toLowerCase();

    return purchases.filter((purchase) =>
      purchase.purchaseNumber.toLowerCase().includes(value) ||
      purchase.supplier.toLowerCase().includes(value)
    );
  }, [purchases, search]);

  const totalPurchases = purchases.reduce(
    (sum, purchase) => sum + purchase.total,
    0
  );

  const pendingPurchases = purchases.filter(
    (purchase) => purchase.paymentStatus === "PENDING"
  ).length;

  const totals = useMemo(() => {
    const subtotal = purchaseItems.reduce(
      (sum, item) => sum + item.quantity * item.costPrice,
      0
    );

    const gst = purchaseItems.reduce(
      (sum, item) =>
        sum + (item.quantity * item.costPrice * item.gstRate) / 100,
      0
    );

    return {
      subtotal,
      gst,
      grandTotal: subtotal + gst,
      totalItems: purchaseItems.reduce(
        (sum, item) => sum + Number(item.quantity || 0),
        0
      )
    };
  }, [purchaseItems]);

  const supplierOptions = suppliers.map((supplier) => ({
    value: String(supplier.id),
    label: supplier.name
  }));

  const productOptions = products.map((product) => ({
    value: String(product.id),
    label: `${product.name} (${product.sku})`
  }));

  const updateItem = (index, field, value) => {
    setPurchaseItems((previous) =>
      previous.map((item, itemIndex) => {
        if (itemIndex !== index) return item;

        if (field === "productId") {
          const product = products.find(
            (entry) => String(entry.id) === value
          );

          return {
            ...item,
            productId: value,
            costPrice: product?.costPrice || 0,
            gstRate: product?.gstRate || 0
          };
        }

        return { ...item, [field]: value };
      })
    );
  };

  const addItem = () => {
    setPurchaseItems((previous) => [
      ...previous,
      { productId: "", quantity: 1, costPrice: 0, gstRate: 18 }
    ]);
  };

  const removeItem = (index) => {
    setPurchaseItems((previous) =>
      previous.length === 1
        ? previous
        : previous.filter((_, itemIndex) => itemIndex !== index)
    );
  };

  const resetForm = () => {
    setFormData({
      supplierId: "",
      purchaseDate: new Date().toISOString().slice(0, 10),
      paymentStatus: "PENDING",
      notes: ""
    });

    setPurchaseItems([
      { productId: "", quantity: 1, costPrice: 0, gstRate: 18 }
    ]);

    setErrors({});
  };

  const openPurchaseModal = () => {
    resetForm();
    setIsModalOpen(true);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    const newErrors = {};

    if (!formData.supplierId) {
      newErrors.supplierId = "Please select a supplier.";
    }

    if (!formData.purchaseDate) {
      newErrors.purchaseDate = "Purchase date is required.";
    }

    if (
      purchaseItems.some(
        (item) =>
          !item.productId ||
          Number(item.quantity) <= 0 ||
          Number(item.costPrice) < 0
      )
    ) {
      newErrors.items = "Select products and enter valid quantities and prices.";
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) return;

    setLoading(true);
    try {
      await purchaseService.createPurchase({
        ...formData,
        supplierId: Number(formData.supplierId),
        items: purchaseItems
      });
      await load();
      setIsModalOpen(false);
      resetForm();
    } catch (error) {
      alert(error.response?.data?.message || "Request failed.");
    } finally {
      setLoading(false);
    }
  };

  const columns = [
    {
      key: "purchaseNumber",
      label: "Purchase ID",
      render: (value) => (
        <span className="font-semibold text-blue-600">{value}</span>
      )
    },
    {
      key: "supplier",
      label: "Supplier"
    },
    {
      key: "purchaseDate",
      label: "Date",
      render: (value) => formatDate(value)
    },
    {
      key: "items",
      label: "Items"
    },
    {
      key: "total",
      label: "Total",
      render: (value) => (
        <span className="font-semibold text-gray-900">
          {formatCurrency(value)}
        </span>
      )
    },
    {
      key: "paymentStatus",
      label: "Payment Status",
      render: (value) => (
        <span
          className={`rounded-full px-3 py-1 text-xs font-semibold ${
            value === "PAID"
              ? "bg-green-50 text-green-700"
              : "bg-yellow-50 text-yellow-700"
          }`}
        >
          {value}
        </span>
      )
    },
    {
      key: "actions",
      label: "Action",
      render: (_, row) => (
        <button
          type="button"
          onClick={() => setViewingPurchase(row)}
          className="rounded-lg p-2 text-gray-500 hover:bg-blue-50 hover:text-blue-600"
          title="View purchase"
        >
          <Eye size={17} />
        </button>
      )
    }
  ];

  return (
    <div className="space-y-6">

      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            Purchases
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            Manage supplier purchases and incoming stock.
          </p>
        </div>

        <Button icon={<Plus size={17} />} onClick={openPurchaseModal}>
          New Purchase
        </Button>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <StatCard
          title="Total Purchases"
          value={purchases.length}
          icon={<ShoppingBag size={21} />}
        />

        <StatCard
          title="Purchase Value"
          value={formatCurrency(totalPurchases)}
          icon={<IndianRupee size={21} />}
        />

        <StatCard
          title="Pending Payments"
          value={pendingPurchases}
          icon={<Package size={21} />}
        />
      </div>

      {/* Search */}
      <div className="rounded-xl border border-gray-200 bg-white p-4">
        <SearchBar
          value={search}
          onChange={setSearch}
          placeholder="Search purchase number or supplier..."
        />
      </div>

      {/* Purchase Table */}
      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white">
        <div className="border-b border-gray-100 p-5">
          <h2 className="font-semibold text-gray-900">
            Purchase History
          </h2>
          <p className="mt-1 text-sm text-gray-500">
            {filteredPurchases.length} purchase records
          </p>
        </div>

        <DataTable
          columns={columns}
          data={filteredPurchases}
          rowKey="id"
          emptyTitle="No purchases found"
          emptyDescription="Create a purchase to get started."
        />
      </div>

      {/* Create Purchase Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Create Purchase"
        size="xl"
      >
        <form onSubmit={handleSubmit} className="space-y-5">

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Select
              label="Supplier"
              value={formData.supplierId}
              onChange={(value) =>
                setFormData((previous) => ({
                  ...previous,
                  supplierId: value
                }))
              }
              options={supplierOptions}
              placeholder="Select supplier"
              error={errors.supplierId}
              required
            />

            <Input
              label="Purchase Date"
              type="date"
              value={formData.purchaseDate}
              onChange={(value) =>
                setFormData((previous) => ({
                  ...previous,
                  purchaseDate: value
                }))
              }
              error={errors.purchaseDate}
              required
            />
          </div>

          {/* Product Lines */}
          <div>
            <div className="mb-3 flex items-center justify-between">
              <h3 className="font-semibold text-gray-900">
                Purchase Items
              </h3>

              <Button
                type="button"
                size="sm"
                variant="outline"
                icon={<Plus size={15} />}
                onClick={addItem}
              >
                Add Item
              </Button>
            </div>

            <div className="space-y-3">
              {purchaseItems.map((item, index) => (
                <div
                  key={index}
                  className="grid grid-cols-1 gap-3 rounded-lg border border-gray-200 p-3 sm:grid-cols-2 lg:grid-cols-5"
                >
                  <Select
                    label="Product"
                    value={item.productId}
                    onChange={(value) =>
                      updateItem(index, "productId", value)
                    }
                    options={productOptions}
                    placeholder="Select product"
                  />

                  <Input
                    label="Quantity"
                    type="number"
                    min="1"
                    value={item.quantity}
                    onChange={(value) =>
                      updateItem(index, "quantity", Number(value))
                    }
                  />

                  <Input
                    label="Cost Price"
                    type="number"
                    min="0"
                    step="0.01"
                    value={item.costPrice}
                    onChange={(value) =>
                      updateItem(index, "costPrice", Number(value))
                    }
                  />

                  <Input
                    label="GST %"
                    type="number"
                    min="0"
                    max="100"
                    value={item.gstRate}
                    onChange={(value) =>
                      updateItem(index, "gstRate", Number(value))
                    }
                  />

                  <div className="flex items-end">
                    <Button
                      type="button"
                      variant="danger"
                      fullWidth
                      disabled={purchaseItems.length === 1}
                      onClick={() => removeItem(index)}
                    >
                      Remove
                    </Button>
                  </div>
                </div>
              ))}
            </div>

            {errors.items && (
              <p className="mt-2 text-sm text-red-600">
                {errors.items}
              </p>
            )}
          </div>

          {/* Payment */}
          <Select
            label="Payment Status"
            value={formData.paymentStatus}
            onChange={(value) =>
              setFormData((previous) => ({
                ...previous,
                paymentStatus: value
              }))
            }
            options={[
              { value: "PENDING", label: "Pending" },
              { value: "PAID", label: "Paid" },
              { value: "PARTIAL", label: "Partially Paid" }
            ]}
          />

          <Input
            label="Notes"
            placeholder="Optional purchase notes"
            value={formData.notes}
            onChange={(value) =>
              setFormData((previous) => ({
                ...previous,
                notes: value
              }))
            }
          />

          {/* Totals */}
          <div className="rounded-xl bg-gray-50 p-4">
            <div className="flex justify-between py-1 text-sm">
              <span className="text-gray-600">Subtotal</span>
              <span>{formatCurrency(totals.subtotal)}</span>
            </div>

            <div className="flex justify-between py-1 text-sm">
              <span className="text-gray-600">GST Preview</span>
              <span>{formatCurrency(totals.gst)}</span>
            </div>

            <div className="mt-2 flex justify-between border-t border-gray-200 pt-3">
              <span className="font-bold text-gray-900">
                Grand Total
              </span>
              <span className="text-lg font-bold text-blue-600">
                {formatCurrency(totals.grandTotal)}
              </span>
            </div>
          </div>

          <div className="flex justify-end gap-3">
            <Button
              type="button"
              variant="outline"
              onClick={() => setIsModalOpen(false)}
            >
              Cancel
            </Button>

            <Button type="submit" loading={loading}>
              Save Purchase
            </Button>
          </div>

        </form>
      </Modal>

      {/* Purchase Details */}
      <Modal
        isOpen={Boolean(viewingPurchase)}
        onClose={() => setViewingPurchase(null)}
        title="Purchase Details"
        size="lg"
      >
        {viewingPurchase && (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4 rounded-lg bg-gray-50 p-4">
              <div>
                <p className="text-xs text-gray-500">Purchase Number</p>
                <p className="mt-1 font-semibold">
                  {viewingPurchase.purchaseNumber}
                </p>
              </div>

              <div>
                <p className="text-xs text-gray-500">Supplier</p>
                <p className="mt-1 font-semibold">
                  {viewingPurchase.supplier}
                </p>
              </div>

              <div>
                <p className="text-xs text-gray-500">Purchase Date</p>
                <p className="mt-1 font-semibold">
                  {formatDate(viewingPurchase.purchaseDate)}
                </p>
              </div>

              <div>
                <p className="text-xs text-gray-500">Payment Status</p>
                <p className="mt-1 font-semibold">
                  {viewingPurchase.paymentStatus}
                </p>
              </div>
            </div>

            {viewingPurchase.lines?.length > 0 && (
              <div className="space-y-2">
                <h3 className="font-semibold">Purchased Products</h3>

                {viewingPurchase.lines.map((line, index) => (
                  <div
                    key={index}
                    className="flex justify-between border-b border-gray-100 py-2 text-sm"
                  >
                    <div>
                      <p className="font-medium">{line.productName}</p>
                      <p className="text-gray-500">
                        {line.quantity} × {formatCurrency(line.costPrice)}
                      </p>
                    </div>

                    <p className="font-semibold">
                      {formatCurrency(line.quantity * line.costPrice)}
                    </p>
                  </div>
                ))}
              </div>
            )}

            <div className="flex justify-between border-t pt-3">
              <span className="font-semibold">Purchase Total</span>
              <span className="text-lg font-bold">
                {formatCurrency(viewingPurchase.total)}
              </span>
            </div>

            <Button
              fullWidth
              variant="outline"
              onClick={() => setViewingPurchase(null)}
            >
              Close
            </Button>
          </div>
        )}
      </Modal>

    </div>
  );
}

function StatCard({ title, value, icon }) {
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-5">
      <div className="flex items-center justify-between">
        <p className="text-sm text-gray-500">{title}</p>
        <div className="rounded-lg bg-blue-50 p-2 text-blue-600">
          {icon}
        </div>
      </div>

      <p className="mt-4 text-xl font-bold text-gray-900">
        {value}
      </p>
    </div>
  );
}

export default PurchasesPage;
