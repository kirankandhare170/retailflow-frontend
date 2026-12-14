
import apiClient from "./apiClient";

const inventoryService = {
  // Get inventory with filters and pagination.
  getInventory: async (params = {}) => {
    const response = await apiClient.get("/inventory", {
      params
    });

    return response.data;
  },

  // Get stock for a particular product.
  getProductStock: async (productId, storeId) => {
    const response = await apiClient.get(
      `/inventory/products/${productId}`,
      {
        params: { storeId }
      }
    );

    return response.data;
  },

  // Get low-stock products.
  getLowStockProducts: async (params = {}) => {
    const response = await apiClient.get(
      "/inventory/low-stock",
      { params }
    );

    return response.data;
  },

  // Get out-of-stock products.
  getOutOfStockProducts: async (params = {}) => {
    const response = await apiClient.get(
      "/inventory/out-of-stock",
      { params }
    );

    return response.data;
  },

  // Record stock adjustment.
  createAdjustment: async (adjustmentData) => {
    const response = await apiClient.post(
      "/inventory/adjustments",
      adjustmentData
    );

    return response.data;
  },

  // Get stock adjustment history.
  getAdjustmentHistory: async (params = {}) => {
    const response = await apiClient.get(
      "/inventory/adjustments",
      { params }
    );

    return response.data;
  },

  // Transfer stock between stores.
  transferStock: async (transferData) => {
    const response = await apiClient.post(
      "/inventory/transfers",
      transferData
    );

    return response.data;
  },

  // Get stock movement history for a product.
  getStockMovements: async (productId, params = {}) => {
    const response = await apiClient.get(
      `/inventory/products/${productId}/movements`,
      { params }
    );

    return response.data;
  }
};

export default inventoryService;
