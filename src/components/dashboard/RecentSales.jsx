
import { Link } from "react-router-dom";
import { ArrowRight, Receipt } from "lucide-react";

import DataTable from "../common/DataTable";
import { formatCurrency } from "../../utils/currency";
import { formatDate } from "../../utils/date";

const sampleSales = [
  {
    id: 1,
    invoiceNumber: "INV-2026-001",
    customer: "Rahul Sharma",
    date: "2026-12-13",
    amount: 4500,
    status: "PAID"
  },
  {
    id: 2,
    invoiceNumber: "INV-2026-002",
    customer: "Priya Patil",
    date: "2026-12-13",
    amount: 2800,
    status: "PENDING"
  },
  {
    id: 3,
    invoiceNumber: "INV-2026-003",
    customer: "Amit Kumar",
    date: "2026-12-12",
    amount: 6200,
    status: "PAID"
  },
  {
    id: 4,
    invoiceNumber: "INV-2026-004",
    customer: "Sneha Joshi",
    date: "2026-12-12",
    amount: 1500,
    status: "REFUNDED"
  }
];

function RecentSales({
  sales = sampleSales,
  loading = false
}) {
  const columns = [
    {
      key: "invoiceNumber",
      label: "Invoice",
      className: "font-semibold text-gray-900"
    },
    {
      key: "customer",
      label: "Customer"
    },
    {
      key: "date",
      label: "Date",
      render: (row) => formatDate(row.date)
    },
    {
      key: "amount",
      label: "Amount",
      render: (row) => (
        <span className="font-semibold text-gray-900">
          {formatCurrency(row.amount)}
        </span>
      )
    },
    {
      key: "status",
      label: "Status",
      render: (row) => {
        const statusStyles = {
          PAID: "bg-green-50 text-green-700",
          PENDING: "bg-yellow-50 text-yellow-700",
          REFUNDED: "bg-red-50 text-red-700"
        };

        return (
          <span
            className={`
              rounded-full px-3 py-1 text-xs font-semibold
              ${statusStyles[row.status] || "bg-gray-100 text-gray-600"}
            `}
          >
            {row.status}
          </span>
        );
      }
    }
  ];

  return (
    <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">

      {/* Heading */}
      <div className="mb-5 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="rounded-lg bg-blue-50 p-2 text-blue-600">
            <Receipt size={20} />
          </div>

          <div>
            <h2 className="font-bold text-gray-900">
              Recent Sales
            </h2>

            <p className="text-xs text-gray-500">
              Latest customer transactions
            </p>
          </div>
        </div>

        <Link
          to="/app/sales"
          className="flex items-center gap-1 text-sm font-semibold text-blue-600 hover:text-blue-700"
        >
          View All
          <ArrowRight size={16} />
        </Link>
      </div>

      {/* Transactions table */}
      <DataTable
        columns={columns}
        data={sales}
        loading={loading}
        emptyTitle="No recent sales"
        emptyDescription="Your latest transactions will appear here."
      />
    </div>
  );
}

export default RecentSales;
