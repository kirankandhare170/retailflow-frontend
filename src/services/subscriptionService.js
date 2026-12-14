
import apiClient from "./apiClient";

// Get available subscription plans
const getPlans = async () => {
  const response = await apiClient.get("/subscriptions/plans");
  return response.data;
};

// Get current tenant subscription
const getCurrentSubscription = async () => {
  const response = await apiClient.get("/subscriptions/current");
  return response.data;
};

// Start a subscription or change the current plan
const subscribe = async (planId) => {
  const response = await apiClient.post("/subscriptions/subscribe", {
    planId
  });

  return response.data;
};

// Create a payment order
const createPaymentOrder = async (planId) => {
  const response = await apiClient.post(
    "/subscriptions/payment/order",
    { planId }
  );

  return response.data;
};

// Verify payment after checkout
const verifyPayment = async (paymentDetails) => {
  const response = await apiClient.post(
    "/subscriptions/payment/verify",
    paymentDetails
  );

  return response.data;
};

// Cancel subscription
const cancelSubscription = async (reason) => {
  const response = await apiClient.post(
    "/subscriptions/cancel",
    { reason }
  );

  return response.data;
};

// Get subscription invoices
const getSubscriptionInvoices = async (params = {}) => {
  const response = await apiClient.get(
    "/subscriptions/invoices",
    { params }
  );

  return response.data;
};

// Get current plan usage
const getSubscriptionUsage = async () => {
  const response = await apiClient.get("/subscriptions/usage");
  return response.data;
};

const subscriptionService = {
  getPlans,
  getCurrentSubscription,
  subscribe,
  createPaymentOrder,
  verifyPayment,
  cancelSubscription,
  getSubscriptionInvoices,
  getSubscriptionUsage
};

export default subscriptionService;
