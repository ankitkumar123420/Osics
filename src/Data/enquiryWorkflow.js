// ENQUIRY STATUSES
export const ENQUIRY_STATUS = {
  NEW: "new",
  CONTACTED: "contacted",
  FOLLOW_UP: "follow_up",
  CLOSED: "closed",
};

// STATUS OPTIONS FOR FILTERS AND MODALS
export const ENQUIRY_STATUS_OPTIONS = [
  {
    value: ENQUIRY_STATUS.NEW,
    label: "New",
  },
  {
    value: ENQUIRY_STATUS.CONTACTED,
    label: "Contacted",
  },
  {
    value: ENQUIRY_STATUS.FOLLOW_UP,
    label: "Follow Up",
  },
  {
    value: ENQUIRY_STATUS.CLOSED,
    label: "Closed",
  },
];

// PERMITTED STATUS TRANSITIONS
const ENQUIRY_TRANSITIONS = {
  [ENQUIRY_STATUS.NEW]: [
    ENQUIRY_STATUS.CONTACTED,
    ENQUIRY_STATUS.CLOSED,
  ],

  [ENQUIRY_STATUS.CONTACTED]: [
    ENQUIRY_STATUS.FOLLOW_UP,
    ENQUIRY_STATUS.CLOSED,
  ],

  [ENQUIRY_STATUS.FOLLOW_UP]: [
    ENQUIRY_STATUS.CONTACTED,
    ENQUIRY_STATUS.CLOSED,
  ],

  [ENQUIRY_STATUS.CLOSED]: [
    ENQUIRY_STATUS.FOLLOW_UP,
  ],
};

// NORMALIZE STATUS
const normalizeStatus = (status) => {
  return String(status ?? "").trim().toLowerCase();
};

// GET PERMITTED NEXT STATUSES
export const getAllowedEnquiryStatuses = (currentStatus) => {
  const status = normalizeStatus(currentStatus);

  return [...(ENQUIRY_TRANSITIONS[status] || [])];
};

// VALIDATE STATUS TRANSITION
export const canUpdateEnquiryStatus = (
  currentStatus,
  nextStatus
) => {
  return getAllowedEnquiryStatuses(currentStatus).includes(
    normalizeStatus(nextStatus)
  );
};

// CHECK WHETHER AN ENQUIRY CAN BE REOPENED
export const canReopenEnquiry = (status) => {
  return normalizeStatus(status) === ENQUIRY_STATUS.CLOSED;
};

// GET DISPLAY LABEL
export const getEnquiryStatusLabel = (status) => {
  const normalizedStatus = normalizeStatus(status);

  const option = ENQUIRY_STATUS_OPTIONS.find(
    (item) => item.value === normalizedStatus
  );

  return option?.label || "Unknown";
};