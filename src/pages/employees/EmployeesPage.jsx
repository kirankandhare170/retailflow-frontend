import { useEffect, useMemo, useState } from "react";
import employeeService from "../../services/employeeService";

import {
  Plus,
  Users,
  UserCheck,
  UserX,
  Eye,
  Pencil,
  Trash2
} from "lucide-react";

import Button from "../../components/common/Button";
import Input from "../../components/common/Input";
import Select from "../../components/common/Select";
import Modal from "../../components/common/Modal";
import ConfirmDialog from "../../components/common/ConfirmDialog";
import SearchBar from "../../components/common/SearchBar";
import DataTable from "../../components/common/DataTable";

const emptyForm = {
  name: "",
  email: "",
  phone: "",
  role: "CASHIER",
  store: "Main Store"
};

function EmployeesPage() {
  const [employees, setEmployees] = useState([]);
  const [search, setSearch] = useState("");

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingEmployee, setEditingEmployee] = useState(null);
  const [viewingEmployee, setViewingEmployee] = useState(null);
  const [deactivatingEmployee, setDeactivatingEmployee] = useState(null);

  const [formData, setFormData] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const load = async () => {
    try {
      setEmployees(await employeeService.getEmployees());
    } catch (error) {
      alert(error.response?.data?.message || "Request failed.");
    }
  };

  useEffect(() => {
    load();
  }, []);

  const activeEmployees = employees.filter(
    (employee) => employee.active
  ).length;

  const inactiveEmployees = employees.length - activeEmployees;

  const filteredEmployees = useMemo(() => {
    const value = search.toLowerCase();

    return employees.filter((employee) =>
      employee.name.toLowerCase().includes(value) ||
      employee.email.toLowerCase().includes(value) ||
      employee.phone.includes(value) ||
      employee.role.toLowerCase().includes(value)
    );
  }, [employees, search]);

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
    setEditingEmployee(null);
    setFormData(emptyForm);
    setErrors({});
    setIsModalOpen(true);
  };

  const openEditModal = (employee) => {
    setEditingEmployee(employee);

    setFormData({
      name: employee.name,
      email: employee.email,
      phone: employee.phone,
      role: employee.role,
      store: employee.store
    });

    setErrors({});
    setIsModalOpen(true);
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Employee name is required.";
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Enter a valid email address.";
    }

    if (!/^[6-9]\d{9}$/.test(formData.phone)) {
      newErrors.phone = "Enter a valid 10-digit mobile number.";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!validateForm()) return;

    setLoading(true);

    try {
      if (editingEmployee) {
        await employeeService.updateEmployee(editingEmployee.id, formData);
      } else {
        const { temporaryPassword } = await employeeService.createEmployee(formData);
        alert(`Temporary password (shown once): ${temporaryPassword}`);
      }
      await load();
      setIsModalOpen(false);
      setFormData(emptyForm);
      setEditingEmployee(null);
    } catch (error) {
      alert(error.response?.data?.message || "Request failed.");
    } finally {
      setLoading(false);
    }
  };

  const handleDeactivate = () => {
    if (!deactivatingEmployee) return;

    employeeService
      .deactivateEmployee(deactivatingEmployee.id)
      .then(load)
      .catch((error) => alert(error.response?.data?.message || "Request failed."));
    setDeactivatingEmployee(null);
  };

  const columns = [
    {
      key: "name",
      label: "Employee",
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
      key: "role",
      label: "Role",
      render: (value) => (
        <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
          {value}
        </span>
      )
    },
    {
      key: "store",
      label: "Assigned Store"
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
            title="View employee"
            onClick={() => setViewingEmployee(row)}
            className="rounded-lg p-2 text-gray-500 hover:bg-blue-50 hover:text-blue-600"
          >
            <Eye size={16} />
          </button>

          <button
            type="button"
            title="Edit employee"
            onClick={() => openEditModal(row)}
            className="rounded-lg p-2 text-gray-500 hover:bg-blue-50 hover:text-blue-600"
          >
            <Pencil size={16} />
          </button>

          {row.active && (
            <button
              type="button"
              title="Deactivate employee"
              onClick={() => setDeactivatingEmployee(row)}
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
            Employees
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            Manage staff members, roles and store assignments.
          </p>
        </div>

        <Button
          icon={<Plus size={17} />}
          onClick={openAddModal}
        >
          Add Employee
        </Button>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <StatCard
          title="Total Employees"
          value={employees.length}
          icon={<Users size={21} />}
        />

        <StatCard
          title="Active Employees"
          value={activeEmployees}
          icon={<UserCheck size={21} />}
        />

        <StatCard
          title="Inactive Employees"
          value={inactiveEmployees}
          icon={<UserX size={21} />}
        />
      </div>

      {/* Search */}
      <div className="rounded-xl border border-gray-200 bg-white p-4">
        <SearchBar
          value={search}
          onChange={setSearch}
          placeholder="Search name, email, phone or role..."
        />
      </div>

      {/* Employee Table */}
      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white">
        <div className="border-b border-gray-100 p-5">
          <h2 className="font-semibold text-gray-900">
            Employee Directory
          </h2>
          <p className="mt-1 text-sm text-gray-500">
            Showing {filteredEmployees.length} employees
          </p>
        </div>

        <DataTable
          columns={columns}
          data={filteredEmployees}
          rowKey="id"
          emptyTitle="No employees found"
          emptyDescription="Add an employee or change your search."
        />
      </div>

      {/* Add / Edit Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={editingEmployee ? "Edit Employee" : "Add Employee"}
        size="md"
      >
        <form onSubmit={handleSubmit} className="space-y-4">

          <Input
            label="Full Name"
            placeholder="Enter employee name"
            value={formData.name}
            onChange={(value) => updateField("name", value)}
            error={errors.name}
            required
          />

          <Input
            label="Email Address"
            type="email"
            placeholder="employee@example.com"
            value={formData.email}
            onChange={(value) => updateField("email", value)}
            error={errors.email}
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

          <Select
            label="Employee Role"
            value={formData.role}
            onChange={(value) => updateField("role", value)}
            options={[
              { value: "ADMIN", label: "Admin" },
              { value: "MANAGER", label: "Manager" },
              { value: "CASHIER", label: "Cashier" }
            ]}
            required
          />

          <Select
            label="Assigned Store"
            value={formData.store}
            onChange={(value) => updateField("store", value)}
            options={[
              { value: "Main Store", label: "Main Store" },
              { value: "Branch Store", label: "Branch Store" }
            ]}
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
              {editingEmployee ? "Update Employee" : "Save Employee"}
            </Button>
          </div>

        </form>
      </Modal>

      {/* Employee Details */}
      <Modal
        isOpen={Boolean(viewingEmployee)}
        onClose={() => setViewingEmployee(null)}
        title="Employee Details"
        size="md"
      >
        {viewingEmployee && (
          <div className="space-y-4">
            <div>
              <h3 className="text-xl font-bold text-gray-900">
                {viewingEmployee.name}
              </h3>
              <p className="text-sm text-gray-500">
                {viewingEmployee.role}
              </p>
            </div>

            <div className="space-y-3 rounded-lg bg-gray-50 p-4 text-sm">
              <p>Email: {viewingEmployee.email}</p>
              <p>Phone: {viewingEmployee.phone}</p>
              <p>Store: {viewingEmployee.store}</p>
              <p>
                Status: {viewingEmployee.active ? "Active" : "Inactive"}
              </p>
            </div>

            <Button
              fullWidth
              variant="outline"
              onClick={() => setViewingEmployee(null)}
            >
              Close
            </Button>
          </div>
        )}
      </Modal>

      {/* Deactivation Confirmation */}
      <ConfirmDialog
        isOpen={Boolean(deactivatingEmployee)}
        onClose={() => setDeactivatingEmployee(null)}
        onConfirm={handleDeactivate}
        title="Deactivate Employee?"
        message={`Are you sure you want to deactivate ${deactivatingEmployee?.name}? They should no longer be able to access the application.`}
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

export default EmployeesPage;
