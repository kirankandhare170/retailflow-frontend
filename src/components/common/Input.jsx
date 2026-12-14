
import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";

function Input({
  label,
  name,
  type = "text",
  inputType: _inputType, // Prevent inputType from reaching DOM
  placeholder = "",
  value = "",
  onChange,
  error,
  required = false,
  disabled = false,
  icon = null,
  className = "",
  ...props
}) {
  const [showPassword, setShowPassword] = useState(false);

  const isPassword = type === "password";

  const actualInputType =
    isPassword && showPassword ? "text" : type;

  const handleInputChange = (event) => {
    onChange?.(event.target.value);
  };

  return (
    <div className={`w-full space-y-1.5 ${className}`}>
      {label && (
        <label
          htmlFor={name}
          className="block text-sm font-medium text-gray-700"
        >
          {label}
          {required && (
            <span className="ml-1 text-red-500">*</span>
          )}
        </label>
      )}

      <div className="relative">
        {icon && (
          <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
            {icon}
          </div>
        )}

        <input
          {...props}
          id={name}
          name={name}
          type={actualInputType}
          placeholder={placeholder}
          value={value ?? ""}
          onChange={handleInputChange}
          required={required}
          disabled={disabled}
          aria-invalid={Boolean(error)}
          className={`
            w-full rounded-lg border bg-white px-3 py-2.5
            text-sm text-gray-900 outline-none transition
            placeholder:text-gray-400
            focus:border-blue-500 focus:ring-2 focus:ring-blue-100
            disabled:cursor-not-allowed disabled:bg-gray-100
            ${icon ? "pl-10" : ""}
            ${isPassword ? "pr-10" : ""}
            ${error ? "border-red-500" : "border-gray-300"}
          `}
        />

        {isPassword && (
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-700"
            aria-label={showPassword ? "Hide password" : "Show password"}
          >
            {showPassword ? (
              <EyeOff size={18} />
            ) : (
              <Eye size={18} />
            )}
          </button>
        )}
      </div>

      {error && (
        <p className="text-xs text-red-600">{error}</p>
      )}
    </div>
  );
}

export default Input;
