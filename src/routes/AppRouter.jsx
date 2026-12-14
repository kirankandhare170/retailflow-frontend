import ResetPasswordPage from "../pages/auth/ResetPasswordPage";

import { Navigate, Route, Routes } from "react-router-dom";

// Layouts
import DashboardLayout from "../layouts/DashboardLayout";
import AuthLayout from "../layouts/AuthLayout";
import POSLayout from "../layouts/POSLayout";

// Route protection
import ProtectedRoute from "./ProtectedRoute";
import RoleGuard from "./RoleGuard";

// Public pages
import LandingPage from "../pages/public/LandingPage";
import PricingPage from "../pages/public/PricingPage";

// Authentication pages
import LoginPage from "../pages/auth/LoginPage";
import RegisterPage from "../pages/auth/RegisterPage";
import ForgotPasswordPage from "../pages/auth/ForgotPasswordPage";

// Dashboard
import DashboardPage from "../pages/dashboard/DashboardPage";

// POS
import POSPage from "../pages/pos/POSPage";

// Products
import ProductsPage from "../pages/products/ProductsPage";
import AddProductPage from "../pages/products/AddProductPage";

// Inventory
import InventoryPage from "../pages/inventory/InventoryPage";
import StockAdjustmentsPage from "../pages/inventory/StockAdjustmentsPage";

// Sales
import SalesPage from "../pages/sales/SalesPage";
import InvoicePage from "../pages/sales/InvoicePage";

// Other pages
import CustomersPage from "../pages/customers/CustomersPage";
import SuppliersPage from "../pages/suppliers/SuppliersPage";
import PurchasesPage from "../pages/purchases/PurchasesPage";
import EmployeesPage from "../pages/employees/EmployeesPage";
import StoresPage from "../pages/stores/StoresPage";
import ReportsPage from "../pages/reports/ReportsPage";
import SubscriptionPage from "../pages/subscription/SubscriptionPage";
import SettingsPage from "../pages/settings/SettingsPage";

// Error pages
import NotFoundPage from "../pages/errors/NotFoundPage";

function AppRouter() {
  return (
    <Routes>
      {/* Public pages */}
      <Route path="/" element={<LandingPage />} />
      <Route path="/pricing" element={<PricingPage />} />

      {/* Authentication pages */}
      <Route element={<AuthLayout />}>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/reset-password" element={<ResetPasswordPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route
          path="/forgot-password"
          element={<ForgotPasswordPage />}
        />
      </Route>

      {/* Protected application */}
      <Route element={<ProtectedRoute />}>
        <Route path="/app" element={<DashboardLayout />}>
          <Route index element={<DashboardPage />} />

          {/* POS */}
          <Route path="pos" element={<POSPage />} />

          {/* Products */}
          <Route path="products" element={<ProductsPage />} />
          <Route
            path="products/new"
            element={<AddProductPage />}
          />

          {/* Inventory */}
          <Route path="inventory" element={<InventoryPage />} />
          <Route
            path="inventory/adjustments"
            element={<StockAdjustmentsPage />}
          />

          {/* Sales */}
          <Route path="sales" element={<SalesPage />} />
          <Route
            path="sales/:id/invoice"
            element={<InvoicePage />}
          />

          {/* Business management */}
          <Route path="customers" element={<CustomersPage />} />
          <Route path="suppliers" element={<SuppliersPage />} />
          <Route path="purchases" element={<PurchasesPage />} />

          {/* Employees: OWNER and ADMIN */}
          <Route
            element={
              <RoleGuard allowedRoles={["OWNER", "ADMIN"]} />
            }
          >
            <Route
              path="employees"
              element={<EmployeesPage />}
            />
          </Route>

          {/* Stores: OWNER and ADMIN */}
          <Route
            element={
              <RoleGuard allowedRoles={["OWNER", "ADMIN"]} />
            }
          >
            <Route path="stores" element={<StoresPage />} />
          </Route>

          {/* Reports */}
          <Route
            element={
              <RoleGuard requiredPermissions={["reports:view"]} />
            }
          >
            <Route path="reports" element={<ReportsPage />} />
          </Route>

          {/* Subscription: OWNER only */}
          <Route
            element={<RoleGuard allowedRoles={["OWNER"]} />}
          >
            <Route
              path="subscription"
              element={<SubscriptionPage />}
            />
          </Route>

          {/* Settings */}
          <Route
            element={
              <RoleGuard
                requiredPermissions={["settings:manage"]}
              />
            }
          >
            <Route path="settings" element={<SettingsPage />} />
          </Route>
        </Route>

        {/* Dedicated POS layout can be wired here later. */}
      </Route>

      {/* Error handling */}
      <Route path="/403" element={<Navigate to="/app" replace />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}

export default AppRouter;
