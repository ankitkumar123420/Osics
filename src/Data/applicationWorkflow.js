export const APPLICATION_STATUS = {
  NEW: "new",
  SHORTLISTED: "shortlisted",
  REJECTED: "rejected",
  HIRED: "hired",
};

export const APPLICATION_STATUS_OPTIONS = [
  {
    value: APPLICATION_STATUS.NEW,
    label: "New",
  },
  {
    value: APPLICATION_STATUS.SHORTLISTED,
    label: "Shortlisted",
  },
  {
    value: APPLICATION_STATUS.REJECTED,
    label: "Rejected",
  },
  {
    value: APPLICATION_STATUS.HIRED,
    label: "Hired",
  },
];

const APPLICATION_TRANSITIONS = {
  new: ["shortlisted", "rejected"],
  shortlisted: ["hired", "rejected"],
  rejected: ["new"],
  hired: [],
};

// Get permitted next statuses
export const getAllowedStatuses = (currentStatus) => {
  const status = String(currentStatus ?? "").toLowerCase();

  return [...(APPLICATION_TRANSITIONS[status] || [])];
};

// Validate a status change
export const canUpdateApplicationStatus = (
  currentStatus,
  nextStatus
) => {
  return getAllowedStatuses(currentStatus).includes(nextStatus);
};

// Check whether an application can be deleted
export const canDeleteApplication = (status) => {
  return String(status ?? "").toLowerCase() ===
    APPLICATION_STATUS.REJECTED;
};

// Check whether an application can be reconsidered
export const canReviewAgain = (status) => {
  return String(status ?? "").toLowerCase() ===
    APPLICATION_STATUS.REJECTED;
};