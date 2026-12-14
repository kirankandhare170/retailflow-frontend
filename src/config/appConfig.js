
const appConfig = {
  appName: import.meta.env.VITE_APP_NAME || "RetailFlow POS",

  appVersion: "1.0.0",

  appDescription: "Modern multi-tenant retail point of sale software",

  apiBaseUrl: import.meta.env.VITE_API_BASE_URL || "/api",

  currency: "INR",
  currencyLocale: "en-IN",
  country: "India",
  timezone: "Asia/Kolkata",
  dateFormat: "DD/MM/YYYY",

  defaultPageSize: 10,
  defaultGstRate: 18
};

export default appConfig;
