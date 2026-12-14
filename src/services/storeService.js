
import apiClient from "./apiClient";

// Get all stores available to the logged-in user
const getStores = async (params = {}) => {
  const response = await apiClient.get("/stores", { params });
  return response.data;
};

// Get store details
const getStoreById = async (storeId) => {
  const response = await apiClient.get(`/stores/${storeId}`);
  return response.data;
};

// Create a new store
const createStore = async (storeData) => {
  const response = await apiClient.post("/stores", storeData);
  return response.data;
};

// Update store details
const updateStore = async (storeId, storeData) => {
  const response = await apiClient.put(
    `/stores/${storeId}`,
    storeData
  );

  return response.data;
};

// Deactivate a store
const deactivateStore = async (storeId) => {
  const response = await apiClient.delete(`/stores/${storeId}`);
  return response.data;
};

// Set the active store for the current user
const setActiveStore = async (storeId) => {
  const response = await apiClient.post(
    `/stores/${storeId}/select`
  );

  return response.data;
};

const storeService = {
  getStores,
  getStoreById,
  createStore,
  updateStore,
  deactivateStore,
  setActiveStore
};

export default storeService;
