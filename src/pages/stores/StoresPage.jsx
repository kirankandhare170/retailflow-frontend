import { useEffect, useMemo, useState } from "react";
import storeService from "../../services/storeService";

import {
  Plus,
  Store,
  MapPin,
  Phone,
  Eye,
  Pencil,
  Trash2,
  Star
} from "lucide-react";

import Button from "../../components/common/Button";
import Input from "../../components/common/Input";
import Modal from "../../components/common/Modal";
import ConfirmDialog from "../../components/common/ConfirmDialog";
import SearchBar from "../../components/common/SearchBar";
import DataTable from "../../components/common/DataTable";

const emptyForm = {
  name: "",
  code: "",
  phone: "",
  email: "",
  address: ""
};

function StoresPage() {
  const [stores, setStores] = useState([]);
  const [search, setSearch] = useState("");

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingStore, setEditingStore] = useState(null);
  const [viewingStore, setViewingStore] = useState(null);
  const [deactivatingStore, setDeactivatingStore] = useState(null);

  const [formData, setFormData] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const load = () =>
    storeService
      .getStores()
      .then((data) => setStores([...data].reverse()))
      .catch((error) => alert(error.response?.data?.message || "Request failed."));

  useEffect(() => {
    load();
  }, []);

  const activeStores = stores.filter((store) => store.active).length;

  const filteredStores = useMemo(() => {
    const value = search.toLowerCase();

    return stores.filter((store) =>
      store.name.toLowerCase().includes(value) ||
      store.code.toLowerCase().includes(value) ||
      store.address.toLowerCase().includes(value) ||
      store.phone.includes(value)
    );
  }, [stores, search]);

  const updateField = (field, value) => {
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
    setEditingStore(null);
    setFormData(emptyForm);
    setErrors({});
    setIsModalOpen(true);
  };

  const openEditModal = (store) => {
    setEditingStore(store);

    setFormData({
      name: store.name,
      code: store.code,
      phone: store.phone,
      email: store.email,
      address: store.address
    });

    setErrors({});
    setIsModalOpen(true);
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Store name is required.";
    }

    if (!formData.code.trim()) {
      newErrors.code = "Store code is required.";
    } else if (
      stores.some(
        (store) =>
          store.code.toLowerCase() === formData.code.toLowerCase() &&
          store.id !== editingStore?.id
      )
    ) {
      newErrors.code = "This store code already exists.";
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

    if (!formData.address.trim()) {
      newErrors.address = "Store address is required.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!validateForm()) return;

    setLoading(true);

    try {
      if (editingStore) {
        await storeService.updateStore(editingStore.id, formData);
      } else {
        await storeService.createStore(formData);
      }
      await load();
      setIsModalOpen(false);
      setEditingStore(null);
      setFormData(emptyForm);
    } catch (error) {
      alert(error.response?.data?.message || "Request failed.");
    } finally {
      setLoading(false);
    }
  };

  const setPrimaryStore = (storeId) =>
    storeService
      .updateStore(storeId, { primary: true })
      .then(load)
      .catch((error) => alert(error.response?.data?.message || "Request failed."));

  const handleDeactivate = () => {
    if (!deactivatingStore) return;
    storeService
      .deactivateStore(deactivatingStore.id)
      .then(load)
      .catch((error) => alert(error.response?.data?.message || "Request failed."));
    setDeactivatingStore(null);
  };

  const columns = [
    {
      key: "name",
      label: "Store",
      render: (value, row) => (
        <div>
          <p className="font-semibold text-gray-900">{value}</p>
          <p className="text-xs text-gray-500">{row.code}</p>
        </div>
      )
    },
    {
      key: "address",
      label: "Address",
      render: (value) => (
        <span className="text-sm text-gray-600">{value}</span>
      )
    },
    {
      key: "phone",
      label: "Contact"
    },
    {
      key: "primary",
      label: "Primary",
      render: (value) =>
        value ? (
          <span className="inline-flex items-center gap-1 rounded-full bg-yellow-50 px-3 py-1 text-xs font-semibold text-yellow-700">
            <Star size={12} /> Primary
          </span>
        ) : (
          <span className="text-sm text-gray-400">—</span>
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
        <div className="flex items-center gap-1">
          <button
            type="button"
            title="View store"
            onClick={() => setViewingStore(row)}
            className="rounded-lg p-2 text-gray-500 hover:bg-blue-50 hover:text-blue-600"
          >
            <Eye size={16} />
          </button>

          <button
            type="button"
            title="Edit store"
            onClick={() => openEditModal(row)}
            className="rounded-lg p-2 text-gray-500 hover:bg-blue-50 hover:text-blue-600"
          >
            <Pencil size={16} />
          </button>

          {!row.primary && row.active && (
            <button
              type="button"
              title="Set as primary"
              onClick={() => setPrimaryStore(row.id)}
              className="rounded-lg p-2 text-gray-500 hover:bg-yellow-50 hover:text-yellow-600"
            >
              <Star size={16} />
            </button>
          )}

          {row.active && !row.primary && (
            <button
              type="button"
              title="Deactivate store"
              onClick={() => setDeactivatingStore(row)}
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
            Stores & Branches
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            Manage your company's retail locations.
          </p>
        </div>

        <Button
          icon={<Plus size={17} />}
          onClick={openAddModal}
        >
          Add Store
        </Button>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <StatCard
          title="Total Stores"
          value={stores.length}
          icon={<Store size={21} />}
        />

        <StatCard
          title="Active Stores"
          value={activeStores}
          icon={<Store size={21} />}
        />

        <StatCard
          title="Inactive Stores"
          value={stores.length - activeStores}
          icon={<MapPin size={21} />}
        />
      </div>

      {/* Search */}
      <div className="rounded-xl border border-gray-200 bg-white p-4">
        <SearchBar
          value={search}
          onChange={setSearch}
          placeholder="Search store name, code, address or phone..."
        />
      </div>

      {/* Stores Table */}
      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white">
        <div className="border-b border-gray-100 p-5">
          <h2 className="font-semibold text-gray-900">
            Store Directory
          </h2>
          <p className="mt-1 text-sm text-gray-500">
            Showing {filteredStores.length} stores
          </p>
        </div>

        <DataTable
          columns={columns}
          data={filteredStores}
          rowKey="id"
          emptyTitle="No stores found"
          emptyDescription="Add a store or change your search."
        />
      </div>

      {/* Add / Edit Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={editingStore ? "Edit Store" : "Add Store"}
        size="md"
      >
        <form onSubmit={handleSubmit} className="space-y-4">

          <Input
            label="Store Name"
            placeholder="Example: Pune Main Branch"
            value={formData.name}
            onChange={(value) => updateField("name", value)}
            error={errors.name}
            required
          />

          <Input
            label="Store Code"
            placeholder="STR-003"
            value={formData.code}
            onChange={(value) => updateField("code", value.toUpperCase())}
            error={errors.code}
            required
          />

          <Input
            label="Mobile Number"
            type="tel"
            placeholder="9876543210"
            value={formData.phone}
            onChange={(value) =>
              updateField("phone", value.replace(/\D/g, "").slice(0, 10))
            }
            error={errors.phone}
            required
          />

          <Input
            label="Email Address"
            type="email"
            placeholder="store@example.com"
            value={formData.email}
            onChange={(value) => updateField("email", value)}
            error={errors.email}
          />

          <Input
            label="Full Address"
            placeholder="Area, City, State"
            value={formData.address}
            onChange={(value) => updateField("address", value)}
            error={errors.address}
            required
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
              {editingStore ? "Update Store" : "Save Store"}
            </Button>
          </div>

        </form>
      </Modal>

      {/* Store Details */}
      <Modal
        isOpen={Boolean(viewingStore)}
        onClose={() => setViewingStore(null)}
        title="Store Details"
        size="md"
      >
        {viewingStore && (
          <div className="space-y-4">
            <div>
              <h3 className="text-xl font-bold text-gray-900">
                {viewingStore.name}
              </h3>
              <p className="text-sm text-gray-500">
                {viewingStore.code}
              </p>
            </div>

            <div className="space-y-3 rounded-lg bg-gray-50 p-4 text-sm text-gray-600">
              <p className="flex items-center gap-2">
                <MapPin size={17} />
                {viewingStore.address}
              </p>

              <p className="flex items-center gap-2">
                <Phone size={17} />
                {viewingStore.phone}
              </p>

              <p>Email: {viewingStore.email || "Not provided"}</p>
              <p>Status: {viewingStore.active ? "Active" : "Inactive"}</p>
              <p>Primary: {viewingStore.primary ? "Yes" : "No"}</p>
            </div>

            <Button
              fullWidth
              variant="outline"
              onClick={() => setViewingStore(null)}
            >
              Close
            </Button>
          </div>
        )}
      </Modal>

      {/* Deactivation Confirmation */}
      <ConfirmDialog
        isOpen={Boolean(deactivatingStore)}
        onClose={() => setDeactivatingStore(null)}
        onConfirm={handleDeactivate}
        title="Deactivate Store?"
        message={`Are you sure you want to deactivate ${deactivatingStore?.name}? Existing sales and inventory history should be retained.`}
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

export default StoresPage;
