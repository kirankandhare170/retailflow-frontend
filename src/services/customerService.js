
import apiClient from "./apiClient";

const customerService = {
  // Get customers with filters and pagination.
  getCustomers: async (params = {}) => {
    const response = await apiClient.get("/customers", {
      params
    });

    return response.data;
  },

  // Get customer by ID.
  getCustomerById: async (id) => {
    const response = await apiClient.get(
      `/customers/${id}`
    );

    return response.data;
  },

  // Search customers by name, phone or email.
  searchCustomers: async (keyword, params = {}) => {
    const response = await apiClient.get(
      "/customers/search",
      {
        params: {
          keyword,
          ...params
        }
      }
    );

    return response.data;
  },

  // Create a new customer.
  createCustomer: async (customerData) => {
    const response = await apiClient.post(
      "/customers",
      customerData
    );

    return response.data;
  },

  // Update customer details.
  updateCustomer: async (id, customerData) => {
    const response = await apiClient.put(
      `/customers/${id}`,
      customerData
    );

    return response.data;
  },

  // Deactivate a customer.
  deactivateCustomer: async (id) => {
    const response = await apiClient.delete(
      `/customers/${id}`
    );

    return response.data;
  },

  // Get customer purchase history.
  getPurchaseHistory: async (customerId, params = {}) => {
    const response = await apiClient.get(
      `/customers/${customerId}/purchases`,
      { params }
    );

    return response.data;
  },

  // Get customer statistics.
  getCustomerSummary: async (customerId) => {
    const response = await apiClient.get(
      `/customers/${customerId}/summary`
    );

    return response.data;
  }
};

export default customerService;
