import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

import {
  ChevronLeft,
  ChevronRight,
  CircleCheckBig,
  AlertCircle,
  X,
  RefreshCw,
} from "lucide-react";

import gsap from "gsap";
import { useGSAP } from "@gsap/react";

import EnquiriesHeader from "../../Components/Admin/Enquiries/EnquiriesHeader";

import EnquiryStats from "../../Components/Admin/Enquiries/EnquiryStats";

import EnquiryFilters from "../../Components/Admin/Enquiries/EnquiryFilters";

import EnquiriesTable from "../../Components/Admin/Enquiries/EnquiriesTable";

import EnquiryDetailsModal from "../../Components/Admin/Enquiries/EnquiryDetailsModal";

import EnquiryStatusModal from "../../Components/Admin/Enquiries/EnquiryStatusModal";

import {
  ENQUIRY_STATUS,
  getAllowedEnquiryStatuses,
  getEnquiryStatusLabel,
} from "../../Data/enquiryWorkflow";

gsap.registerPlugin(useGSAP);

// Initial filter values
const initialFilters = {
  search: "",
  status: "",
  dateRange: "",
};

// Records per page
const ITEMS_PER_PAGE = 10;

// Check selected date range
const matchesDateRange = (value, range) => {
  if (!range) return true;

  if (!value) return false;

  const receivedDate = new Date(value);

  if (Number.isNaN(receivedDate.getTime())) {
    return false;
  }

  const now = new Date();

  const startDate = new Date(
    now.getFullYear(),
    now.getMonth(),
    now.getDate()
  );

  switch (range) {
    case "today":
      break;

    case "last_7_days":
      startDate.setDate(startDate.getDate() - 6);
      break;

    case "last_30_days":
      startDate.setDate(startDate.getDate() - 29);
      break;

    case "this_month":
      startDate.setDate(1);
      break;

    default:
      return true;
  }

  return receivedDate >= startDate && receivedDate <= now;
};

