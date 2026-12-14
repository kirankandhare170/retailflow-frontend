
import apiClient from "./apiClient";

// Get all purchase records
const getPurchases = async (params = {}) => {
  const response = await apiClient.get("/purchases", { params });
  return response.data;
};

// Get purchase details
const getPurchaseById = async (purchaseId) => {
  const response = await apiClient.get(`/purchases/${purchaseId}`);
  return response.data;
};

// Create a purchase order
const createPurchase = async (purchaseData) => {
  const response = await apiClient.post("/purchases", purchaseData);
  return response.data;
};

// Update a draft purchase
const updatePurchase = async (purchaseId, purchaseData) => {
  const response = await apiClient.put(
    `/purchases/${purchaseId}`,
    purchaseData
  );

  return response.data;
};

// Receive purchased goods and update inventory
const receivePurchase = async (purchaseId, receivedItems) => {
  const response = await apiClient.post(
    `/purchases/${purchaseId}/receive`,
    { items: receivedItems }
  );

  return response.data;
};

// Cancel a purchase
const cancelPurchase = async (purchaseId, reason) => {
  const response = await apiClient.post(
    `/purchases/${purchaseId}/cancel`,
    { reason }
  );

  return response.data;
};

// Get purchases from a specific supplier
const getPurchasesBySupplier = async (supplierId, params = {}) => {
  const response = await apiClient.get(
    `/purchases/supplier/${supplierId}`,
    { params }
  );

  return response.data;
};

const purchaseService = {
  getPurchases,
  getPurchaseById,
  createPurchase,
  updatePurchase,
  receivePurchase,
  cancelPurchase,
  getPurchasesBySupplier
};

export default purchaseService;
