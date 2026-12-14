import supplierService from "../../services/supplierService";

import { useEffect, useMemo, useState } from "react";
import {
  Truck,
  Plus,
  Eye,
  Pencil,
  Trash2,
  Phone,
  Mail
} from "lucide-react";

import Button from "../../components/common/Button";
import Input from "../../components/common/Input";
import Modal from "../../components/common/Modal";
import ConfirmDialog from "../../components/common/ConfirmDialog";
import SearchBar from "../../components/common/SearchBar";
import DataTable from "../../components/common/DataTable";

import { formatCurrency } from "../../utils/currency";

const emptyForm = {
  name: "",
  contactPerson: "",
  phone: "",
  email: "",
  gstin: "",
  address: ""
};

function SuppliersPage() {
  const [suppliers, setSuppliers] = useState([]);
  const [search, setSearch] = useState("");

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingSupplier, setEditingSupplier] = useState(null);
  const [viewingSupplier, setViewingSupplier] = useState(null);
  const [deleteSupplier, setDeleteSupplier] = useState(null);

  const [formData, setFormData] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const load = async () => {
    try {
      setSuppliers(await supplierService.getSuppliers());
    } catch (error) {
      alert(error.response?.data?.message || "Request failed.");
    }
  };

  useEffect(() => {
    load();
  }, []);

  const filteredSuppliers = useMemo(() => {
    const value = search.toLowerCase();

    return suppliers.filter((supplier) =>
      supplier.name.toLowerCase().includes(value) ||
      supplier.contactPerson.toLowerCase().includes(value) ||
      supplier.phone.includes(value) ||
      supplier.gstin.toLowerCase().includes(value)
    );
  }, [suppliers, search]);

  const totalPurchases = suppliers.reduce(
    (sum, supplier) => sum + supplier.totalPurchases,
    0
  );

  const activeSuppliers = suppliers.filter(
    (supplier) => supplier.active
  ).length;

  const handleChange = (field, value) => {
    setFormData((previous) => ({
      ...previous,
      [field]: value
    }));

    setErrors((previous) => ({
      ...previous,
      [field]: ""
    }));
  };

  const openAddModal = () => {
    setEditingSupplier(null);
    setFormData(emptyForm);
    setErrors({});
    setIsModalOpen(true);
  };

  const openEditModal = (supplier) => {
    setEditingSupplier(supplier);

    setFormData({
      name: supplier.name,
      contactPerson: supplier.contactPerson,
      phone: supplier.phone,
      email: supplier.email,
      gstin: supplier.gstin,
      address: supplier.address
    });

    setErrors({});
    setIsModalOpen(true);
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Supplier name is required.";
    }

    if (!/^[6-9]\d{9}$/.test(formData.phone)) {
      newErrors.phone = "Enter a valid 10-digit mobile number.";
    }

    if (
      formData.email &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)
    ) {
      newErrors.email = "Enter a valid email address.";
    }

    if (
      formData.gstin &&
      !/^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z][1-9A-Z]Z[0-9A-Z]$/.test(
        formData.gstin.toUpperCase()
      )
    ) {
      newErrors.gstin = "Enter a valid GSTIN format.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!validateForm()) return;

    setLoading(true);

    try {
      if (editingSupplier) {
        await supplierService.updateSupplier(editingSupplier.id, { ...formData, gstin: formData.gstin.toUpperCase() });
      } else {
        await supplierService.createSupplier({ ...formData, gstin: formData.gstin.toUpperCase() });
      }
      await load();
      setIsModalOpen(false);
      setFormData(emptyForm);
      setEditingSupplier(null);
    } catch (error) {
      alert(error.response?.data?.message || "Request failed.");
    } finally {
      setLoading(false);
    }
  };

  const handleDeactivate = async () => {
    if (!deleteSupplier) return;
    try {
      await supplierService.deactivateSupplier(deleteSupplier.id);
      await load();
    } catch (error) {
      alert(error.response?.data?.message || "Request failed.");
    }
    setDeleteSupplier(null);
  };

  const columns = [
    {
      key: "name",
      label: "Supplier",
      render: (value, row) => (
        <div>
          <p className="font-semibold text-gray-900">{value}</p>
          <p className="text-xs text-gray-500">{row.contactPerson}</p>
        </div>
      )
    },
    {
      key: "phone",
      label: "Phone"
    },
    {
      key: "gstin",
      label: "GSTIN",
      render: (value) => value || "—"
    },
    {
      key: "totalPurchases",
      label: "Total Purchases",
      render: (value) => (
        <span className="font-semibold text-gray-900">
          {formatCurrency(value)}
        </span>
      )
    },
    {
      key: "active",
      label: "Status",
      render: (value) => (
        <span
          className={`rounded-full px-3 py-1 text-xs font-semibold ${
            value
              ? "bg-green-50 text-green-700"
              : "bg-gray-100 text-gray-600"
          }`}
        >
          {value ? "Active" : "Inactive"}
        </span>
      )
    },
    {
      key: "actions",
      label: "Actions",
      render: (_, row) => (
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setViewingSupplier(row)}
            title="View supplier"
            className="rounded-lg p-2 text-gray-500 hover:bg-blue-50 hover:text-blue-600"
          >
            <Eye size={16} />
          </button>

          <button
            type="button"
            onClick={() => openEditModal(row)}
            title="Edit supplier"
            className="rounded-lg p-2 text-gray-500 hover:bg-blue-50 hover:text-blue-600"
          >
            <Pencil size={16} />
          </button>

          {row.active && (
            <button
              type="button"
              onClick={() => setDeleteSupplier(row)}
              title="Deactivate supplier"
              className="rounded-lg p-2 text-gray-500 hover:bg-red-50 hover:text-red-600"
            >
              <Trash2 size={16} />
            </button>
          )}
        </div>
      )
    }
  ];

  return (
    <div className="space-y-6">

      {/* Heading */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            Suppliers
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            Manage vendors and supplier relationships.
          </p>
        </div>

        <Button
          icon={<Plus size={17} />}
          onClick={openAddModal}
        >
          Add Supplier
        </Button>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">

        <StatCard
          title="Total Suppliers"
          value={suppliers.length}
          icon={<Truck size={21} />}
        />

        <StatCard
          title="Active Suppliers"
          value={activeSuppliers}
          icon={<Eye size={21} />}
        />

        <StatCard
          title="Total Purchase Value"
          value={formatCurrency(totalPurchases)}
          icon={<span className="text-lg font-bold">₹</span>}
        />

      </div>

      {/* Search */}
      <div className="rounded-xl border border-gray-200 bg-white p-4">
        <SearchBar
          value={search}
          onChange={setSearch}
          placeholder="Search supplier, contact, phone or GSTIN..."
        />
      </div>

      {/* Table */}
      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white">

        <div className="border-b border-gray-100 p-5">
          <h2 className="font-semibold text-gray-900">
            Supplier Directory
          </h2>

          <p className="mt-1 text-sm text-gray-500">
            Showing {filteredSuppliers.length} suppliers
          </p>
        </div>

        <DataTable
          columns={columns}
          data={filteredSuppliers}
          rowKey="id"
          emptyTitle="No suppliers found"
          emptyDescription="Add a supplier or change your search."
        />

      </div>

      {/* Add / Edit Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={editingSupplier ? "Edit Supplier" : "Add Supplier"}
        size="md"
      >
        <form onSubmit={handleSubmit} className="space-y-4">

          <Input
            label="Supplier Company Name"
            placeholder="Enter company name"
            value={formData.name}
            onChange={(value) => handleChange("name", value)}
            error={errors.name}
            required
          />

          <Input
            label="Contact Person"
            placeholder="Enter contact person"
            value={formData.contactPerson}
            onChange={(value) => handleChange("contactPerson", value)}
          />

          <Input
            label="Mobile Number"
            type="tel"
            placeholder="9876543210"
            value={formData.phone}
            onChange={(value) =>
              handleChange("phone", value.replace(/\D/g, "").slice(0, 10))
            }
            error={errors.phone}
            required
          />

          <Input
            label="Email Address"
            type="email"
            placeholder="supplier@example.com"
            value={formData.email}
            onChange={(value) => handleChange("email", value)}
            error={errors.email}
          />

          <Input
            label="GSTIN"
            placeholder="27ABCDE1234F1Z5"
            value={formData.gstin}
            onChange={(value) =>
              handleChange("gstin", value.toUpperCase())
            }
            error={errors.gstin}
          />

          <Input
            label="Address"
            placeholder="Supplier address"
            value={formData.address}
            onChange={(value) => handleChange("address", value)}
          />

          <div className="flex justify-end gap-3 pt-3">
            <Button
              type="button"
              variant="outline"
              onClick={() => setIsModalOpen(false)}
            >
              Cancel
            </Button>

            <Button type="submit" loading={loading}>
              {editingSupplier ? "Update Supplier" : "Save Supplier"}
            </Button>
          </div>

        </form>
      </Modal>

      {/* View Supplier */}
      <Modal
        isOpen={Boolean(viewingSupplier)}
        onClose={() => setViewingSupplier(null)}
        title="Supplier Details"
        size="md"
      >
        {viewingSupplier && (
          <div className="space-y-5">

            <div>
              <h3 className="text-xl font-bold text-gray-900">
                {viewingSupplier.name}
              </h3>

              <p className="mt-1 text-sm text-gray-500">
                Contact: {viewingSupplier.contactPerson || "Not provided"}
              </p>
            </div>

            <div className="space-y-3 text-sm text-gray-600">
              <p className="flex items-center gap-3">
                <Phone size={17} />
                {viewingSupplier.phone}
              </p>

              <p className="flex items-center gap-3">
                <Mail size={17} />
                {viewingSupplier.email || "No email provided"}
              </p>

              <p>GSTIN: {viewingSupplier.gstin || "Not provided"}</p>
              <p>Address: {viewingSupplier.address || "Not provided"}</p>
            </div>

            <div className="rounded-lg bg-gray-50 p-4">
              <p className="text-xs text-gray-500">
                Total Purchase Value
              </p>

              <p className="mt-2 text-xl font-bold text-gray-900">
                {formatCurrency(viewingSupplier.totalPurchases)}
              </p>
            </div>

            <Button
              fullWidth
              variant="outline"
              onClick={() => setViewingSupplier(null)}
            >
              Close
            </Button>

          </div>
        )}
      </Modal>

      {/* Deactivation Confirmation */}
      <ConfirmDialog
        isOpen={Boolean(deleteSupplier)}
        onClose={() => setDeleteSupplier(null)}
        onConfirm={handleDeactivate}
        title="Deactivate Supplier?"
        message={`Are you sure you want to deactivate ${deleteSupplier?.name}? Existing purchase records will be retained.`}
        confirmText="Deactivate"
      />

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

export default SuppliersPage;
