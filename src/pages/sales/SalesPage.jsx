import salesService from "../../services/salesService";

import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  ShoppingBag,
  IndianRupee,
  Clock,
  CheckCircle,
  Eye,
  Download
} from "lucide-react";

import SearchBar from "../../components/common/SearchBar";
import Select from "../../components/common/Select";
import DataTable from "../../components/common/DataTable";
import Button from "../../components/common/Button";

import { formatCurrency } from "../../utils/currency";
import { formatDate } from "../../utils/date";

function SalesPage() {
  const [sales, setSales] = useState([]);
  const [search, setSearch] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("ALL");
  const [paymentStatus, setPaymentStatus] = useState("ALL");

  useEffect(() => {
    salesService
      .getSales()
      .then((data) =>
        setSales(
          data
            .filter((sale) => sale.status !== "CANCELLED")
            .map((sale) => ({
              id: sale.id,
              invoiceNumber: `INV-${sale.id}`,
              customer: sale.customerName || "Walk-in",
              date: sale.createdAt,
              items: sale.items.reduce((sum, i) => sum + i.quantity, 0),
              total: sale.total,
              paymentMethod: sale.paymentMethod,
              paymentStatus: sale.status
            }))
        )
      )
      .catch(() => alert("Unable to load sales."));
  }, []);

  const filteredSales = useMemo(() => {
    return sales.filter((sale) => {
      const searchValue = search.toLowerCase();

      const matchesSearch =
        sale.invoiceNumber.toLowerCase().includes(searchValue) ||
        sale.customer.toLowerCase().includes(searchValue);

      const matchesMethod =
        paymentMethod === "ALL" ||
        sale.paymentMethod === paymentMethod;

      const matchesStatus =
        paymentStatus === "ALL" ||
        sale.paymentStatus === paymentStatus;

      return matchesSearch && matchesMethod && matchesStatus;
    });
  }, [sales, search, paymentMethod, paymentStatus]);

  const totalSales = sales.reduce(
    (sum, sale) => sum + sale.total,
    0
  );

  const paidSales = sales
    .filter((sale) => sale.paymentStatus === "PAID")
    .reduce((sum, sale) => sum + sale.total, 0);

  const pendingSales = sales
    .filter((sale) => sale.paymentStatus === "PENDING")
    .reduce((sum, sale) => sum + sale.total, 0);

  const columns = [
    {
      key: "invoiceNumber",
      label: "Invoice Number",
      render: (value) => (
        <span className="font-semibold text-blue-600">
          {value}
        </span>
      )
    },
    {
      key: "customer",
      label: "Customer",
      render: (value) => (
        <span className="font-medium text-gray-800">
          {value}
        </span>
      )
    },
    {
      key: "date",
      label: "Date",
      render: (value) => formatDate(value)
    },
    {
      key: "items",
      label: "Items"
    },
    {
      key: "total",
      label: "Total Amount",
      render: (value) => (
        <span className="font-semibold text-gray-900">
          {formatCurrency(value)}
        </span>
      )
    },
    {
      key: "paymentMethod",
      label: "Payment",
      render: (value) => (
        <span className="rounded-md bg-gray-100 px-2 py-1 text-xs font-medium text-gray-700">
          {value}
        </span>
      )
    },
    {
      key: "paymentStatus",
      label: "Status",
      render: (value) => (
        <span
          className={`rounded-full px-3 py-1 text-xs font-semibold ${
            value === "PAID"
              ? "bg-green-50 text-green-700"
              : "bg-yellow-50 text-yellow-700"
          }`}
        >
          {value === "PAID" ? "Paid" : "Pending"}
        </span>
      )
    },
    {
      key: "actions",
      label: "Action",
      render: (_, row) => (
        <Link
          to={`/app/sales/${row.id}/invoice`}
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

      {/* Heading */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            Sales History
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            Track transactions, invoices and payment status.
          </p>
        </div>

        <Link to="/app/pos">
          <Button icon={<ShoppingBag size={17} />}>
            New Sale
          </Button>
        </Link>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">

        <StatCard
          title="Total Orders"
          value={sales.length}
          icon={<ShoppingBag size={21} />}
          color="blue"
        />

        <StatCard
          title="Total Sales"
          value={formatCurrency(totalSales)}
          icon={<IndianRupee size={21} />}
          color="purple"
        />

        <StatCard
          title="Paid Amount"
          value={formatCurrency(paidSales)}
          icon={<CheckCircle size={21} />}
          color="green"
        />

        <StatCard
          title="Pending Amount"
          value={formatCurrency(pendingSales)}
          icon={<Clock size={21} />}
          color="yellow"
        />

      </div>

      {/* Filters */}
      <div className="flex flex-col gap-3 rounded-xl border border-gray-200 bg-white p-4 lg:flex-row">

        <div className="flex-1">
          <SearchBar
            value={search}
            onChange={setSearch}
            placeholder="Search invoice or customer..."
          />
        </div>

        <div className="w-full lg:w-48">
          <Select
            value={paymentMethod}
            onChange={setPaymentMethod}
            options={[
              { value: "ALL", label: "All Payment Methods" },
              { value: "CASH", label: "Cash" },
              { value: "UPI", label: "UPI" },
              { value: "CARD", label: "Card" },
              { value: "BANK_TRANSFER", label: "Bank Transfer" }
            ]}
          />
        </div>

        <div className="w-full lg:w-44">
          <Select
            value={paymentStatus}
            onChange={setPaymentStatus}
            options={[
              { value: "ALL", label: "All Statuses" },
              { value: "PAID", label: "Paid" },
              { value: "PENDING", label: "Pending" }
            ]}
          />
        </div>

      </div>

      {/* Sales table */}
      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white">

        <div className="border-b border-gray-100 p-5">
          <h2 className="font-semibold text-gray-900">
            All Transactions
          </h2>

          <p className="mt-1 text-sm text-gray-500">
            Showing {filteredSales.length} of {sales.length} transactions
          </p>
        </div>

        <DataTable
          columns={columns}
          data={filteredSales}
          rowKey="id"
          emptyTitle="No sales found"
          emptyDescription="Try changing your search or filters."
        />

      </div>

    </div>
  );
}

function StatCard({ title, value, icon, color }) {
  const colors = {
    blue: "bg-blue-50 text-blue-600",
    purple: "bg-purple-50 text-purple-600",
    green: "bg-green-50 text-green-600",
    yellow: "bg-yellow-50 text-yellow-600"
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

export default SalesPage;
