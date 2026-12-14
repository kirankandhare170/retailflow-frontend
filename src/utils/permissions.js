
// export const ROLES = {
//   OWNER: "OWNER",
//   ADMIN: "ADMIN",
//   MANAGER: "MANAGER",
//   CASHIER: "CASHIER"
// };

// export const PERMISSIONS = {
//   DASHBOARD_VIEW: "dashboard:view",

//   POS_ACCESS: "pos:access",

//   PRODUCTS_VIEW: "products:view",
//   PRODUCTS_CREATE: "products:create",
//   PRODUCTS_UPDATE: "products:update",
//   PRODUCTS_DELETE: "products:delete",

//   INVENTORY_VIEW: "inventory:view",
//   INVENTORY_UPDATE: "inventory:update",

//   SALES_VIEW: "sales:view",
//   SALES_CREATE: "sales:create",
//   SALES_REFUND: "sales:refund",

//   CUSTOMERS_VIEW: "customers:view",
//   CUSTOMERS_MANAGE: "customers:manage",

//   EMPLOYEES_MANAGE: "employees:manage",
//   STORES_MANAGE: "stores:manage",

//   REPORTS_VIEW: "reports:view",
//   SETTINGS_MANAGE: "settings:manage",
//   SUBSCRIPTION_MANAGE: "subscription:manage"
// };

// export const ROLE_PERMISSIONS = {
//   OWNER: Object.values(PERMISSIONS),

//   ADMIN: [
//     ...Object.values(PERMISSIONS).filter(
//       (permission) => permission !== PERMISSIONS.STORES_MANAGE &&
//         permission !== PERMISSIONS.SUBSCRIPTION_MANAGE
//     )
//   ],

//   MANAGER: [
//     PERMISSIONS.DASHBOARD_VIEW,
//     PERMISSIONS.POS_ACCESS,
//     PERMISSIONS.PRODUCTS_VIEW,
//     PERMISSIONS.PRODUCTS_CREATE,
//     PERMISSIONS.PRODUCTS_UPDATE,
//     PERMISSIONS.INVENTORY_VIEW,
//     PERMISSIONS.INVENTORY_UPDATE,
//     PERMISSIONS.SALES_VIEW,
//     PERMISSIONS.SALES_CREATE,
//     PERMISSIONS.SALES_REFUND,
//     PERMISSIONS.CUSTOMERS_VIEW,
//     PERMISSIONS.CUSTOMERS_MANAGE,
//     PERMISSIONS.REPORTS_VIEW
//   ],

//   CASHIER: [
//     PERMISSIONS.POS_ACCESS,
//     PERMISSIONS.SALES_CREATE,
//     PERMISSIONS.CUSTOMERS_VIEW
//   ]
// };

// export function checkPermission(role, permission) {
//   const permissions = ROLE_PERMISSIONS[role] || [];
//   return permissions.includes(permission);
// }


export const ROLES = {
  OWNER: "OWNER",
  ADMIN: "ADMIN",
  MANAGER: "MANAGER",
  CASHIER: "CASHIER"
};

export const PERMISSIONS = {
  DASHBOARD_VIEW: "dashboard:view",
  POS_ACCESS: "pos:access",

  PRODUCTS_VIEW: "products:view",
  PRODUCTS_CREATE: "products:create",
  PRODUCTS_UPDATE: "products:update",
  PRODUCTS_DELETE: "products:delete",

  INVENTORY_VIEW: "inventory:view",
  INVENTORY_UPDATE: "inventory:update",

  SALES_VIEW: "sales:view",
  SALES_CREATE: "sales:create",
  SALES_REFUND: "sales:refund",

  CUSTOMERS_VIEW: "customers:view",
  CUSTOMERS_MANAGE: "customers:manage",

  EMPLOYEES_MANAGE: "employees:manage",
  STORES_MANAGE: "stores:manage",
  REPORTS_VIEW: "reports:view",
  SETTINGS_MANAGE: "settings:manage",
  SUBSCRIPTION_MANAGE: "subscription:manage"
};

export const ROLE_PERMISSIONS = {
  OWNER: Object.values(PERMISSIONS),

  ADMIN: Object.values(PERMISSIONS).filter(
    (permission) =>
      permission !== PERMISSIONS.STORES_MANAGE &&
      permission !== PERMISSIONS.SUBSCRIPTION_MANAGE
  ),

  MANAGER: [
    PERMISSIONS.DASHBOARD_VIEW,
    PERMISSIONS.POS_ACCESS,
    PERMISSIONS.PRODUCTS_VIEW,
    PERMISSIONS.PRODUCTS_CREATE,
    PERMISSIONS.PRODUCTS_UPDATE,
    PERMISSIONS.INVENTORY_VIEW,
    PERMISSIONS.INVENTORY_UPDATE,
    PERMISSIONS.SALES_VIEW,
    PERMISSIONS.SALES_CREATE,
    PERMISSIONS.SALES_REFUND,
    PERMISSIONS.CUSTOMERS_VIEW,
    PERMISSIONS.CUSTOMERS_MANAGE,
    PERMISSIONS.REPORTS_VIEW
  ],

  CASHIER: [
    PERMISSIONS.POS_ACCESS,
    PERMISSIONS.SALES_CREATE,
    PERMISSIONS.CUSTOMERS_VIEW
  ]
};

export function checkPermission(role, permission) {
  const permissions = ROLE_PERMISSIONS[role] || [];
  return permissions.includes(permission);
}