const ManageEnquiries = ({
  fetchEnquiries,
  updateEnquiryStatus,
}) => {
  const pageRef = useRef(null);
  const notificationRef = useRef(null);
  const tableRef = useRef(null);
  const requestRef = useRef(0);

  // Enquiry data
  const [enquiries, setEnquiries] = useState([]);

  const [loading, setLoading] = useState(
    Boolean(fetchEnquiries)
  );

  const [error, setError] = useState("");

  // Search and filters
  const [filters, setFilters] = useState({
    ...initialFilters,
  });

  // Pagination
  const [currentPage, setCurrentPage] = useState(1);

  // Modal management
  const [selectedEnquiry, setSelectedEnquiry] =
    useState(null);

  const [activeModal, setActiveModal] = useState(null);

  // Success notification
  const [notification, setNotification] =
    useState("");

  // Load enquiries
  const loadEnquiries = useCallback(async () => {
    if (!fetchEnquiries) {
      setLoading(false);
      return;
    }

    const requestId = ++requestRef.current;

    setLoading(true);
    setError("");

    try {
      /*
        BACKEND INTEGRATION

        fetchEnquiries will be connected to
        the actual enquiry API later.

        Expected result:
        An array of enquiry objects.
      */

      const data = await fetchEnquiries();

      if (requestId !== requestRef.current) return;

      if (!Array.isArray(data)) {
        throw new Error("Invalid enquiry response.");
      }

      setEnquiries(data);
    } catch {
      if (requestId !== requestRef.current) return;

      setError(
        "Unable to load enquiries. Please try again."
      );
    } finally {
      if (requestId === requestRef.current) {
        setLoading(false);
      }
    }
  }, [fetchEnquiries]);

  // Initial data loading
  useEffect(() => {
    loadEnquiries();

    return () => {
      requestRef.current += 1;
    };
  }, [loadEnquiries]);

  // Statistics calculation
  const stats = useMemo(() => {
    if (!fetchEnquiries && enquiries.length === 0) {
      return {};
    }

    const result = {
      total: enquiries.length,
      new: 0,
      contacted: 0,
      follow_up: 0,
      closed: 0,
    };

    enquiries.forEach((enquiry) => {
      if (
        Object.values(ENQUIRY_STATUS).includes(
          enquiry.status
        )
      ) {
        result[enquiry.status] += 1;
      }
    });

    return result;
  }, [enquiries, fetchEnquiries]);

  // Check active filters
  const hasActiveFilters = useMemo(() => {
    return Object.values(filters).some(Boolean);
  }, [filters]);

  // Search and filter enquiries
  const filteredEnquiries = useMemo(() => {
    const searchTerm = filters.search
      .trim()
      .toLowerCase();

    const phoneSearch = searchTerm.replace(/\D/g, "");

    return enquiries
      .filter((enquiry) => {
        const searchableFields = [
          enquiry.name,
          enquiry.email,
          enquiry.phone,
          enquiry.subject,
          enquiry.company,
        ];

        const matchesSearch =
          !searchTerm ||
          searchableFields.some((field) =>
            String(field ?? "")
              .toLowerCase()
              .includes(searchTerm)
          ) ||
          (
            phoneSearch.length >= 3 &&
            /^[\d\s()+-]+$/.test(searchTerm) &&
            String(enquiry.phone ?? "")
              .replace(/\D/g, "")
              .includes(phoneSearch)
          );

        const matchesStatus =
          !filters.status ||
          enquiry.status === filters.status;

        const matchesDate = matchesDateRange(
          enquiry.created_at,
          filters.dateRange
        );

        return matchesSearch &&
          matchesStatus &&
          matchesDate;
      })
      .sort((a, b) => {
        const dateA = Date.parse(a.created_at) || 0;
        const dateB = Date.parse(b.created_at) || 0;

        return dateB - dateA;
      });
  }, [enquiries, filters]);

  // Pagination calculation
  const totalPages = Math.max(
    1,
    Math.ceil(
      filteredEnquiries.length / ITEMS_PER_PAGE
    )
  );

  const safeCurrentPage = Math.min(
    currentPage,
    totalPages
  );

  const startIndex =
    (safeCurrentPage - 1) * ITEMS_PER_PAGE;

  const endIndex = startIndex + ITEMS_PER_PAGE;

  const paginatedEnquiries = useMemo(() => {
    return filteredEnquiries.slice(
      startIndex,
      endIndex
    );
  }, [filteredEnquiries, startIndex, endIndex]);

  // Reset pagination when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [filters]);

  // Keep pagination within available pages
  useEffect(() => {
    setCurrentPage((previous) =>
      Math.min(previous, totalPages)
    );
  }, [totalPages]);

  // Reset filters
  const handleResetFilters = () => {
    setFilters({ ...initialFilters });
    setCurrentPage(1);
  };

  // Refresh enquiries
  const handleRefresh = async () => {
    if (loading || !fetchEnquiries) return;

    await loadEnquiries();
  };

  // View enquiry details
  const handleView = (enquiry) => {
    setSelectedEnquiry(enquiry);
    setActiveModal("details");
  };

  // Open status modal
  const handleStatusChange = (enquiry) => {
    setSelectedEnquiry(enquiry);
    setActiveModal("status");
  };

  // Open reopen confirmation
  const handleReopen = (enquiry) => {
    if (enquiry.status !== ENQUIRY_STATUS.CLOSED) {
      return;
    }

    setSelectedEnquiry(enquiry);
    setActiveModal("status");
  };

  // Close all modals
  const handleCloseModal = useCallback(() => {
    setActiveModal(null);
    setSelectedEnquiry(null);
  }, []);

  // Confirm enquiry status update
  const handleConfirmStatus = async (
    enquiryId,
    nextStatus
  ) => {
    const currentEnquiry = enquiries.find(
      (item) => item.id === enquiryId
    );

    if (!currentEnquiry) {
      throw new Error("Enquiry could not be found.");
    }

    const isReopening =
      currentEnquiry.status === ENQUIRY_STATUS.CLOSED;

    const allowedStatuses = getAllowedEnquiryStatuses(
      currentEnquiry.status
    ).map((item) =>
      typeof item === "string" ? item : item.value
    );

    const isValidTransition = isReopening
      ? nextStatus === ENQUIRY_STATUS.FOLLOW_UP
      : allowedStatuses.includes(nextStatus);

    if (
      !isValidTransition ||
      nextStatus === ENQUIRY_STATUS.NEW ||
      nextStatus === currentEnquiry.status
    ) {
      throw new Error(
        "This status change is not allowed."
      );
    }

    /*
      BACKEND INTEGRATION

      updateEnquiryStatus will receive:
      1. Enquiry ID
      2. Updated enquiry status

      Expected response:
      Updated enquiry object.
    */

    if (!updateEnquiryStatus) {
      throw new Error(
        "Enquiry status API is not connected yet."
      );
    }

    const updatedEnquiry = await updateEnquiryStatus(
      enquiryId,
      nextStatus
    );

    if (
      !updatedEnquiry ||
      updatedEnquiry.id !== enquiryId ||
      updatedEnquiry.status !== nextStatus
    ) {
      throw new Error(
        "The status update could not be confirmed."
      );
    }

    // Update frontend after successful API response
    setEnquiries((previous) =>
      previous.map((enquiry) =>
        enquiry.id === enquiryId
          ? {
              ...enquiry,
              ...updatedEnquiry,
            }
          : enquiry
      )
    );

    handleCloseModal();

    setNotification(
      isReopening
        ? "Enquiry reopened successfully."
        : `Enquiry marked as ${getEnquiryStatusLabel(
            nextStatus
          )}.`
    );
  };

  // Pagination navigation
  const handlePageChange = (page) => {
    if (page < 1 || page > totalPages) return;

    setCurrentPage(page);

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    tableRef.current?.scrollIntoView({
      behavior: reducedMotion ? "instant" : "smooth",
      block: "start",
    });
  };

  // Automatically remove notification
  useEffect(() => {
    if (!notification) return;

    const timer = window.setTimeout(() => {
      setNotification("");
    }, 3500);

    return () => window.clearTimeout(timer);
  }, [notification]);

  // Notification animation
  useGSAP(
    () => {
      if (!notification || !notificationRef.current) {
        return;
      }

      const mm = gsap.matchMedia();

      mm.add(
        "(prefers-reduced-motion: no-preference)",
        () => {
          gsap.from(notificationRef.current, {
            opacity: 0,
            y: -20,
            scale: 0.96,
            duration: 0.4,
            ease: "power3.out",
            clearProps: "opacity,transform",
          });
        }
      );

      return () => mm.revert();
    },
    {
      scope: pageRef,
      dependencies: [notification],
      revertOnUpdate: true,
    }
  );

  const paginationButtonClass = `
    inline-flex min-h-10 cursor-pointer
    items-center justify-center gap-1.5
    rounded-xl border border-slate-200
    bg-white px-3 py-2
    text-sm font-medium text-slate-600
    transition-all duration-300
    enabled:hover:border-[#087F9C]/30
    enabled:hover:bg-[#087F9C]/5
    enabled:hover:text-[#07566B]
    disabled:cursor-not-allowed
    disabled:opacity-40
    focus-visible:outline-2
    focus-visible:outline-[#087F9C]
    motion-reduce:transition-none
  `;

  return (
    <div
      ref={pageRef}
      className="
        relative min-w-0
        space-y-6
      "
    >
      {/* PAGE HEADER */}
      <EnquiriesHeader
        onRefresh={
          fetchEnquiries ? handleRefresh : undefined
        }
        loading={loading}
      />

      {/* STATISTICS */}
      <EnquiryStats
        stats={stats}
        loading={loading}
      />

      {/* SEARCH AND FILTERS */}
      <EnquiryFilters
        filters={filters}
        setFilters={setFilters}
      />

      {/* ERROR STATE */}
      {error && (
        <div
          role="alert"
          className="
            flex flex-wrap items-center
            justify-between gap-4
            rounded-2xl border border-red-100
            bg-red-50 p-5
          "
        >
          <div className="flex items-start gap-3">
            <AlertCircle
              size={21}
              className="shrink-0 text-red-600"
            />

            <div>
              <p className="text-sm font-semibold text-red-800">
                Unable to load enquiries
              </p>

              <p className="mt-1 text-xs text-red-600">
                {error}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleRefresh}
            disabled={loading}
            className="
              inline-flex cursor-pointer
              items-center gap-2 rounded-xl
              bg-red-100 px-4 py-2.5
              text-sm font-semibold text-red-700
              transition-colors hover:bg-red-200
              disabled:opacity-50
            "
          >
            <RefreshCw size={16} />

            Try Again
          </button>
        </div>
      )}

      {/* ENQUIRIES TABLE */}
      {(!error || enquiries.length > 0) && (
        <div
          ref={tableRef}
          className="min-w-0 scroll-mt-24"
        >
          <EnquiriesTable
            enquiries={paginatedEnquiries}
            loading={loading}
            hasFilters={hasActiveFilters}
            onView={handleView}
            onStatusChange={handleStatusChange}
            onReopen={handleReopen}
            onResetFilters={handleResetFilters}
          />
        </div>
      )}

      {/* PAGINATION */}
      {!loading && filteredEnquiries.length > 0 && (
        <nav
          aria-label="Enquiry pagination"
          className="
            flex flex-wrap items-center
            justify-between gap-4
            rounded-2xl border border-slate-200/80
            bg-white p-4 shadow-sm sm:px-6
          "
        >
          {/* RECORD COUNT */}
          <p className="text-xs text-slate-500 sm:text-sm">
            Showing{" "}

            <span className="font-semibold text-[#032F40]">
              {startIndex + 1}
            </span>

            {" "}–{" "}

            <span className="font-semibold text-[#032F40]">
              {Math.min(
                endIndex,
                filteredEnquiries.length
              )}
            </span>

            {" "}of{" "}

            <span className="font-semibold text-[#032F40]">
              {filteredEnquiries.length.toLocaleString(
                "en-IN"
              )}
            </span>

            {" "}enquiries
          </p>

          {/* PAGINATION CONTROLS */}
          {totalPages > 1 && (
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() =>
                  handlePageChange(safeCurrentPage - 1)
                }
                disabled={safeCurrentPage === 1}
                aria-label="Previous page"
                className={paginationButtonClass}
              >
                <ChevronLeft size={17} />

                <span className="hidden sm:inline">
                  Previous
                </span>
              </button>

              <span
                aria-live="polite"
                className="
                  inline-flex min-h-10
                  items-center justify-center
                  rounded-xl bg-[#087F9C]/10
                  px-4 text-sm font-semibold
                  text-[#07566B]
                "
              >
                {safeCurrentPage} / {totalPages}
              </span>

              <button
                type="button"
                onClick={() =>
                  handlePageChange(safeCurrentPage + 1)
                }
                disabled={safeCurrentPage === totalPages}
                aria-label="Next page"
                className={paginationButtonClass}
              >
                <span className="hidden sm:inline">
                  Next
                </span>

                <ChevronRight size={17} />
              </button>
            </div>
          )}
        </nav>
      )}

      {/* ENQUIRY DETAILS MODAL */}
      <EnquiryDetailsModal
        isOpen={activeModal === "details"}
        enquiry={selectedEnquiry}
        onClose={handleCloseModal}
        onStatusChange={handleStatusChange}
        onReopen={handleReopen}
      />

      {/* ENQUIRY STATUS MODAL */}
      <EnquiryStatusModal
        isOpen={activeModal === "status"}
        enquiry={selectedEnquiry}
        onClose={handleCloseModal}
        onConfirm={handleConfirmStatus}
      />

      {/* SUCCESS NOTIFICATION */}
      {notification && (
        <div
          ref={notificationRef}
          role="status"
          aria-live="polite"
          className="
            fixed inset-x-4 top-5 z-[150]
            mx-auto flex max-w-sm
            items-center gap-3
            rounded-2xl border border-emerald-100
            bg-white p-4
            shadow-[0_12px_40px_rgba(3,47,64,0.16)]
            sm:inset-x-auto sm:right-6
            sm:top-6 sm:mx-0
          "
        >
          <div
            className="
              flex h-10 w-10 shrink-0
              items-center justify-center
              rounded-xl bg-emerald-50
              text-emerald-600
            "
          >
            <CircleCheckBig size={21} />
          </div>

          <div className="min-w-0 flex-1">
            <p className="text-sm font-bold text-[#032F40]">
              Success
            </p>

            <p className="mt-0.5 text-xs leading-relaxed text-slate-500">
              {notification}
            </p>
          </div>

          <button
            type="button"
            onClick={() => setNotification("")}
            aria-label="Dismiss notification"
            className="
              flex h-9 w-9 shrink-0
              cursor-pointer items-center
              justify-center rounded-xl
              text-slate-400 transition-colors
              hover:bg-slate-100 hover:text-slate-700
            "
          >
            <X size={17} />
          </button>
        </div>
      )}
    </div>
  );
};

export default ManageEnquiries;