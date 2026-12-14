
// const appConfig = {
//   // Application details
//   appName: import.meta.env.VITE_APP_NAME || "RetailFlow POS",
//   appVersion: "1.0.0",
//   appDescription: "Retail Management and POS SaaS",

//   // API configuration
//   apiBaseUrl: import.meta.env.VITE_API_BASE_URL || "/api",

//   // Business configuration
//   currency: "INR",
//   currencySymbol: "₹",
//   country: "India",
//   timezone: "Asia/Kolkata",
//   dateFormat: "DD/MM/YYYY",

//   // Pagination
//   defaultPageSize: 10,
//   pageSizeOptions: [10, 25, 50, 100],

//   // Application settings
//   defaultGstRate: 18,
//   taxEnabled: true,

//   // POS settings
//   allowNegativeStock: false,
//   enableBarcodeScanner: true
// };

// export default appConfig;



const appConfig = {
  appName: import.meta.env.VITE_APP_NAME || "RetailFlow POS",

  appVersion: "1.0.0",

  appDescription:
    "Modern multi-tenant retail point of sale software",

  apiBaseUrl:
    import.meta.env.VITE_API_BASE_URL || "/api",

  currency: "INR",

  currencyLocale: "en-IN",

  country: "India",

  timezone: "Asia/Kolkata",

  dateFormat: "DD/MM/YYYY",

  defaultPageSize: 10,

  defaultGstRate: 18
};

export default appConfig;
