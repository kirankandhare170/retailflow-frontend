
import { Link, Outlet } from "react-router-dom";
import {
  ArrowLeft,
  ShoppingCart,
  Maximize,
  Monitor
} from "lucide-react";

function POSLayout() {
  const handleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.();
    } else {
      document.exitFullscreen?.();
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-gray-100">

      {/* POS Header */}
      <header className="flex h-16 items-center justify-between border-b border-gray-200 bg-white px-4 sm:px-6">

        <div className="flex items-center gap-4">
          <Link
            to="/app"
            className="rounded-lg p-2 text-gray-600 hover:bg-gray-100"
            title="Back to Dashboard"
          >
            <ArrowLeft size={21} />
          </Link>

          <div className="flex items-center gap-2">
            <div className="rounded-lg bg-blue-600 p-2 text-white">
              <ShoppingCart size={20} />
            </div>

            <div>
              <h1 className="font-bold text-gray-900">
                RetailFlow POS
              </h1>
              <p className="text-xs text-gray-500">
                Billing Terminal
              </p>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="hidden items-center gap-2 rounded-lg bg-green-50 px-3 py-2 text-sm font-medium text-green-700 sm:flex">
            <Monitor size={16} />
            POS Active
          </div>

          <button
            type="button"
            onClick={handleFullscreen}
            className="rounded-lg border border-gray-200 p-2 text-gray-600 hover:bg-gray-50"
            title="Toggle Fullscreen"
          >
            <Maximize size={19} />
          </button>
        </div>
      </header>

      {/* POS Content */}
      <main className="flex-1 p-3 sm:p-5">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="border-t border-gray-200 bg-white px-5 py-3 text-center text-xs text-gray-400">
        RetailFlow POS · Billing System
      </footer>
    </div>
  );
}

export default POSLayout;
