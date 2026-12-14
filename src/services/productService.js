
import apiClient from "./apiClient";

const productService = {
  // Get products with optional filters and pagination.
  getProducts: async (params = {}) => {
    const response = await apiClient.get("/products", {
      params
    });

    return response.data;
  },

  // Get one product by ID.
  getProductById: async (id) => {
    const response = await apiClient.get(`/products/${id}`);

    return response.data;
  },

  // Search products by name, SKU or barcode.
  searchProducts: async (keyword, params = {}) => {
    const response = await apiClient.get("/products/search", {
      params: {
        keyword,
        ...params
      }
    });

    return response.data;
  },

  // Create a new product.
  createProduct: async (productData) => {
    const response = await apiClient.post(
      "/products",
      productData
    );

    return response.data;
  },

  // Update existing product details.
  updateProduct: async (id, productData) => {
    const response = await apiClient.put(
      `/products/${id}`,
      productData
    );

    return response.data;
  },

  // Deactivate a product.
  deleteProduct: async (id) => {
    const response = await apiClient.delete(
      `/products/${id}`
    );

    return response.data;
  },

  // Get product categories.
  getCategories: async () => {
    const response = await apiClient.get(
      "/products/categories"
    );

    return response.data;
  },

  // Find product using barcode.
  getProductByBarcode: async (barcode) => {
    const response = await apiClient.get(
      "/products/barcode",
      {
        params: { barcode }
      }
    );

    return response.data;
  }
};

export default productService;
