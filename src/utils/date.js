
const DATE_LOCALE = "en-IN";
const TIME_ZONE = "Asia/Kolkata";

// Validate date before formatting
function getValidDate(date) {
  if (date === null || date === undefined || date === "") {
    return null;
  }

  const parsedDate = new Date(date);

  return Number.isNaN(parsedDate.getTime()) ? null : parsedDate;
}

// Format date: 13/12/2026
export function formatDate(date) {
  const validDate = getValidDate(date);

  if (!validDate) return "-";

  return new Intl.DateTimeFormat(DATE_LOCALE, {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    timeZone: TIME_ZONE,
  }).format(validDate);
}

// Format date with month name
export function formatLongDate(date) {
  const validDate = getValidDate(date);

  if (!validDate) return "-";

  return new Intl.DateTimeFormat(DATE_LOCALE, {
    day: "2-digit",
    month: "long",
    year: "numeric",
    timeZone: TIME_ZONE,
  }).format(validDate);
}

// Format time: 09:30 AM
export function formatTime(date) {
  const validDate = getValidDate(date);

  if (!validDate) return "-";

  return new Intl.DateTimeFormat(DATE_LOCALE, {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
    timeZone: TIME_ZONE,
  }).format(validDate);
}

// Format date and time together
export function formatDateTime(date) {
  const validDate = getValidDate(date);

  if (!validDate) return "-";

  return new Intl.DateTimeFormat(DATE_LOCALE, {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
    timeZone: TIME_ZONE,
  }).format(validDate);
}

// Get today's date in YYYY-MM-DD format
export function getTodayDate() {
  const now = new Date();

  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: TIME_ZONE,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(now);

  const values = Object.fromEntries(
    parts.map((part) => [part.type, part.value])
  );

  return `${values.year}-${values.month}-${values.day}`;
}
