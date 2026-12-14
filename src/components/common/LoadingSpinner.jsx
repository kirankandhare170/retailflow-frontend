
import { LoaderCircle } from "lucide-react";

function LoadingSpinner({
  size = "md",
  text = "Loading...",
  fullScreen = false
}) {
  const sizes = {
    sm: 18,
    md: 28,
    lg: 40,
    xl: 56
  };

  const spinner = (
    <div className="flex flex-col items-center justify-center gap-3">
      <LoaderCircle
        size={sizes[size] || sizes.md}
        className="animate-spin text-blue-600"
        aria-hidden="true"
      />

      {text && (
        <p className="text-sm font-medium text-gray-500">
          {text}
        </p>
      )}
    </div>
  );

  if (fullScreen) {
    return (
      <div
        className="fixed inset-0 z-50 flex items-center justify-center bg-white"
        role="status"
        aria-live="polite"
      >
        {spinner}
      </div>
    );
  }

  return (
    <div
      className="flex min-h-32 items-center justify-center"
      role="status"
      aria-live="polite"
    >
      {spinner}
    </div>
  );
}

export default LoadingSpinner;
