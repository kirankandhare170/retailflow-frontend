import apiClient from "../services/apiClient";

const loadScript = () =>
  new Promise((resolve, reject) => {
    if (window.Razorpay) return resolve();
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.onload = resolve;
    script.onerror = () => reject(new Error("Could not load Razorpay."));
    document.body.appendChild(script);
  });

export async function payWithRazorpay(sale, keyId) {
  const cancel = () => apiClient.post(`/sales/${sale.id}/cancel`);
  try {
    await loadScript();
  } catch (error) {
    await cancel();
    throw error;
  }
  return new Promise((resolve, reject) => {
    new window.Razorpay({
      key: keyId,
      order_id: sale.razorpayOrderId,
      name: "RetailFlow POS",
      handler: (result) =>
        apiClient.post(`/sales/${sale.id}/verify`, result).then(resolve, reject),
      modal: {
        ondismiss: () =>
          cancel().finally(() => reject(new Error("Payment cancelled.")))
      }
    }).open();
  });
}

export async function paySubscription(planId, billingCycle) {
  const { data } = await apiClient.post("/subscriptions/payment/order", {
    planId,
    billingCycle
  });
  await loadScript();
  return new Promise((resolve, reject) => {
    new window.Razorpay({
      key: data.keyId,
      order_id: data.orderId,
      name: "RetailFlow POS",
      handler: (result) =>
        apiClient.post("/subscriptions/payment/verify", result).then(resolve, reject),
      modal: { ondismiss: () => reject(new Error("Payment cancelled.")) }
    }).open();
  });
}
