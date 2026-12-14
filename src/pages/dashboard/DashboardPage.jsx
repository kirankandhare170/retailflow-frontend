import { useEffect, useState } from "react";
import salesService from "../../services/salesService";
import productService from "../../services/productService";

import {
  IndianRupee,
  ShoppingBag,
  Package,
  AlertTriangle
} from "lucide-react";

import StatCard from "../../components/dashboard/StatCard";
import SalesChart from "../../components/dashboard/SalesChart";
import RecentSales from "../../components/dashboard/RecentSales";
import LowStockWidget from "../../components/dashboard/LowStockWidget";

function DashboardPage() {
  const [sales, setSales] = useState([]);
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const load = () =>
      Promise.all([salesService.getSales(), productService.getProducts()])
        .then(([s, p]) => {
          setSales(s);
          setProducts(p.filter((x) => x.active));
        })
        .catch(console.error);
    load();
    const timer = setInterval(load, 10000);
    return () => clearInterval(timer);
  }, []);

  const paid = sales.filter((s) => s.status === "PAID");
  const sum = (list) => list.reduce((t, s) => t + s.total, 0);
  const lowStock = products.filter((p) => p.stock <= p.minimumStock);
  const chart = [6, 5, 4, 3, 2, 1, 0].map((ago) => {
    const d = new Date();
    d.setDate(d.getDate() - ago);
    return {
      day: d.toLocaleDateString("en-IN", { weekday: "short" }),
      sales: sum(paid.filter((s) => new Date(s.createdAt).toDateString() === d.toDateString()))
    };
  });
  const recent = sales.slice(0, 5).map((s) => ({
    id: s.id,
    invoiceNumber: `INV-${s.id}`,
    customer: s.customerName || "Walk-in",
    date: s.createdAt,
    amount: s.total,
    status: s.status
  }));

  // Temporary dashboard data.
  // Later, this will come from the Spring Boot dashboard API.
  const stats = [
    {
      title: "Total Sales",
      value: sum(paid),
      change: "",
      changeLabel: "",
      icon: IndianRupee,
      type: "currency",
      trend: "up",
      iconColor: "blue"
    },
    {
      title: "Total Orders",
      value: paid.length,
      change: "",
      changeLabel: "",
      icon: ShoppingBag,
      type: "number",
      trend: "up",
      iconColor: "green"
    },
    {
      title: "Total Products",
      value: products.length,
      change: "",
      changeLabel: "",
      icon: Package,
      type: "number",
      trend: "up",
      iconColor: "purple"
    },
    {
      title: "Low Stock Items",
      value: lowStock.length,
      change: "",
      changeLabel: "",
      icon: AlertTriangle,
      type: "number",
      trend: "down",
      iconColor: "orange"
    }
  ];

  return (
    <div className="space-y-6">

      {/* Page heading */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">
          Dashboard
        </h1>

        <p className="mt-1 text-sm text-gray-500">
          Here's an overview of your store's performance.
        </p>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => (
          <StatCard
            key={stat.title}
            {...stat}
          />
        ))}
      </div>

      {/* Sales chart */}
      <div className="rounded-xl border border-gray-200 bg-white p-5">
        <div className="mb-5">
          <h2 className="text-lg font-semibold text-gray-900">
            Sales Overview
          </h2>

          <p className="mt-1 text-sm text-gray-500">
            Your sales performance over the last seven days.
          </p>
        </div>

        <SalesChart data={chart} />
      </div>

      {/* Recent sales and low stock */}
      <div className="grid grid-cols-1 gap-5 xl:grid-cols-3">

        <div className="rounded-xl border border-gray-200 bg-white p-5 xl:col-span-2">
          <div className="mb-5">
            <h2 className="text-lg font-semibold text-gray-900">
              Recent Sales
            </h2>

            <p className="mt-1 text-sm text-gray-500">
              Latest transactions from your store.
            </p>
          </div>

          <RecentSales sales={recent} />
        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-5">
          <LowStockWidget products={lowStock} />
        </div>

      </div>
    </div>
  );
}

export default DashboardPage;
