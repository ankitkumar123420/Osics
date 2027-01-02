const API_BASE_URL = (
  import.meta.env.VITE_API_BASE_URL || ""
)
  .trim()
  .replace(/\/+$/, "");

// Custom API error
export class ApiError extends Error {
  constructor(message, status, { fieldErrors = {} } = {}) {
    super(message);

    this.name = "ApiError";
    this.status = status;
    this.fieldErrors = fieldErrors;
  }
}

// User-friendly field names
const FIELD_LABELS = new Map([
  ["name", "Full name"],
  ["email", "Email address"],
  ["password", "Password"],
  ["title", "Title"],
  ["slug", "Slug"],
  ["sector", "Sector"],
  ["location", "Location"],
  ["project_status", "Project status"],
  ["is_active", "Account status"],
  ["phone", "Phone number"],
  ["subject", "Subject"],
  ["message", "Message"],
  ["description", "Description"],
]);

const validLength = (value) =>
  Number.isSafeInteger(value) && value >= 0;

// ============================================
// FASTAPI VALIDATION ERROR FORMATTING
// ============================================

const formatValidationError = (issue) => {
  const loc = Array.isArray(issue?.loc) ? issue.loc : [];

  const field = [...loc]
    .reverse()
    .find((part) => FIELD_LABELS.has(part));

  const label =
    FIELD_LABELS.get(field) || "A submitted field";

  const type = issue?.type;
  const min = issue?.ctx?.min_length;
  const max = issue?.ctx?.max_length;

  let message;

  switch (type) {
    case "missing":
      message = `${label} is required.`;
      break;

    case "string_too_short":
    case "too_short":
      message = validLength(min)
        ? `${label} must contain at least ${min} ${
            field || type === "string_too_short"
              ? "characters"
              : "items"
          }.`
        : `${label} is too short.`;
      break;

    case "string_too_long":
    case "too_long":
      message = validLength(max)
        ? `${label} must contain no more than ${max} ${
            field || type === "string_too_long"
              ? "characters"
              : "items"
          }.`
        : `${label} is too long.`;
      break;

    case "string_type":
      message = `${label} must be text.`;
      break;

    case "int_type":
    case "int_parsing":
      message = `${label} must be a whole number.`;
      break;

    case "bool_type":
    case "bool_parsing":
      message = `${label} must be true or false.`;
      break;

    case "literal_error":
    case "enum":
      message = `Please select a valid value for ${label.toLowerCase()}.`;
      break;

    case "json_invalid":
      message = "Invalid request format. Please try again.";
      break;

    default:
      message =
        field === "email"
          ? "Please enter a valid email address."
          : `${label} is invalid.`;
  }

  return { field, message };
};

// ============================================
// EXTRACT FIELD-SPECIFIC VALIDATION ERRORS
// ============================================

const parseValidationErrors = (details) => {
  const messages = [];
  const fieldErrors = {};

  for (const issue of details) {
    if (!issue || typeof issue !== "object") {
      continue;
    }

    const { field, message } =
      formatValidationError(issue);

    if (!messages.includes(message)) {
      messages.push(message);
    }

    if (field && !fieldErrors[field]) {
      fieldErrors[field] = message;
    }
  }

  return {
    message:
      messages.slice(0, 3).join(" ") ||
      "Please check the submitted information.",

    fieldErrors,
  };
};

// ============================================
// SAFE BACKEND ERROR MESSAGES
// ============================================

const getSafeDetail = (data, body) => {
  if (typeof data?.detail !== "string") {
    return "";
  }

  const detail = data.detail.trim();

  if (!detail || detail.length > 300) {
    return "";
  }

  const entries =
    body instanceof FormData
      ? [...body.entries()]
      : body && typeof body === "object"
        ? Object.entries(body)
        : [];

  // Avoid displaying sensitive submitted values
  // if they are echoed in a backend error.
  const containsSensitiveValue = entries.some(
    ([key, value]) =>
      /password|token|secret|authorization|api[_-]?key/i.test(key) &&
      typeof value === "string" &&
      value.length > 0 &&
      detail.includes(value)
  );

  return containsSensitiveValue ? "" : detail;
};

// ============================================
// HTTP ERROR HANDLING
// ============================================

const getErrorMessage = (status, data, body) => {
  // Do not expose internal backend error details
  if (status >= 500) {
    return "Server error. Please try again later.";
  }

  const detail = getSafeDetail(data, body);

  if (detail) {
    return detail;
  }

  switch (status) {
    case 400:
      return "Invalid request. Please check the submitted information.";

    case 401:
      return "Authentication required or session expired.";

    case 403:
      return "You do not have permission to perform this action.";

    case 404:
      return "The requested record could not be found.";

    case 409:
      return "This record already exists or conflicts with another record.";

    case 413:
      return "The submitted file or request is too large.";

    case 422:
      return "Please check the submitted information.";

    case 429:
      return "Too many requests. Please wait and try again.";

    default:
      return "Something went wrong. Please try again.";
  }
};

// ============================================
// CENTRAL API REQUEST FUNCTION
// ============================================

export const apiRequest = async (
  endpoint,
  {
    method = "GET",
    body,
    headers,
    signal,
  } = {}
) => {
  // Check backend configuration
  if (!API_BASE_URL) {
    throw new Error(
      "Backend API URL is not configured."
    );
  }

  // Prepare request headers
  const requestHeaders = new Headers(headers);

  requestHeaders.set(
    "Accept",
    "application/json"
  );

  const isFormData = body instanceof FormData;

  // Do not manually set multipart Content-Type
  // when uploading FormData.
  if (body !== undefined && !isFormData) {
    requestHeaders.set(
      "Content-Type",
      "application/json"
    );
  }

  let response;
  let rawResponse;

  // ==========================================
  // SEND REQUEST
  // ==========================================

  try {
    response = await fetch(
      `${API_BASE_URL}${endpoint}`,
      {
        method,

        headers: requestHeaders,

        // Include backend session cookies
        credentials: "include",

        body:
          body === undefined
            ? undefined
            : isFormData
              ? body
              : JSON.stringify(body),

        signal,
      }
    );

    rawResponse = await response.text();
  } catch (error) {
    // Preserve canceled requests
    if (
      error?.name === "AbortError" ||
      signal?.aborted
    ) {
      throw error;
    }

    throw new ApiError(
      "Unable to connect to the server. Please try again.",
      0
    );
  }

  // ==========================================
  // PARSE RESPONSE
  // ==========================================

  let data = null;

  if (rawResponse) {
    try {
      data = JSON.parse(rawResponse);
    } catch {
      data = rawResponse;
    }
  }

  // ==========================================
  // HANDLE FAILED REQUESTS
  // ==========================================

  if (!response.ok) {
    // Handle FastAPI validation errors
    if (
      response.status === 422 &&
      Array.isArray(data?.detail)
    ) {
      const { message, fieldErrors } =
        parseValidationErrors(data.detail);

      throw new ApiError(
        message,
        response.status,
        { fieldErrors }
      );
    }

    // Handle other HTTP errors
    throw new ApiError(
      getErrorMessage(
        response.status,
        data,
        body
      ),
      response.status
    );
  }

  return data;
};