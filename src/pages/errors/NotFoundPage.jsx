
import { Link } from "react-router-dom";
import { ArrowLeft, Home, SearchX } from "lucide-react";

import Button from "../../components/common/Button";

function NotFoundPage() {
  return (
    <div className="flex min-h-[80vh] items-center justify-center bg-gray-50 px-4">
      <div className="w-full max-w-lg text-center">
        <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-blue-50">
          <SearchX size={48} className="text-blue-600" />
        </div>

        <h1 className="mt-8 text-7xl font-extrabold text-blue-600">
          404
        </h1>

        <h2 className="mt-4 text-2xl font-bold text-gray-900">
          Page Not Found
        </h2>

        <p className="mt-3 text-sm leading-6 text-gray-500">
          Sorry, the page you are looking for doesn't exist,
          has been moved, or the URL is incorrect.
        </p>

        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link to="/">
            <Button fullWidth>
              <Home size={17} className="mr-2" />
              Go to Homepage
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
          RetailFlow POS · Retail Management System
        </p>
      </div>
    </div>
  );
}

export default NotFoundPage;
