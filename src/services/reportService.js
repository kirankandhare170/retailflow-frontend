
import apiClient from "./apiClient";

// Get sales report
const getSalesReport = async (params = {}) => {
  const response = await apiClient.get("/reports/sales", { params });
  return response.data;
};

// Get profit and loss report
const getProfitLossReport = async (params = {}) => {
  const response = await apiClient.get("/reports/profit-loss", {
    params
  });

  return response.data;
};

// Get inventory valuation report
const getInventoryReport = async (params = {}) => {
  const response = await apiClient.get("/reports/inventory", {
    params
  });

  return response.data;
};

// Get top-selling products
const getTopProductsReport = async (params = {}) => {
  const response = await apiClient.get("/reports/top-products", {
    params
  });

  return response.data;
};

// Get payment method summary
const getPaymentReport = async (params = {}) => {
  const response = await apiClient.get("/reports/payments", {
    params
  });

  return response.data;
};

// Get tax report
const getTaxReport = async (params = {}) => {
  const response = await apiClient.get("/reports/tax", { params });
  return response.data;
};

// Export a report as a downloadable file
const exportReport = async (reportType, params = {}) => {
  const response = await apiClient.get(
    `/reports/${reportType}/export`,
    {
      params,
      responseType: "blob"
    }
  );

  return response.data;
};

const reportService = {
  getSalesReport,
  getProfitLossReport,
  getInventoryReport,
  getTopProductsReport,
  getPaymentReport,
  getTaxReport,
  exportReport
};

export default reportService;
