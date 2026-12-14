import { useEffect, useMemo, useState } from "react";
import salesService from "../../services/salesService";

import {
  TrendingUp,
  ShoppingCart,
  IndianRupee,
  Package,
  Download,
  CalendarDays
} from "lucide-react";

import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar
} from "recharts";

import Button from "../../components/common/Button";
import Select from "../../components/common/Select";

import { formatCurrency } from "../../utils/currency";

function ReportsPage() {
  const [dateRange, setDateRange] = useState("7");

  const [sales, setSales] = useState([]);

  useEffect(() => {
    salesService
      .getSales()
      .then((data) => setSales(data.filter((s) => s.status === "PAID")))
      .catch(() => alert("Unable to load reports."));
  }, []);

  const { salesData, topProducts, paymentData } = useMemo(() => {
    const days = Number(dateRange) || 1;
    const buckets = Array.from({ length: days }, (_, i) => {
      const d = new Date();
      d.setDate(d.getDate() - (days - 1 - i));
      return {
        key: d.toDateString(),
        day: d.toLocaleDateString("en-IN", { day: "2-digit", month: "short" }),
        revenue: 0,
        orders: 0
      };
    });
    const sold = {};
    const methods = {};
    sales.forEach((sale) => {
      const bucket = buckets.find((b) => b.key === new Date(sale.createdAt).toDateString());
      if (!bucket) return;
      bucket.revenue += sale.total;
      bucket.orders += 1;
      methods[sale.paymentMethod] = (methods[sale.paymentMethod] || 0) + sale.total;
      sale.items.forEach((item) => {
        const row = sold[item.productId] || { name: item.name, sold: 0, revenue: 0 };
        row.sold += item.quantity;
        row.revenue += item.quantity * item.price;
        sold[item.productId] = row;
      });
    });
    return {
      salesData: buckets,
      topProducts: Object.values(sold).sort((a, b) => b.sold - a.sold).slice(0, 5),
      paymentData: Object.entries(methods).map(([method, amount]) => ({ method, amount }))
    };
  }, [sales, dateRange]);

  const reportData = useMemo(() => {
    const days = Number(dateRange);

    const selectedSales = salesData.slice(
      Math.max(0, salesData.length - days)
    );

    const revenue = selectedSales.reduce(
      (sum, item) => sum + item.revenue,
      0
    );

    const orders = selectedSales.reduce(
      (sum, item) => sum + item.orders,
      0
    );

    return {
      selectedSales,
      revenue,
      orders,
      averageOrderValue: orders ? revenue / orders : 0
    };
  }, [salesData, dateRange]);

  const handleExport = () => {
    const headers = ["Day", "Revenue", "Orders"];

    const rows = reportData.selectedSales.map((item) => [
      item.day,
      item.revenue,
      item.orders
    ]);

    const csv = [
      headers.join(","),
      ...rows.map((row) => row.join(","))
    ].join("\n");

    const blob = new Blob([csv], {
      type: "text/csv;charset=utf-8;"
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "retailflow-sales-report.csv";
    link.click();

    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">

      {/* Heading */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            Reports & Analytics
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            Understand your store's sales and business performance.
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <div className="w-44">
            <Select
              value={dateRange}
              onChange={setDateRange}
              options={[
                { value: "7", label: "Last 7 days" },
                { value: "30", label: "Last 30 days" },
                { value: "90", label: "Last 90 days" }
              ]}
            />
          </div>

          <Button
            variant="outline"
            icon={<Download size={16} />}
            onClick={handleExport}
          >
            Export CSV
          </Button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">

        <StatCard
          title="Total Revenue"
          value={formatCurrency(reportData.revenue)}
          subtitle="Selected sample period"
          icon={<IndianRupee size={21} />}
        />

        <StatCard
          title="Total Orders"
          value={reportData.orders.toLocaleString("en-IN")}
          subtitle="Completed sample orders"
          icon={<ShoppingCart size={21} />}
        />

        <StatCard
          title="Average Order Value"
          value={formatCurrency(reportData.averageOrderValue)}
          subtitle="Revenue divided by orders"
          icon={<TrendingUp size={21} />}
        />

        <StatCard
          title="Products Sold"
          value={topProducts.reduce((sum, item) => sum + item.sold, 0)}
          subtitle="Sample product quantity"
          icon={<Package size={21} />}
        />

      </div>

      {/* Revenue Chart */}
      <div className="rounded-xl border border-gray-200 bg-white p-5">
        <div className="mb-6">
          <h2 className="font-semibold text-gray-900">
            Sales Revenue Trend
          </h2>
          <p className="mt-1 text-sm text-gray-500">
            Daily revenue in Indian Rupees.
          </p>
        </div>

        <div className="h-72">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={reportData.selectedSales}>
              <defs>
                <linearGradient
                  id="revenueGradient"
                  x1="0"
                  y1="0"
                  x2="0"
                  y2="1"
                >
                  <stop offset="5%" stopColor="#2563eb" stopOpacity={0.25} />
                  <stop offset="95%" stopColor="#2563eb" stopOpacity={0} />
                </linearGradient>
              </defs>

              <CartesianGrid strokeDasharray="3 3" vertical={false} />

              <XAxis dataKey="day" />
              <YAxis
                tickFormatter={(value) => `₹${value / 1000}k`}
              />

              <Tooltip
                formatter={(value) => [
                  formatCurrency(value),
                  "Revenue"
                ]}
              />

              <Area
                type="monotone"
                dataKey="revenue"
                stroke="#2563eb"
                strokeWidth={3}
                fill="url(#revenueGradient)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Product and Payment Reports */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">

        {/* Top Products */}
        <div className="rounded-xl border border-gray-200 bg-white p-5">
          <div className="mb-5">
            <h2 className="font-semibold text-gray-900">
              Top Selling Products
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              Products ranked by units sold.
            </p>
          </div>

          <div className="space-y-5">
            {topProducts.map((product, index) => (
              <div key={product.name}>
                <div className="mb-2 flex justify-between gap-3">
                  <div>
                    <p className="text-sm font-semibold text-gray-900">
                      {index + 1}. {product.name}
                    </p>
                    <p className="text-xs text-gray-500">
                      {product.sold} units sold
                    </p>
                  </div>

                  <p className="text-sm font-semibold text-gray-900">
                    {formatCurrency(product.revenue)}
                  </p>
                </div>

                <div className="h-2 overflow-hidden rounded-full bg-gray-100">
                  <div
                    className="h-full rounded-full bg-blue-600"
                    style={{
                      width: `${(product.sold / topProducts[0].sold) * 100}%`
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Payment Methods */}
        <div className="rounded-xl border border-gray-200 bg-white p-5">
          <div className="mb-5">
            <h2 className="font-semibold text-gray-900">
              Payment Method Breakdown
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              Sample revenue by payment method.
            </p>
          </div>

          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={paymentData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />

                <XAxis dataKey="method" />

                <YAxis
                  tickFormatter={(value) => `₹${value / 1000}k`}
                />

                <Tooltip
                  formatter={(value) => [
                    formatCurrency(value),
                    "Amount"
                  ]}
                />

                <Bar
                  dataKey="amount"
                  fill="#2563eb"
                  radius={[6, 6, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>

      {/* Report Information */}
      <div className="flex items-start gap-3 rounded-xl border border-blue-100 bg-blue-50 p-4">
        <CalendarDays size={20} className="mt-0.5 text-blue-600" />

        <div>
          <h3 className="text-sm font-semibold text-blue-900">
            Report data information
          </h3>
          <p className="mt-1 text-sm text-blue-800">
            These charts currently use sample data. Real reports will
            retrieve sales, returns, taxes and payments from your
            tenant-specific Spring Boot APIs.
          </p>
        </div>
      </div>

    </div>
  );
}

function StatCard({ title, value, subtitle, icon }) {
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

      <p className="mt-1 text-xs text-gray-500">
        {subtitle}
      </p>
    </div>
  );
}

export default ReportsPage;
