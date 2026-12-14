
import { useState } from "react";
import { Search, ScanBarcode, X } from "lucide-react";

function ProductSearch({
  onSearch,
  onBarcodeScan,
  placeholder = "Search product name, SKU or barcode..."
}) {
  const [search, setSearch] = useState("");

  const handleChange = (value) => {
    setSearch(value);
    onSearch?.(value);
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const value = search.trim();

    if (!value) return;

    // Barcode scanners commonly send the scanned code
    // followed by Enter.
    onBarcodeScan?.(value);
  };

  const clearSearch = () => {
    setSearch("");
    onSearch?.("");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex w-full items-center gap-3"
    >
      <div className="relative flex-1">
        <Search
          size={20}
          className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
        />

        <input
          type="text"
          value={search}
          onChange={(event) => handleChange(event.target.value)}
          placeholder={placeholder}
          autoComplete="off"
          className="
            h-12 w-full rounded-xl border border-gray-200
            bg-white pl-12 pr-12 text-sm text-gray-800
            outline-none transition
            placeholder:text-gray-400
            focus:border-blue-500 focus:ring-2
            focus:ring-blue-100
          "
        />

        {search && (
          <button
            type="button"
            onClick={clearSearch}
            aria-label="Clear search"
            className="
              absolute right-4 top-1/2 -translate-y-1/2
              text-gray-400 hover:text-gray-700
            "
          >
            <X size={18} />
          </button>
        )}
      </div>

      <button
        type="submit"
        title="Search or scan barcode"
        className="
          flex h-12 w-12 shrink-0 items-center justify-center
          rounded-xl bg-blue-600 text-white
          transition hover:bg-blue-700
        "
      >
        <ScanBarcode size={22} />
      </button>
    </form>
  );
}

export default ProductSearch;
