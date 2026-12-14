
import { Link } from "react-router-dom";
import { ShieldX, ArrowLeft, Home } from "lucide-react";

import Button from "../../components/common/Button";

function UnauthorizedPage() {
  return (
    <div className="flex min-h-[80vh] items-center justify-center bg-gray-50 px-4">
      <div className="w-full max-w-lg text-center">
        <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-red-50">
          <ShieldX size={48} className="text-red-600" />
        </div>

        <h1 className="mt-8 text-7xl font-extrabold text-red-600">
          403
        </h1>

        <h2 className="mt-4 text-2xl font-bold text-gray-900">
          Access Denied
        </h2>

        <p className="mt-3 text-sm leading-6 text-gray-500">
          You don't have permission to access this page.
          Please contact your company administrator if you
          believe this is a mistake.
        </p>

        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link to="/app">
            <Button fullWidth>
              <Home size={17} className="mr-2" />
              Go to Dashboard
            </Button>
          </Link>

          <Button
            variant="outline"
            fullWidth
            onClick={() => window.history.back()}
          >
            <ArrowLeft size={17} className="mr-2" />
            Go Back
          </Button>
        </div>

        <p className="mt-10 text-xs text-gray-400">
          RetailFlow POS · Secure Retail Management
        </p>
      </div>
    </div>
  );
}

export default UnauthorizedPage;
