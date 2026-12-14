
import { useAuth } from "./useAuth";

// const ROLE_PERMISSIONS = {
//   OWNER: [
//     "dashboard:view",
//     "pos:access",
//     "products:view",
//     "products:create",
//     "products:update",
//     "products:delete",
//     "inventory:view",
//     "inventory:update",
//     "sales:view",
//     "sales:create",
//     "sales:refund",
//     "customers:view",
//     "customers:manage",
//     "employees:manage",
//     "stores:manage",
//     "reports:view",
//     "settings:manage",
//     "subscription:manage"
//   ],

//   ADMIN: [
//     "dashboard:view",
//     "pos:access",
//     "products:view",
//     "products:create",
//     "products:update",
//     "products:delete",
//     "inventory:view",
//     "inventory:update",
//     "sales:view",
//     "sales:create",
//     "sales:refund",
//     "customers:view",
//     "customers:manage",
//     "employees:manage",
//     "reports:view",
//     "settings:manage"
//   ],

//   MANAGER: [
//     "dashboard:view",
//     "pos:access",
//     "products:view",
//     "products:create",
//     "products:update",
//     "inventory:view",
//     "inventory:update",
//     "sales:view",
//     "sales:create",
//     "sales:refund",
//     "customers:view",
//     "customers:manage",
//     "reports:view"
//   ],

//   CASHIER: [
//     "pos:access",
//     "sales:create",
//     "customers:view"
//   ]
// };
import { ROLE_PERMISSIONS } from "../utils/permissions";

export function usePermissions() {
  const { user } = useAuth();

  const role = user?.role?.toUpperCase() || "CASHIER";

  const permissions = ROLE_PERMISSIONS[role] || [];

  const hasPermission = (permission) => {
    return permissions.includes(permission);
  };

  const hasAnyPermission = (requiredPermissions) => {
    return requiredPermissions.some((permission) =>
      permissions.includes(permission)
    );
  };

  const hasAllPermissions = (requiredPermissions) => {
    return requiredPermissions.every((permission) =>
      permissions.includes(permission)
    );
  };

  return {
    role,
    permissions,
    hasPermission,
    hasAnyPermission,
    hasAllPermissions
  };
}

export default usePermissions;
