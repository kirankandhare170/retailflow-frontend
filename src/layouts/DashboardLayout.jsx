import { useEffect, useState } from "react";
import storeService from "../services/storeService";

import { Outlet } from "react-router-dom";

import Sidebar from "../components/layout/Sidebar";
import Header from "../components/layout/Header";
import Breadcrumbs from "../components/layout/Breadcrumbs";
import StoreSwitcher from "../components/layout/StoreSwitcher";

function DashboardLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const [stores, setStores] = useState([]);

  useEffect(() => {
    storeService
      .getStores()
      .then((data) => setStores(data.filter((s) => s.active).reverse()))
      .catch(console.error);
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">

      {/* Sidebar */}
      <Sidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      {/* Main application area */}
      <div className="min-h-screen lg:pl-64">

        {/* Header */}
        <Header
          onMenuClick={() => setSidebarOpen(!sidebarOpen)}
        />

        {/* Page content */}
        <main className="p-4 sm:p-6 lg:p-8">

          {/* Store selection */}
          <div className="mb-5 max-w-xs">
            <StoreSwitcher stores={stores} />
          </div>

          {/* Breadcrumb navigation */}
          <div className="mb-6">
            <Breadcrumbs />
          </div>

          {/* Current route page renders here */}
          <Outlet />

        </main>
      </div>
    </div>
  );
}

export default DashboardLayout;
