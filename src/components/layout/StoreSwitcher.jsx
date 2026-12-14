
import { useState } from "react";
import { Store, ChevronDown, Check } from "lucide-react";
import { useStore } from "../../context/StoreContext";

function StoreSwitcher({ stores = [] }) {
  const [isOpen, setIsOpen] = useState(false);

  const {
    store,
    selectStore,
    storeName
  } = useStore();

  const handleStoreSelect = (selectedStore) => {
    selectStore(selectedStore);
    setIsOpen(false);
  };

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="flex w-full items-center justify-between gap-3 rounded-xl border border-gray-200 bg-white p-3 text-left hover:bg-gray-50"
      >
        <div className="flex min-w-0 items-center gap-3">
          <div className="rounded-lg bg-blue-50 p-2 text-blue-600">
            <Store size={20} />
          </div>

          <div className="min-w-0">
            <p className="truncate text-xs text-gray-500">
              Active Store
            </p>
            <p className="truncate text-sm font-semibold text-gray-900">
              {storeName}
            </p>
          </div>
        </div>

        <ChevronDown
          size={18}
          className="shrink-0 text-gray-500"
        />
      </button>

      {isOpen && (
        <div className="absolute left-0 top-full z-50 mt-2 w-full overflow-hidden rounded-xl border border-gray-200 bg-white shadow-lg">
          <div className="border-b border-gray-100 px-4 py-3">
            <p className="text-xs font-semibold uppercase tracking-wide text-gray-500">
              Select Store
            </p>
          </div>

          <div className="max-h-60 overflow-y-auto p-2">
            {stores.length === 0 ? (
              <p className="px-3 py-4 text-center text-sm text-gray-500">
                No stores available
              </p>
            ) : (
              stores.map((item) => {
                const isSelected = store?.id === item.id;

                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleStoreSelect(item)}
                    className={`
                      flex w-full items-center justify-between
                      rounded-lg px-3 py-3 text-left
                      ${
                        isSelected
                          ? "bg-blue-50 text-blue-700"
                          : "text-gray-700 hover:bg-gray-50"
                      }
                    `}
                  >
                    <div>
                      <p className="text-sm font-medium">
                        {item.name}
                      </p>

                      {item.address && (
                        <p className="mt-1 text-xs text-gray-500">
                          {item.address}
                        </p>
                      )}
                    </div>

                    {isSelected && <Check size={18} />}
                  </button>
                );
              })
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default StoreSwitcher;
