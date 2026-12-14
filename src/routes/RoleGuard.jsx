
import { Navigate, Outlet } from "react-router-dom";

import { usePermissions } from "../hooks/usePermissions";
import UnauthorizedPage from "../pages/errors/UnauthorizedPage";

function RoleGuard({
  allowedRoles = [],
  requiredPermissions = [],
  requireAll = false,
  children
}) {
  const { role, hasAnyPermission, hasAllPermissions } =
    usePermissions();

  // Check allowed roles when configured.
  const roleAllowed =
    allowedRoles.length === 0 || allowedRoles.includes(role);

  // Check required permissions when configured.
  const permissionAllowed =
    requiredPermissions.length === 0 ||
    (requireAll
      ? hasAllPermissions(requiredPermissions)
      : hasAnyPermission(requiredPermissions));

  // Show access denied if checks fail.
  if (!roleAllowed || !permissionAllowed) {
    return <UnauthorizedPage />;
  }

  // Support both nested routes and individual components.
  return children || <Outlet />;
}

export default RoleGuard;
