
import apiClient from "./apiClient";

// Get business settings
const getBusinessSettings = async () => {
  const response = await apiClient.get("/settings/business");
  return response.data;
};

// Update business settings
const updateBusinessSettings = async (settings) => {
  const response = await apiClient.put(
    "/settings/business",
    settings
  );

  return response.data;
};

// Get invoice settings
const getInvoiceSettings = async () => {
  const response = await apiClient.get("/settings/invoice");
  return response.data;
};

// Update invoice settings
const updateInvoiceSettings = async (settings) => {
  const response = await apiClient.put(
    "/settings/invoice",
    settings
  );

  return response.data;
};

// Get tax settings
const getTaxSettings = async () => {
  const response = await apiClient.get("/settings/tax");
  return response.data;
};

// Update tax settings
const updateTaxSettings = async (settings) => {
  const response = await apiClient.put(
    "/settings/tax",
    settings
  );

  return response.data;
};

// Get notification preferences
const getNotificationSettings = async () => {
  const response = await apiClient.get("/settings/notifications");
  return response.data;
};

// Update notification preferences
const updateNotificationSettings = async (settings) => {
  const response = await apiClient.put(
    "/settings/notifications",
    settings
  );

  return response.data;
};

// Change account password
const changePassword = async (passwordData) => {
  const response = await apiClient.post(
    "/settings/change-password",
    passwordData
  );

  return response.data;
};

const settingsService = {
  getBusinessSettings,
  updateBusinessSettings,
  getInvoiceSettings,
  updateInvoiceSettings,
  getTaxSettings,
  updateTaxSettings,
  getNotificationSettings,
  updateNotificationSettings,
  changePassword
};

export default settingsService;
