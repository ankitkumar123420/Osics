import {
  UsersRound,
  UserRound,
  Eye,
  Pencil,
  ChevronLeft,
  ChevronRight,
  Inbox,
  SearchX,
  Database,
  AlertCircle,
  Clock3,
  UserRoundCheck,
  UserRoundX,
  BadgeCheck,
  RotateCcw,
  Trash2,
} from "lucide-react";

import {
  getAllowedStatuses,
  canDeleteApplication,
  canReviewAgain,
} from "../../../Data/applicationWorkflow";

const statusConfig = {
  new: {
    label: "New",
    icon: Clock3,
    className: "bg-blue-50 text-blue-700",
  },
  shortlisted: {
    label: "Shortlisted",
    icon: UserRoundCheck,
    className: "bg-amber-50 text-amber-700",
  },
  rejected: {
    label: "Rejected",
    icon: UserRoundX,
    className: "bg-red-50 text-red-700",
  },
  hired: {
    label: "Hired",
    icon: BadgeCheck,
    className: "bg-emerald-50 text-emerald-700",
  },
};

const StatusBadge = ({ status }) => {
  const config = statusConfig[String(status).toLowerCase()] || {
    label: "Unknown",
    icon: Clock3,
    className: "bg-slate-100 text-slate-600",
  };

  const Icon = config.icon;

  return (
    <span
      className={`
        inline-flex items-center gap-1.5
        whitespace-nowrap rounded-full
        px-2.5 py-1 text-xs font-semibold
        ${config.className}
      `}
    >
      <Icon size={13} aria-hidden="true" />
      {config.label}
    </span>
  );
};

const formatDate = (date) => {
  if (!date) return "—";

  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) return "—";

  return new Intl.DateTimeFormat("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    timeZone: "Asia/Kolkata",
  }).format(parsedDate);
};

const actionClass = `
  flex h-9 w-9 shrink-0 cursor-pointer
  items-center justify-center rounded-lg
  border transition-colors duration-300
  disabled:cursor-not-allowed disabled:opacity-40
  focus-visible:outline-2
  focus-visible:outline-offset-2
  focus-visible:outline-[#087F9C]
  motion-reduce:transition-none
`;

// REUSABLE ACTION BUTTON
const ActionButton = ({
  icon: Icon,
  label,
  applicantName,
  onClick,
  disabled = false,
  colorClass,
}) => {
  return (
    <button
      type="button"
      title={label}
      aria-label={`${label} — ${applicantName}`}
      disabled={disabled}
      onClick={onClick}
      className={`${actionClass} ${colorClass}`}
    >
      <Icon size={17} aria-hidden="true" />
    </button>
  );
};

