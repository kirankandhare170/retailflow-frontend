import customerService from "../../services/customerService";

import { useEffect, useMemo, useState } from "react";
import {
  Users,
  UserPlus,
  Phone,
  Mail,
  Eye,
  Pencil,
  Trash2
} from "lucide-react";

import Button from "../../components/common/Button";
import Input from "../../components/common/Input";
import Modal from "../../components/common/Modal";
import ConfirmDialog from "../../components/common/ConfirmDialog";
import SearchBar from "../../components/common/SearchBar";
import DataTable from "../../components/common/DataTable";

import { formatCurrency } from "../../utils/currency";
import { formatDate } from "../../utils/date";

const emptyForm = {
  name: "",
  phone: "",
  email: "",
  address: ""
};

function CustomersPage() {
  const [customers, setCustomers] = useState([]);
  const [search, setSearch] = useState("");

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCustomer, setEditingCustomer] = useState(null);
  const [viewingCustomer, setViewingCustomer] = useState(null);
  const [deleteCustomer, setDeleteCustomer] = useState(null);

  const [formData, setFormData] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const load = async () => {
    try {
      setCustomers(await customerService.getCustomers());
    } catch (error) {
      alert(error.response?.data?.message || "Request failed.");
    }
  };

  useEffect(() => {
    load();
  }, []);

  const filteredCustomers = useMemo(() => {
    const value = search.toLowerCase();

    return customers.filter((customer) =>
      customer.name.toLowerCase().includes(value) ||
      customer.phone.includes(value) ||
      customer.email.toLowerCase().includes(value)
    );
  }, [customers, search]);

  const totalCustomers = customers.length;

  const totalRevenue = customers.reduce(
    (sum, customer) => sum + customer.totalSpent,
    0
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
  };

  const openAddModal = () => {
    setEditingCustomer(null);
    setFormData(emptyForm);
    setErrors({});
    setIsModalOpen(true);
  };

  const openEditModal = (customer) => {
    setEditingCustomer(customer);

    setFormData({
      name: customer.name,
      phone: customer.phone,
      email: customer.email,
      address: customer.address
    });

    setErrors({});
    setIsModalOpen(true);
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Customer name is required.";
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

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!validateForm()) return;

    setLoading(true);

    try {
      if (editingCustomer) {
        await customerService.updateCustomer(editingCustomer.id, formData);
      } else {
        await customerService.createCustomer(formData);
      }
      await load();
      setIsModalOpen(false);
      setFormData(emptyForm);
      setEditingCustomer(null);
    } catch (error) {
      alert(error.response?.data?.message || "Request failed.");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!deleteCustomer) return;
    try {
      await customerService.deactivateCustomer(deleteCustomer.id);
      await load();
    } catch (error) {
      alert(error.response?.data?.message || "Request failed.");
    }
    setDeleteCustomer(null);
  };

  const columns = [
    {
      key: "name",
      label: "Customer",
      render: (value, row) => (
        <div>
          <p className="font-semibold text-gray-900">{value}</p>
          <p className="text-xs text-gray-500">{row.email}</p>
        </div>
      )
    },
    {
      key: "phone",
      label: "Phone"
    },
    {
      key: "totalOrders",
      label: "Orders"
    },
    {
      key: "totalSpent",
      label: "Total Spent",
      render: (value) => (
        <span className="font-semibold text-gray-900">
          {formatCurrency(value)}
        </span>
      )
    },
    {
      key: "lastPurchase",
      label: "Last Purchase",
      render: (value) => value ? formatDate(value) : "No purchases"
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
            onClick={() => setViewingCustomer(row)}
            title="View customer"
            className="rounded-lg p-2 text-gray-500 hover:bg-blue-50 hover:text-blue-600"
          >
            <Eye size={16} />
          </button>

          <button
            type="button"
            onClick={() => openEditModal(row)}
            title="Edit customer"
            className="rounded-lg p-2 text-gray-500 hover:bg-blue-50 hover:text-blue-600"
          >
            <Pencil size={16} />
          </button>

          <button
            type="button"
            onClick={() => setDeleteCustomer(row)}
            title="Deactivate customer"
            className="rounded-lg p-2 text-gray-500 hover:bg-red-50 hover:text-red-600"
          >
            <Trash2 size={16} />
          </button>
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
            Customers
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            Manage your customer relationships and purchase records.
          </p>
        </div>

        <Button
          icon={<UserPlus size={17} />}
          onClick={openAddModal}
        >
          Add Customer
        </Button>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="rounded-xl border border-gray-200 bg-white p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm text-gray-500">Total Customers</p>
            <Users className="text-blue-600" size={22} />
          </div>
          <p className="mt-3 text-2xl font-bold text-gray-900">
            {totalCustomers}
          </p>
        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm text-gray-500">Customer Purchase Value</p>
            <span className="text-green-600">₹</span>
          </div>
          <p className="mt-3 text-2xl font-bold text-gray-900">
            {formatCurrency(totalRevenue)}
          </p>
        </div>
      </div>

      {/* Search */}
      <div className="rounded-xl border border-gray-200 bg-white p-4">
        <SearchBar
          value={search}
          onChange={setSearch}
          placeholder="Search customer name, phone or email..."
        />
      </div>

      {/* Customer table */}
      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white">
        <div className="border-b border-gray-100 p-5">
          <h2 className="font-semibold text-gray-900">
            Customer Directory
          </h2>
          <p className="mt-1 text-sm text-gray-500">
            Showing {filteredCustomers.length} customers
          </p>
        </div>

        <DataTable
          columns={columns}
          data={filteredCustomers}
          rowKey="id"
          emptyTitle="No customers found"
          emptyDescription="Add a customer or change your search."
        />
      </div>

      {/* Add / Edit Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={editingCustomer ? "Edit Customer" : "Add Customer"}
        size="md"
      >
        <form onSubmit={handleSubmit} className="space-y-4">

          <Input
            label="Customer Name"
            placeholder="Enter full name"
            value={formData.name}
            onChange={(value) => handleChange("name", value)}
            error={errors.name}
            required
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
            placeholder="customer@example.com"
            value={formData.email}
            onChange={(value) => handleChange("email", value)}
            error={errors.email}
          />

          <Input
            label="Address"
            placeholder="Enter customer address"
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
              {editingCustomer ? "Update Customer" : "Save Customer"}
            </Button>
          </div>

        </form>
      </Modal>

      {/* Customer Details Modal */}
      <Modal
        isOpen={Boolean(viewingCustomer)}
        onClose={() => setViewingCustomer(null)}
        title="Customer Details"
        size="md"
      >
        {viewingCustomer && (
          <div className="space-y-5">

            <div>
              <h3 className="text-xl font-bold text-gray-900">
                {viewingCustomer.name}
              </h3>
              <p className="mt-1 text-sm text-gray-500">
                Customer ID: {viewingCustomer.id}
              </p>
            </div>

            <div className="space-y-3">
              <div className="flex items-center gap-3 text-sm text-gray-600">
                <Phone size={17} />
                {viewingCustomer.phone}
              </div>

              <div className="flex items-center gap-3 text-sm text-gray-600">
                <Mail size={17} />
                {viewingCustomer.email || "No email provided"}
              </div>

              <p className="text-sm text-gray-600">
                Address: {viewingCustomer.address || "Not provided"}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-lg bg-gray-50 p-4">
                <p className="text-xs text-gray-500">Total Orders</p>
                <p className="mt-2 text-xl font-bold">
                  {viewingCustomer.totalOrders}
                </p>
              </div>

              <div className="rounded-lg bg-gray-50 p-4">
                <p className="text-xs text-gray-500">Total Spent</p>
                <p className="mt-2 text-xl font-bold">
                  {formatCurrency(viewingCustomer.totalSpent)}
                </p>
              </div>
            </div>

            <Button
              fullWidth
              variant="outline"
              onClick={() => setViewingCustomer(null)}
            >
              Close
            </Button>

          </div>
        )}
      </Modal>

      {/* Deactivation Confirmation */}
      <ConfirmDialog
        isOpen={Boolean(deleteCustomer)}
        onClose={() => setDeleteCustomer(null)}
        onConfirm={handleDelete}
        title="Deactivate Customer?"
        message={`Are you sure you want to deactivate ${deleteCustomer?.name}? Existing sales history should be retained.`}
        confirmText="Deactivate"
      />

    </div>
  );
}

export default CustomersPage;
