import { apiRequest } from "./apiClient";

const ADMIN_ENDPOINT = "/api/v1/admins";

// ============================================
// GET ALL ADMINISTRATORS
// ============================================

export const fetchAdmins = async ({ signal } = {}) => {
  const admins = [];
  const seenIds = new Set();

  const limit = 20;
  let page = 1;

  while (true) {
    const response = await apiRequest(
      `${ADMIN_ENDPOINT}?page=${page}&limit=${limit}`,
      {
        method: "GET",
        signal,
      }
    );

    if (!Array.isArray(response)) {
      throw new Error("Invalid administrator data received.");
    }

    if (response.length === 0) {
      break;
    }

    let added = 0;

    for (const admin of response) {
      if (!seenIds.has(admin.id)) {
        seenIds.add(admin.id);
        admins.push(admin);
        added++;
      }
    }

    if (response.length < limit) {
      break;
    }

    if (added === 0) {
      throw new Error("Unable to retrieve the next page of administrators.");
    }

    page++;
  }

  return admins;
};

// ============================================
// CREATE NEW ADMINISTRATOR
// ============================================

export const createAdmin = async ({ name, email, password }) => {
  return apiRequest(ADMIN_ENDPOINT, {
    method: "POST",
    body: {
      name: name.trim(),
      email: email.trim(),
      password,
    },
  });
};

// ============================================
// ACTIVATE / DEACTIVATE ADMINISTRATOR
// ============================================

export const updateAdminStatus = async (
  adminId,
  { is_active }
) => {
  if (!adminId) {
    throw new Error("Administrator ID is required.");
  }

  if (typeof is_active !== "boolean") {
    throw new Error("Invalid administrator status.");
  }

  return apiRequest(
    `${ADMIN_ENDPOINT}/${encodeURIComponent(adminId)}/status`,
    {
      method: "PATCH",
      body: {
        is_active,
      },
    }
  );
};