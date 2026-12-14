
// Validate email
export function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

// Validate Indian mobile number
export function isValidPhone(phone) {
  return /^[6-9]\d{9}$/.test(phone);
}

// Validate password
export function isValidPassword(password) {
  return typeof password === "string" && password.length >= 8;
}

// Validate Indian GSTIN format
export function isValidGSTIN(gstin) {
  if (!gstin) return true;

  const pattern =
    /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z][1-9A-Z]Z[0-9A-Z]$/;

  return pattern.test(gstin.toUpperCase());
}

// Validate required text
export function isRequired(value) {
  return String(value ?? "").trim().length > 0;
}

// Validate product price
export function isValidPrice(price) {
  return (
    price !== "" &&
    price !== null &&
    price !== undefined &&
    Number.isFinite(Number(price)) &&
    Number(price) >= 0
  );
}

// Validate product quantity
export function isValidQuantity(quantity) {
  return (
    quantity !== "" &&
    quantity !== null &&
    quantity !== undefined &&
    Number.isFinite(Number(quantity)) &&
    Number(quantity) >= 0
  );
}

// Validate percentage
export function isValidPercentage(value) {
  return (
    value !== "" &&
    value !== null &&
    value !== undefined &&
    Number.isFinite(Number(value)) &&
    Number(value) >= 0 &&
    Number(value) <= 100
  );
}

// Validate SKU
export function isValidSKU(sku) {
  return /^[A-Za-z0-9_-]{2,50}$/.test(sku);
}
