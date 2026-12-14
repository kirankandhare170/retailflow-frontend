
import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  ShoppingCart,
  Package,
  Warehouse,
  Receipt,
  Users,
  Truck,
  ShoppingBag,
  UserCog,
  Store,
  BarChart3,
  CreditCard,
  Settings,
  X
} from "lucide-react";

const menuGroups = [
  {
    title: "OVERVIEW",
    items: [
      {
        label: "Dashboard",
        path: "/app",
        icon: LayoutDashboard,
        end: true
      }
    ]
  },
  {
    title: "SALES",
    items: [
      { label: "POS Terminal", path: "/app/pos", icon: ShoppingCart },
      { label: "Sales History", path: "/app/sales", icon: Receipt },
      { label: "Customers", path: "/app/customers", icon: Users }
    ]
  },
  {
    title: "INVENTORY",
    items: [
      { label: "Products", path: "/app/products", icon: Package },
      { label: "Inventory", path: "/app/inventory", icon: Warehouse },
      { label: "Suppliers", path: "/app/suppliers", icon: Truck },
      { label: "Purchases", path: "/app/purchases", icon: ShoppingBag }
    ]
  },
  {
    title: "MANAGEMENT",
    items: [
      { label: "Employees", path: "/app/employees", icon: UserCog },
      { label: "Stores", path: "/app/stores", icon: Store },
      { label: "Reports", path: "/app/reports", icon: BarChart3 },
      { label: "Subscription", path: "/app/subscription", icon: CreditCard },
      { label: "Settings", path: "/app/settings", icon: Settings }
    ]
  }
];

function Sidebar({ isOpen = true, onClose }) {
  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/40 lg:hidden"
          onClick={onClose}
        />
      )}

      <aside
        className={`
          fixed inset-y-0 left-0 z-50 flex w-64
          flex-col border-r border-gray-200 bg-white
          transition-transform duration-300
          lg:translate-x-0
          ${isOpen ? "translate-x-0" : "-translate-x-full"}
        `}
      >
        {/* Logo */}
        <div className="flex h-16 items-center justify-between border-b border-gray-200 px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-600 text-white">
              <ShoppingCart size={20} />
            </div>

            <div>
              <h1 className="text-lg font-bold text-gray-900">
                RetailFlow
              </h1>
              <p className="text-xs text-gray-500">
                POS Management
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-2 text-gray-500 hover:bg-gray-100 lg:hidden"
            aria-label="Close sidebar"
          >
            <X size={20} />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 space-y-6 overflow-y-auto px-4 py-6">
          {menuGroups.map((group) => (
            <div key={group.title}>
              <p className="mb-3 px-3 text-xs font-semibold tracking-wider text-gray-400">
                {group.title}
              </p>

              <div className="space-y-1">
                {group.items.map((item) => {
                  const Icon = item.icon;

                  return (
                    <NavLink
                      key={item.path}
                      to={item.path}
                      end={item.end}
                      onClick={onClose}
                      className={({ isActive }) =>
                        `
                          flex items-center gap-3 rounded-lg
                          px-3 py-2.5 text-sm font-medium
                          transition-colors
                          ${
                            isActive
                              ? "bg-blue-50 text-blue-700"
                              : "text-gray-600 hover:bg-gray-100 hover:text-gray-900"
                          }
                        `
                      }
                    >
                      <Icon size={19} />
                      <span>{item.label}</span>
                    </NavLink>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>

        {/* Footer */}
        <div className="border-t border-gray-200 p-4">
          <p className="text-center text-xs text-gray-400">
            RetailFlow POS v1.0.0
          </p>
        </div>
      </aside>
    </>
  );
}

export default Sidebar;
