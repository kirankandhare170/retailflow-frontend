
import {
  createContext,
  useContext,
  useState
} from "react";

const TenantContext = createContext(null);

export function TenantProvider({ children }) {
  const [tenant, setTenant] = useState(() => {
    const savedTenant = localStorage.getItem("tenant");

    try {
      return savedTenant ? JSON.parse(savedTenant) : null;
    } catch {
      localStorage.removeItem("tenant");
      return null;
    }
  });

  // Set active company after login or company selection
  const selectTenant = (tenantData) => {
    localStorage.setItem(
      "tenant",
      JSON.stringify(tenantData)
    );

    setTenant(tenantData);
  };

  // Clear selected company
  const clearTenant = () => {
    localStorage.removeItem("tenant");
    setTenant(null);
  };

  const value = {
    tenant,
    selectTenant,
    clearTenant,
    tenantId: tenant?.id || null,
    tenantName: tenant?.name || "Select Company"
  };

  return (
    <TenantContext.Provider value={value}>
      {children}
    </TenantContext.Provider>
  );
}

export function useTenant() {
  const context = useContext(TenantContext);

  if (!context) {
    throw new Error(
      "useTenant must be used inside TenantProvider"
    );
  }

  return context;
}
