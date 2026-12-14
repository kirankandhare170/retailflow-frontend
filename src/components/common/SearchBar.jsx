
import { Search, X } from "lucide-react";

function SearchBar({
  value,
  onChange,
  placeholder = "Search...",
  className = "",
  disabled = false
}) {
  return (
    <div
      className={`
        relative flex w-full items-center
        ${className}
      `}
    >
      <Search
        size={19}
        className="absolute left-3 text-gray-400"
      />

      <input
        type="text"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        disabled={disabled}
        className="
          w-full rounded-lg border border-gray-300
          bg-white py-2.5 pl-10 pr-10 text-sm
          text-gray-900 outline-none transition
          placeholder:text-gray-400
          focus:border-blue-500 focus:ring-2
          focus:ring-blue-100
          disabled:cursor-not-allowed disabled:bg-gray-100
        "
      />

      {value && (
        <button
          type="button"
          onClick={() => onChange("")}
          className="
            absolute right-3 rounded p-1
            text-gray-400 hover:bg-gray-100
            hover:text-gray-700
          "
          aria-label="Clear search"
        >
          <X size={17} />
        </button>
      )}
    </div>
  );
}

export default SearchBar;
