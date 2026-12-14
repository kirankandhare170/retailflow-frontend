
import { ShoppingCart, ShieldCheck, Zap } from "lucide-react";
import { Outlet, Link } from "react-router-dom";

function AuthLayout() {
  return (
    <div className="flex min-h-screen bg-white">

      {/* Left branding section */}
      <div className="relative hidden w-1/2 flex-col justify-between overflow-hidden bg-blue-700 p-12 text-white lg:flex">

        {/* Background decoration */}
        <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-blue-500/30" />
        <div className="absolute -bottom-32 -left-32 h-96 w-96 rounded-full bg-blue-800/40" />

        {/* Brand */}
        <Link to="/" className="relative z-10 flex items-center gap-3">
          <div className="rounded-xl bg-white p-3 text-blue-700">
            <ShoppingCart size={26} />
          </div>

          <div>
            <h1 className="text-2xl font-bold">
              RetailFlow
            </h1>
            <p className="text-sm text-blue-100">
              Smart Retail Management
            </p>
          </div>
        </Link>

        {/* Main content */}
        <div className="relative z-10 max-w-lg">
          <h2 className="text-4xl font-bold leading-tight">
            Manage your entire retail business in one place.
          </h2>

          <p className="mt-5 text-lg leading-8 text-blue-100">
            Simplify billing, inventory, sales and business
            operations with one powerful platform.
          </p>

          <div className="mt-10 space-y-5">
            <div className="flex items-center gap-3">
              <ShieldCheck size={22} />
              <span>Secure business management</span>
            </div>

            <div className="flex items-center gap-3">
              <Zap size={22} />
              <span>Fast and efficient billing</span>
            </div>

            <div className="flex items-center gap-3">
              <ShoppingCart size={22} />
              <span>Manage multiple retail stores</span>
            </div>
          </div>
        </div>

        {/* Footer */}
        <p className="relative z-10 text-sm text-blue-200">
          © {new Date().getFullYear()} RetailFlow. All rights reserved.
        </p>
      </div>

      {/* Right form section */}
      <div className="flex flex-1 flex-col items-center justify-center px-5 py-10 sm:px-10">

        {/* Mobile brand */}
        <Link
          to="/"
          className="mb-8 flex items-center gap-2 lg:hidden"
        >
          <div className="rounded-lg bg-blue-600 p-2 text-white">
            <ShoppingCart size={22} />
          </div>

          <span className="text-xl font-bold text-gray-900">
            RetailFlow
          </span>
        </Link>

        <div className="w-full max-w-md">
          <Outlet />
        </div>

        <p className="mt-10 text-center text-xs text-gray-400">
          Secure access to your retail management account.
        </p>
      </div>
    </div>
  );
}

export default AuthLayout;
