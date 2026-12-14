
import {
  createContext,
  useContext,
  useState
} from "react";

const StoreContext = createContext(null);

export function StoreProvider({ children }) {
  const [store, setStore] = useState(() => {
    const savedStore = localStorage.getItem("activeStore");

    try {
      return savedStore ? JSON.parse(savedStore) : null;
    } catch {
      localStorage.removeItem("activeStore");
      return null;
    }
  });

  // Select active store
  const selectStore = (storeData) => {
    localStorage.setItem(
      "activeStore",
      JSON.stringify(storeData)
    );

    setStore(storeData);
  };

  // Clear selected store
  const clearStore = () => {
    localStorage.removeItem("activeStore");
    setStore(null);
  };

  const value = {
    store,
    selectStore,
    clearStore,
    storeId: store?.id || null,
    storeName: store?.name || "Select Store"
  };

  return (
    <StoreContext.Provider value={value}>
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const context = useContext(StoreContext);

  if (!context) {
    throw new Error(
      "useStore must be used inside StoreProvider"
    );
  }

  return context;
}
