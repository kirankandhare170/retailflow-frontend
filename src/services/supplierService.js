
import apiClient from "./apiClient";

// Get all suppliers with optional search and pagination
const getSuppliers = async (params = {}) => {
  const response = await apiClient.get("/suppliers", { params });
  return response.data;
};

// Get a single supplier by ID
const getSupplierById = async (supplierId) => {
  const response = await apiClient.get(`/suppliers/${supplierId}`);
  return response.data;
};

// Search suppliers
const searchSuppliers = async (searchTerm) => {
  const response = await apiClient.get("/suppliers/search", {
    params: { query: searchTerm }
  });

  return response.data;
};

// Create a new supplier
const createSupplier = async (supplierData) => {
  const response = await apiClient.post("/suppliers", supplierData);
  return response.data;
};

// Update supplier details
const updateSupplier = async (supplierId, supplierData) => {
  const response = await apiClient.put(
    `/suppliers/${supplierId}`,
    supplierData
  );

  return response.data;
};

// Deactivate a supplier
const deactivateSupplier = async (supplierId) => {
  const response = await apiClient.delete(`/suppliers/${supplierId}`);
  return response.data;
};

// Get supplier purchase history
const getSupplierPurchaseHistory = async (supplierId, params = {}) => {
  const response = await apiClient.get(
    `/suppliers/${supplierId}/purchases`,
    { params }
  );

  return response.data;
};

const supplierService = {
  getSuppliers,
  getSupplierById,
  searchSuppliers,
  createSupplier,
  updateSupplier,
  deactivateSupplier,
  getSupplierPurchaseHistory
};

export default supplierService;
