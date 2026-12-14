
import apiClient from "./apiClient";

const dashboardService = {
  // Get dashboard overview statistics.
  getOverview: async (params = {}) => {
    const response = await apiClient.get(
      "/dashboard/overview",
      { params }
    );

    return response.data;
  },

  // Get sales chart data.
  getSalesChart: async (params = {}) => {
    const response = await apiClient.get(
      "/dashboard/sales-chart",
      { params }
    );

    return response.data;
  },

  // Get recent sales.
  getRecentSales: async (params = {}) => {
    const response = await apiClient.get(
      "/dashboard/recent-sales",
      { params }
    );

    return response.data;
  },

  // Get low-stock summary.
  getLowStockSummary: async (params = {}) => {
    const response = await apiClient.get(
      "/dashboard/low-stock",
      { params }
    );

    return response.data;
  },

  // Get top-selling products.
  getTopProducts: async (params = {}) => {
    const response = await apiClient.get(
      "/dashboard/top-products",
      { params }
    );

    return response.data;
  },

  // Get payment method breakdown.
  getPaymentSummary: async (params = {}) => {
    const response = await apiClient.get(
      "/dashboard/payment-summary",
      { params }
    );

    return response.data;
  }
};

export default dashboardService;