const ApplicationsTable = ({
  applications = [],
  loading = false,
  connected = false,
  error = "",
  page = 1,
  pageSize = 10,
  totalApplications = 0,
  hasActiveFilters = false,
  onPageChange,
  onView,
  onUpdateStatus,
  onReviewAgain,
  onDelete,
  onRetry,
}) => {
  const totalPages = Math.max(
    1,
    Math.ceil(totalApplications / pageSize)
  );

  return (
    <section
      aria-labelledby="applications-table-heading"
      aria-busy={loading}
      className="
        min-w-0 overflow-hidden rounded-2xl
        border border-slate-200/80
        bg-white shadow-sm
      "
    >
      {/* TABLE HEADER */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 p-4 sm:p-6">
        <div className="flex items-center gap-3">
          <div
            className="
              flex h-11 w-11 shrink-0 items-center
              justify-center rounded-xl
              bg-[#087F9C]/10 text-[#07566B]
            "
          >
            <UsersRound size={22} aria-hidden="true" />
          </div>

          <div>
            <h2
              id="applications-table-heading"
              className="text-lg font-bold text-[#032F40]"
            >
              All Applications
            </h2>

            <p className="mt-0.5 text-xs text-slate-500">
              Manage received job applications
            </p>
          </div>
        </div>

        {connected && !loading && !error && (
          <span
            className="
              rounded-full bg-[#087F9C]/10
              px-3 py-1.5 text-xs font-semibold
              text-[#07566B]
            "
          >
            {totalApplications} Applications
          </span>
        )}
      </div>

      {/* LOADING STATE */}
      {loading ? (
        <div className="space-y-4 p-5 sm:p-6">
          {Array.from({ length: 5 }).map((_, index) => (
            <div
              key={index}
              className="
                flex items-center gap-4
                rounded-xl border border-slate-100 p-4
                motion-safe:animate-pulse
              "
            >
              <div className="h-11 w-11 shrink-0 rounded-full bg-slate-200" />

              <div className="flex-1 space-y-2">
                <div className="h-4 w-1/3 rounded bg-slate-200" />
                <div className="h-3 w-1/2 rounded bg-slate-100" />
              </div>

              <div className="hidden h-8 w-24 rounded-lg bg-slate-100 sm:block" />
            </div>
          ))}
        </div>
      ) : error ? (
        /* ERROR STATE */
        <div
          role="alert"
          className="flex flex-col items-center px-5 py-14 text-center"
        >
          <AlertCircle
            size={38}
            className="text-red-500"
            aria-hidden="true"
          />

          <h3 className="mt-4 font-bold text-slate-800">
            Unable to Load Applications
          </h3>

          <p className="mt-2 max-w-md text-sm text-slate-500">
            {error}
          </p>

          {onRetry && (
            <button
              type="button"
              onClick={onRetry}
              className="
                mt-5 cursor-pointer rounded-xl
                bg-[#07566B] px-5 py-2.5
                text-sm font-semibold text-white
                hover:bg-[#087F9C]
              "
            >
              Try Again
            </button>
          )}
        </div>
      ) : !connected || applications.length === 0 ? (
        /* EMPTY STATE */
        <div className="flex flex-col items-center px-5 py-16 text-center">
          <div
            className="
              flex h-20 w-20 items-center
              justify-center rounded-2xl
              bg-[#087F9C]/5 text-[#087F9C]
            "
          >
            {!connected ? (
              <Database size={35} aria-hidden="true" />
            ) : hasActiveFilters ? (
              <SearchX size={35} aria-hidden="true" />
            ) : (
              <Inbox size={35} aria-hidden="true" />
            )}
          </div>

          <h3 className="mt-5 text-lg font-bold text-[#032F40]">
            {!connected
              ? "Application Data Unavailable"
              : hasActiveFilters
              ? "No Matching Applications"
              : "No Applications Yet"}
          </h3>

          <p className="mt-2 max-w-sm text-sm leading-relaxed text-slate-500">
            {!connected
              ? "Job applications will appear here once the backend is connected."
              : hasActiveFilters
              ? "Try changing or resetting your search filters."
              : "Applications submitted through the Careers page will appear here."}
          </p>
        </div>
      ) : (
        /* APPLICATIONS TABLE */
        <div
          role="region"
          aria-label="Job applications table"
          tabIndex={0}
          className="
            overflow-x-auto
            focus-visible:outline-2
            focus-visible:outline-inset
            focus-visible:outline-[#087F9C]
          "
        >
          <table className="w-full min-w-[1100px] text-left text-sm">
            <thead className="border-b border-slate-200 bg-slate-50">
              <tr>
                {[
                  "Applicant",
                  "Phone",
                  "Position",
                  "Experience",
                  "Applied On",
                  "Status",
                  "Actions",
                ].map((heading) => (
                  <th
                    key={heading}
                    scope="col"
                    className="
                      whitespace-nowrap px-5 py-4
                      text-xs font-semibold
                      tracking-wide text-slate-600
                    "
                  >
                    {heading}
                  </th>
                ))}
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {applications.map((application) => {
                const status = String(
                  application.status ?? ""
                ).toLowerCase();

                const applicantName =
                  application.fullName || "Unnamed Applicant";

                // Determine allowed recruitment actions
                const showReviewAgain = canReviewAgain(status);

                const showDelete = canDeleteApplication(status);

                const showUpdateStatus =
                  getAllowedStatuses(status).length > 0 &&
                  !showReviewAgain;

                return (
                  <tr
                    key={application.id}
                    className="
                      transition-colors duration-200
                      hover:bg-[#087F9C]/[0.025]
                      motion-reduce:transition-none
                    "
                  >
                    {/* APPLICANT */}
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <div
                          className="
                            flex h-11 w-11 shrink-0
                            items-center justify-center
                            rounded-full bg-[#087F9C]/10
                            text-[#07566B]
                          "
                        >
                          <UserRound
                            size={21}
                            aria-hidden="true"
                          />
                        </div>

                        <div className="min-w-0">
                          <p
                            title={applicantName}
                            className="max-w-48 truncate font-semibold text-slate-800"
                          >
                            {applicantName}
                          </p>

                          <p
                            title={application.email}
                            className="mt-1 max-w-48 truncate text-xs text-slate-500"
                          >
                            {application.email || "—"}
                          </p>
                        </div>
                      </div>
                    </td>

                    {/* PHONE */}
                    <td className="whitespace-nowrap px-5 py-4 text-slate-600">
                      {application.phone || "—"}
                    </td>

                    {/* POSITION */}
                    <td className="px-5 py-4">
                      <p className="max-w-44 font-medium text-slate-700">
                        {application.position || "—"}
                      </p>
                    </td>

                    {/* EXPERIENCE */}
                    <td className="whitespace-nowrap px-5 py-4 text-slate-600">
                      {application.experience || "—"}
                    </td>

                    {/* APPLICATION DATE */}
                    <td className="whitespace-nowrap px-5 py-4 text-slate-600">
                      {formatDate(application.createdAt)}
                    </td>

                    {/* STATUS */}
                    <td className="px-5 py-4">
                      <StatusBadge status={status} />
                    </td>

                    {/* DYNAMIC ACTIONS */}
                    <td className="px-5 py-4">
                      <div className="flex min-w-[124px] items-center gap-2">
                        {/* VIEW — AVAILABLE FOR ALL */}
                        <ActionButton
                          icon={Eye}
                          label="View Application"
                          applicantName={applicantName}
                          disabled={!onView}
                          onClick={() => onView?.(application)}
                          colorClass="
                            border-[#087F9C]/15
                            bg-[#087F9C]/5
                            text-[#07566B]
                            hover:bg-[#087F9C]/15
                          "
                        />

                        {/* UPDATE — NEW AND SHORTLISTED */}
                        {showUpdateStatus && (
                          <ActionButton
                            icon={Pencil}
                            label="Update Status"
                            applicantName={applicantName}
                            disabled={!onUpdateStatus}
                            onClick={() =>
                              onUpdateStatus?.(application)
                            }
                            colorClass="
                              border-amber-200
                              bg-amber-50 text-amber-700
                              hover:bg-amber-100
                            "
                          />
                        )}

                        {/* REVIEW AGAIN — REJECTED ONLY */}
                        {showReviewAgain && (
                          <ActionButton
                            icon={RotateCcw}
                            label="Review Again"
                            applicantName={applicantName}
                            disabled={!onReviewAgain}
                            onClick={() =>
                              onReviewAgain?.(application)
                            }
                            colorClass="
                              border-blue-200
                              bg-blue-50 text-blue-700
                              hover:bg-blue-100
                            "
                          />
                        )}

                        {/* DELETE — REJECTED ONLY */}
                        {showDelete && (
                          <ActionButton
                            icon={Trash2}
                            label="Delete Application"
                            applicantName={applicantName}
                            disabled={!onDelete}
                            onClick={() =>
                              onDelete?.(application)
                            }
                            colorClass="
                              border-red-200
                              bg-red-50 text-red-700
                              hover:bg-red-100
                            "
                          />
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {/* PAGINATION */}
      {connected &&
        !loading &&
        !error &&
        totalApplications > 0 && (
          <div
            className="
              flex flex-col gap-4
              border-t border-slate-100
              px-5 py-4 sm:flex-row
              sm:items-center sm:justify-between
            "
          >
            <p className="text-xs text-slate-500">
              Showing{" "}
              <span className="font-semibold text-slate-700">
                {(page - 1) * pageSize + 1}–
                {Math.min(page * pageSize, totalApplications)}
              </span>{" "}
              of {totalApplications} applications
            </p>

            <nav
              aria-label="Applications pagination"
              className="flex items-center gap-3"
            >
              <button
                type="button"
                aria-label="Previous page"
                disabled={page <= 1 || !onPageChange}
                onClick={() => onPageChange?.(page - 1)}
                className={`
                  ${actionClass}
                  border-slate-200 bg-white
                  text-slate-600 hover:bg-slate-100
                `}
              >
                <ChevronLeft size={19} aria-hidden="true" />
              </button>

              <span className="text-xs font-semibold text-slate-600">
                Page {page} of {totalPages}
              </span>

              <button
                type="button"
                aria-label="Next page"
                disabled={page >= totalPages || !onPageChange}
                onClick={() => onPageChange?.(page + 1)}
                className={`
                  ${actionClass}
                  border-slate-200 bg-white
                  text-slate-600 hover:bg-slate-100
                `}
              >
                <ChevronRight size={19} aria-hidden="true" />
              </button>
            </nav>
          </div>
        )}
    </section>
  );
};

export default ApplicationsTable;