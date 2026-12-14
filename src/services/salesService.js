
import apiClient from "./apiClient";

const salesService = {
  // Get sales with filters and pagination.
  getSales: async (params = {}) => {
    const response = await apiClient.get("/sales", {
      params
    });

    return response.data;
  },

  // Get one sale by ID.
  getSaleById: async (id) => {
    const response = await apiClient.get(`/sales/${id}`);

    return response.data;
  },

  // Create a sale and generate invoice.
  createSale: async (saleData) => {
    const response = await apiClient.post(
      "/sales",
      saleData
    );

    return response.data;
  },

  // Get invoice details.
  getInvoice: async (saleId) => {
    const response = await apiClient.get(
      `/sales/${saleId}/invoice`
    );

    return response.data;
  },

  // Get invoice using invoice number.
  getInvoiceByNumber: async (invoiceNumber) => {
    const response = await apiClient.get(
      `/sales/invoice/${encodeURIComponent(invoiceNumber)}`
    );

    return response.data;
  },

  // Record a refund request.
  createRefund: async (saleId, refundData) => {
    const response = await apiClient.post(
      `/sales/${saleId}/refunds`,
      refundData
    );

    return response.data;
  },

  // Get sales summary.
  getSalesSummary: async (params = {}) => {
    const response = await apiClient.get(
      "/sales/summary",
      { params }
    );

    return response.data;
  },

  // Cancel a sale, subject to backend business rules.
  cancelSale: async (saleId, reason) => {
    const response = await apiClient.post(
      `/sales/${saleId}/cancel`,
      { reason }
    );

    return response.data;
  }
};

export default salesService;
