
import appConfig from "../config/appConfig";

// Format amount in Indian Rupees
export function formatCurrency(amount) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: appConfig.currency,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  }).format(Number(amount) || 0);
}

// Format amount without currency symbol
export function formatNumber(amount) {
  return new Intl.NumberFormat("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  }).format(Number(amount) || 0);
}

// Format whole numbers
export function formatCompactCurrency(amount) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: appConfig.currency,
    notation: "compact",
    maximumFractionDigits: 1
  }).format(Number(amount) || 0);
}
