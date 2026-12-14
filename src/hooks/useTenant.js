
import { useTenant as useTenantContext } from "../context/TenantContext";

export function useTenant() {
  return useTenantContext();
}

export default useTenant;
