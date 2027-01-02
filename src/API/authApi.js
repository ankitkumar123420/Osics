import { apiRequest } from "./apiClient";

const AUTH_ENDPOINT = "/api/v1/auth";

// Login administrator
export const loginAdmin = ({ email, password }) => {
  return apiRequest(`${AUTH_ENDPOINT}/login`, {
    method: "POST",
    body: {
      email,
      password,
    },
  });
};

// Retrieve currently authenticated administrator
export const getCurrentAdmin = ({ signal } = {}) => {
  return apiRequest(`${AUTH_ENDPOINT}/me`, {
    method: "GET",
    signal,
  });
};

// Logout administrator
export const logoutAdmin = () => {
  return apiRequest(`${AUTH_ENDPOINT}/logout`, {
    method: "POST",
  });
};