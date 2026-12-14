
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Menu,
  Search,
  Bell,
  ChevronDown,
  LogOut,
  UserCircle
} from "lucide-react";

import { useAuth } from "../../hooks/useAuth";

function Header({ onMenuClick, onSearchChange }) {
  const [search, setSearch] = useState("");
  const [profileOpen, setProfileOpen] = useState(false);

  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleSearch = (event) => {
    const value = event.target.value;
    setSearch(value);
    onSearchChange?.(value);
  };

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const userName = user?.name || user?.fullName || "User";
  const userRole = user?.role || "CASHIER";
  const initial = userName.charAt(0).toUpperCase();

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-gray-200 bg-white px-4 sm:px-6">

      {/* Left section */}
      <div className="flex items-center gap-4">
        <button
          type="button"
          onClick={onMenuClick}
          className="rounded-lg p-2 text-gray-600 hover:bg-gray-100"
          aria-label="Open navigation"
        >
          <Menu size={22} />
        </button>

        <div className="hidden items-center gap-2 rounded-lg border border-gray-200 bg-gray-50 px-3 sm:flex">
          <Search size={18} className="text-gray-400" />

          <input
            type="text"
            value={search}
            onChange={handleSearch}
            placeholder="Search anything..."
            className="h-10 w-48 bg-transparent text-sm outline-none placeholder:text-gray-400 lg:w-64"
          />
        </div>
      </div>

      {/* Right section */}
      <div className="flex items-center gap-3">

        {/* Notifications icon - UI placeholder */}
        <button
          type="button"
          className="relative rounded-lg p-2 text-gray-600 hover:bg-gray-100"
          aria-label="Notifications"
          title="Notifications"
        >
          <Bell size={21} />
          <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-red-500" />
        </button>

        {/* User profile */}
        <div className="relative">
          <button
            type="button"
            onClick={() => setProfileOpen(!profileOpen)}
            className="flex items-center gap-2 rounded-lg p-2 hover:bg-gray-50"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-100 font-semibold text-blue-700">
              {initial}
            </div>

            <div className="hidden text-left sm:block">
              <p className="text-sm font-semibold text-gray-800">
                {userName}
              </p>
              <p className="text-xs text-gray-500">
                {userRole}
              </p>
            </div>

            <ChevronDown size={16} className="hidden text-gray-500 sm:block" />
          </button>

          {profileOpen && (
            <div className="absolute right-0 mt-2 w-56 rounded-xl border border-gray-200 bg-white py-2 shadow-lg">

              <div className="border-b border-gray-100 px-4 py-3">
                <p className="font-semibold text-gray-800">
                  {userName}
                </p>
                <p className="mt-1 truncate text-xs text-gray-500">
                  {user?.email || ""}
                </p>
              </div>

              <button
                type="button"
                onClick={() => {
                  setProfileOpen(false);
                  navigate("/app/settings");
                }}
                className="flex w-full items-center gap-3 px-4 py-3 text-sm text-gray-600 hover:bg-gray-50"
              >
                <UserCircle size={18} />
                My Profile
              </button>

              <button
                type="button"
                onClick={handleLogout}
                className="flex w-full items-center gap-3 px-4 py-3 text-sm text-red-600 hover:bg-red-50"
              >
                <LogOut size={18} />
                Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}

export default Header;
