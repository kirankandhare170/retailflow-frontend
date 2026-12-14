
import { ChevronDown } from "lucide-react";

function Select({
  label,
  name,
  value = "",
  onChange,
  options = [],
  placeholder = "Select an option",
  error,
  required = false,
  disabled = false,
  className = ""
}) {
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
        <select
          id={name}
          name={name}
          value={value ?? ""}
          onChange={(event) => onChange?.(event.target.value)}
          required={required}
          disabled={disabled}
          aria-invalid={Boolean(error)}
          aria-describedby={error && name ? `${name}-error` : undefined}
          className={`
            w-full appearance-none rounded-lg border
            bg-white px-3 py-2.5 pr-10 text-sm
            text-gray-900 outline-none transition
            focus:border-blue-500 focus:ring-2 focus:ring-blue-100
            disabled:cursor-not-allowed disabled:bg-gray-100
            ${error ? "border-red-500" : "border-gray-300"}
          `}
        >
          <option value="">{placeholder}</option>

          {options.map((option, index) => (
            <option
              key={option.value ?? index}
              value={option.value}
              disabled={option.disabled}
            >
              {option.label}
            </option>
          ))}
        </select>

        <ChevronDown
          size={18}
          className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
        />
      </div>

      {error && (
        <p
          id={name ? `${name}-error` : undefined}
          className="text-xs text-red-600"
        >
          {error}
        </p>
      )}
    </div>
  );
}

export default Select;
