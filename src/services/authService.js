
import apiClient from "./apiClient";

const authService = {
  // Login using company slug, email and password.
  login: async (credentials) => {
    const response = await apiClient.post(
      "/auth/login",
      credentials
    );

    return response.data;
  },

  // Register a new company and owner account.
  register: async (registrationData) => {
    const response = await apiClient.post(
      "/auth/register",
      registrationData
    );

    return response.data;
  },

  // Request a password reset email.
  forgotPassword: async (data) => {
    const response = await apiClient.post(
      "/auth/forgot-password",
      data
    );

    return response.data;
  },

  // Reset password using a valid reset token.
  resetPassword: async (data) => {
    const response = await apiClient.post(
      "/auth/reset-password",
      data
    );

    return response.data;
  },

  // Get authenticated user's profile.
  getCurrentUser: async () => {
    const response = await apiClient.get("/auth/me");

    return response.data;
  },

  // Logout from the backend.
  logout: async () => {
    const response = await apiClient.post("/auth/logout");

    return response.data;
  }
};

export default authService;
