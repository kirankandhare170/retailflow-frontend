
import { Link, useLocation } from "react-router-dom";
import { ChevronRight, Home } from "lucide-react";

const routeLabels = {
  app: "Dashboard",
  pos: "POS Terminal",
  products: "Products",
  inventory: "Inventory",
  sales: "Sales History",
  customers: "Customers",
  suppliers: "Suppliers",
  purchases: "Purchases",
  employees: "Employees",
  stores: "Stores",
  reports: "Reports",
  subscription: "Subscription",
  settings: "Settings",
  add: "Add",
  edit: "Edit",
  new: "New",
  invoice: "Invoice",
  adjustments: "Stock Adjustments"
};

function Breadcrumbs() {
  const location = useLocation();

  const pathParts = location.pathname
    .split("/")
    .filter(Boolean);

  const breadcrumbs = pathParts.map((part, index) => {
    const path = "/" + pathParts.slice(0, index + 1).join("/");

    return {
      label:
        routeLabels[part] ||
        part.charAt(0).toUpperCase() + part.slice(1),
      path
    };
  });

  return (
    <nav
      aria-label="Breadcrumb"
      className="flex items-center gap-2 overflow-x-auto whitespace-nowrap text-sm"
    >
      <Link
        to="/app"
        className="flex items-center gap-1 text-gray-500 hover:text-blue-600"
      >
        <Home size={16} />
        <span>Home</span>
      </Link>

      {breadcrumbs.map((item, index) => {
        const isLast = index === breadcrumbs.length - 1;

        return (
          <div
            key={item.path}
            className="flex items-center gap-2"
          >
            <ChevronRight
              size={15}
              className="text-gray-400"
            />

            {isLast ? (
              <span className="font-semibold text-gray-900">
                {item.label}
              </span>
            ) : (
              <Link
                to={item.path}
                className="text-gray-500 hover:text-blue-600"
              >
                {item.label}
              </Link>
            )}
          </div>
        );
      })}
    </nav>
  );
}

export default Breadcrumbs;
