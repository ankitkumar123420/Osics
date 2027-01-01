import { useRef } from "react";

import {
  Eye,
  Mail,
  Phone,
  RefreshCw,
  RotateCcw,
  Inbox,
  SearchX,
  CalendarDays,
  MessageSquareText,
} from "lucide-react";

import gsap from "gsap";
import { useGSAP } from "@gsap/react";

import {
  ENQUIRY_STATUS,
  getEnquiryStatusLabel,
} from "../../../Data/enquiryWorkflow";

gsap.registerPlugin(useGSAP);

// Status badge styles
const statusStyles = {
  [ENQUIRY_STATUS.NEW]: {
    badge: "bg-blue-50 text-blue-700 border-blue-100",
    dot: "bg-blue-500",
  },

  [ENQUIRY_STATUS.CONTACTED]: {
    badge: "bg-amber-50 text-amber-700 border-amber-100",
    dot: "bg-amber-500",
  },

  [ENQUIRY_STATUS.FOLLOW_UP]: {
    badge: "bg-purple-50 text-purple-700 border-purple-100",
    dot: "bg-purple-500",
  },

  [ENQUIRY_STATUS.CLOSED]: {
    badge: "bg-emerald-50 text-emerald-700 border-emerald-100",
    dot: "bg-emerald-500",
  },
};

// Format customer initials
const getInitials = (name) => {
  if (!name?.trim()) return "?";

  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word.charAt(0))
    .join("")
    .toUpperCase();
};

// Format date
const formatDate = (date) => {
  if (!date) return "—";

  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) {
    return "—";
  }

  return parsedDate.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

// Prepare email reply
const getMailLink = (enquiry) => {
  const subject = encodeURIComponent(
    `Re: ${enquiry.subject || "Your enquiry at OSICS"}`
  );

  return `mailto:${encodeURIComponent(
    enquiry.email
  )}?subject=${subject}`;
};

// Status badge component
const StatusBadge = ({ status }) => {
  const style = statusStyles[status] || {
    badge: "bg-slate-50 text-slate-600 border-slate-200",
    dot: "bg-slate-400",
  };

  return (
    <span
      className={`
        inline-flex w-fit items-center gap-1.5
        whitespace-nowrap rounded-full border
        px-2.5 py-1.5 text-[11px] font-semibold
        ${style.badge}
      `}
    >
      <span
        aria-hidden="true"
        className={`h-1.5 w-1.5 rounded-full ${style.dot}`}
      />

      {getEnquiryStatusLabel(status) || "Unknown"}
    </span>
  );
};

// Customer information
const CustomerInfo = ({ enquiry }) => {
  return (
    <div className="flex min-w-0 items-center gap-3">
      <div
        aria-hidden="true"
        className="
          flex h-10 w-10 shrink-0
          items-center justify-center
          rounded-xl bg-[#087F9C]/10
          text-sm font-bold text-[#07566B]
          transition-colors duration-300
          group-hover:bg-[#087F9C]
          group-hover:text-white
        "
      >
        {getInitials(enquiry.name)}
      </div>

      <div className="min-w-0">
        <p
          className="
            truncate text-sm
            font-semibold text-[#032F40]
          "
          title={enquiry.name}
        >
          {enquiry.name || "Unknown Customer"}
        </p>

        {enquiry.email ? (
          <a
            href={getMailLink(enquiry)}
            title={enquiry.email}
            className="
              mt-1 block truncate text-xs
              text-slate-500 transition-colors
              hover:text-[#087F9C]
              hover:underline
            "
          >
            {enquiry.email}
          </a>
        ) : (
          <p className="mt-1 text-xs text-slate-400">
            Email unavailable
          </p>
        )}
      </div>
    </div>
  );
};

// Action buttons
const EnquiryActions = ({
  enquiry,
  onView,
  onStatusChange,
  onReopen,
}) => {
  const isClosed = enquiry.status === ENQUIRY_STATUS.CLOSED;

  const actionClass = `
    inline-flex h-10 w-10 shrink-0
    cursor-pointer items-center justify-center
    rounded-xl transition-all duration-300
    motion-safe:hover:-translate-y-0.5
    motion-safe:active:scale-95
    focus-visible:outline-2
    focus-visible:outline-offset-2
    focus-visible:outline-[#087F9C]
    disabled:cursor-not-allowed
    disabled:opacity-40
    motion-reduce:transition-none
  `;

  return (
    <div className="flex flex-wrap items-center gap-1.5">
      {/* VIEW DETAILS */}
      <button
        type="button"
        title="View enquiry"
        aria-label={`View enquiry from ${enquiry.name}`}
        onClick={() => onView?.(enquiry)}
        disabled={!onView}
        className={`
          ${actionClass}
          bg-[#087F9C]/10 text-[#07566B]
          hover:bg-[#087F9C] hover:text-white
        `}
      >
        <Eye size={17} aria-hidden="true" />
      </button>

      {/* EMAIL CUSTOMER */}
      {enquiry.email && (
        <a
          href={getMailLink(enquiry)}
          title="Reply by email"
          aria-label={`Email ${enquiry.name}`}
          className={`
            ${actionClass}
            bg-blue-50 text-blue-600
            hover:bg-blue-600 hover:text-white
          `}
        >
          <Mail size={17} aria-hidden="true" />
        </a>
      )}

      {/* UPDATE STATUS OR REOPEN */}
      {isClosed ? (
        <button
          type="button"
          title="Reopen enquiry"
          aria-label={`Reopen enquiry from ${enquiry.name}`}
          onClick={() => onReopen?.(enquiry)}
          disabled={!onReopen}
          className={`
            ${actionClass}
            bg-emerald-50 text-emerald-600
            hover:bg-emerald-600 hover:text-white
          `}
        >
          <RotateCcw size={17} aria-hidden="true" />
        </button>
      ) : (
        <button
          type="button"
          title="Update status"
          aria-label={`Update status for ${enquiry.name}`}
          onClick={() => onStatusChange?.(enquiry)}
          disabled={!onStatusChange}
          className={`
            ${actionClass}
            bg-amber-50 text-amber-600
            hover:bg-amber-500 hover:text-white
          `}
        >
          <RefreshCw size={17} aria-hidden="true" />
        </button>
      )}
    </div>
  );
};

// Loading skeleton
const TableSkeleton = () => {
  return (
    <div
      role="status"
      className="space-y-3 p-5"
    >
      <span className="sr-only">
        Loading enquiries
      </span>

      {Array.from({ length: 5 }).map((_, index) => (
        <div
          key={index}
          aria-hidden="true"
          className="
            flex items-center gap-4
            rounded-xl border border-slate-100
            p-4 motion-safe:animate-pulse
          "
        >
          <div className="h-11 w-11 shrink-0 rounded-xl bg-slate-100" />

          <div className="flex-1 space-y-2">
            <div className="h-4 w-1/3 rounded bg-slate-100" />
            <div className="h-3 w-2/3 rounded bg-slate-100" />
          </div>

          <div className="hidden h-7 w-24 rounded-full bg-slate-100 sm:block" />

          <div className="h-9 w-10 rounded-lg bg-slate-100" />
        </div>
      ))}
    </div>
  );
};

// Empty state
const EmptyState = ({ hasFilters, onResetFilters }) => {
  const Icon = hasFilters ? SearchX : Inbox;

  return (
    <div
      className="
        flex flex-col items-center
        justify-center px-5 py-16 text-center
      "
    >
      <div
        className="
          mb-5 flex h-20 w-20
          items-center justify-center
          rounded-3xl bg-[#087F9C]/10
          text-[#087F9C]
        "
      >
        <Icon size={36} strokeWidth={1.5} />
      </div>

      <h3 className="text-lg font-bold text-[#032F40]">
        {hasFilters
          ? "No matching enquiries"
          : "No enquiries yet"}
      </h3>

      <p className="mt-2 max-w-sm text-sm leading-relaxed text-slate-500">
        {hasFilters
          ? "Try changing your search or filters to find relevant enquiries."
          : "Customer enquiries submitted through the website will appear here."}
      </p>

      {hasFilters && onResetFilters && (
        <button
          type="button"
          onClick={onResetFilters}
          className="
            mt-5 inline-flex cursor-pointer
            items-center gap-2 rounded-xl
            bg-[#087F9C] px-5 py-3
            text-sm font-semibold text-white
            transition-colors duration-300
            hover:bg-[#07566B]
          "
        >
          <RotateCcw size={16} />
          Reset Filters
        </button>
      )}
    </div>
  );
};

// MAIN COMPONENT
const EnquiriesTable = ({
  enquiries = [],
  loading = false,
  hasFilters = false,
  onView,
  onStatusChange,
  onReopen,
  onResetFilters,
}) => {
  const sectionRef = useRef(null);

  useGSAP(
    () => {
      if (loading || !enquiries.length) return;

      const mm = gsap.matchMedia();

      mm.add(
        "(prefers-reduced-motion: no-preference)",
        () => {
          const visibleRows = Array.from(
            sectionRef.current.querySelectorAll(
              ".enquiry-record"
            )
          ).filter((element) => element.getClientRects().length);

          if (!visibleRows.length) return;

          gsap.from(visibleRows, {
            opacity: 0,
            y: 12,
            duration: 0.4,
            stagger: 0.04,
            ease: "power2.out",
            clearProps: "opacity,transform",
          });
        }
      );

      return () => mm.revert();
    },
    {
      scope: sectionRef,
      dependencies: [loading],
      revertOnUpdate: true,
    }
  );

  const headingClass = `
    px-5 py-4 text-left
    text-[11px] font-bold uppercase
    tracking-wider text-slate-500
  `;

  return (
    <section
      ref={sectionRef}
      aria-labelledby="enquiries-table-heading"
      aria-busy={loading}
      className="
        @container min-w-0 overflow-hidden
        rounded-2xl border border-slate-200/80
        bg-white shadow-sm
      "
    >
      {/* TABLE HEADER */}
      <div
        className="
          flex flex-wrap items-center
          justify-between gap-3
          border-b border-slate-100
          p-4 sm:p-6
        "
      >
        <div className="flex items-center gap-3">
          <div
            className="
              flex h-10 w-10 shrink-0
              items-center justify-center
              rounded-xl bg-[#087F9C]/10
              text-[#07566B]
            "
          >
            <MessageSquareText size={21} />
          </div>

          <div>
            <h2
              id="enquiries-table-heading"
              className="text-base font-bold text-[#032F40]"
            >
              Enquiry Records
            </h2>

            <p className="mt-0.5 text-xs text-slate-500">
              View and manage customer communication
            </p>
          </div>
        </div>

        {!loading && (
          <span
            aria-live="polite"
            className="
              rounded-full bg-[#087F9C]/10
              px-3 py-1.5 text-xs
              font-semibold text-[#07566B]
            "
          >
            {enquiries.length.toLocaleString("en-IN")}
            {" "}
            {enquiries.length === 1 ? "Record" : "Records"}
          </span>
        )}
      </div>

      {/* CONTENT */}
      {loading ? (
        <TableSkeleton />
      ) : enquiries.length === 0 ? (
        <EmptyState
          hasFilters={hasFilters}
          onResetFilters={onResetFilters}
        />
      ) : (
        <>
          {/* DESKTOP TABLE */}
          <div className="hidden @min-[960px]:block">
            <table className="w-full table-fixed border-collapse">
              <caption className="sr-only">
                Customer contact enquiries
              </caption>

              <thead className="bg-slate-50/90">
                <tr>
                  <th scope="col" className={`${headingClass} w-[25%]`}>
                    Customer
                  </th>

                  <th scope="col" className={`${headingClass} w-[23%]`}>
                    Subject
                  </th>

                  <th scope="col" className={`${headingClass} w-[16%]`}>
                    Phone
                  </th>

                  <th scope="col" className={`${headingClass} w-[13%]`}>
                    Status
                  </th>

                  <th scope="col" className={`${headingClass} w-[12%]`}>
                    Received
                  </th>

                  <th scope="col" className={`${headingClass} w-[175px]`}>
                    Actions
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100">
                {enquiries.map((enquiry) => (
                  <tr
                    key={enquiry.id}
                    className="
                      enquiry-record group
                      transition-colors duration-300
                      hover:bg-[#087F9C]/[0.035]
                    "
                  >
                    <td className="px-5 py-4">
                      <CustomerInfo enquiry={enquiry} />
                    </td>

                    <td className="px-5 py-4">
                      <p
                        title={enquiry.subject}
                        className="
                          line-clamp-2 break-words
                          text-sm font-medium text-slate-700
                        "
                      >
                        {enquiry.subject || "General Enquiry"}
                      </p>
                    </td>

                    <td className="px-5 py-4">
                      {enquiry.phone ? (
                        <a
                          href={`tel:${String(
                            enquiry.phone
                          ).replace(/[^\d+]/g, "")}`}
                          className="
                            inline-flex items-center gap-1.5
                            break-all text-xs font-medium
                            text-slate-600 transition-colors
                            hover:text-[#087F9C]
                          "
                        >
                          <Phone
                            size={13}
                            className="shrink-0"
                          />

                          {enquiry.phone}
                        </a>
                      ) : (
                        <span className="text-slate-400">
                          —
                        </span>
                      )}
                    </td>

                    <td className="px-5 py-4">
                      <StatusBadge status={enquiry.status} />
                    </td>

                    <td className="px-5 py-4">
                      <span className="text-xs text-slate-500">
                        {formatDate(enquiry.created_at)}
                      </span>
                    </td>

                    <td className="px-5 py-4">
                      <EnquiryActions
                        enquiry={enquiry}
                        onView={onView}
                        onStatusChange={onStatusChange}
                        onReopen={onReopen}
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* MOBILE AND TABLET CARDS */}
          <div
            className="
              grid grid-cols-1 gap-4 p-4
              @min-[620px]:grid-cols-2
              @min-[960px]:hidden
            "
          >
            {enquiries.map((enquiry) => (
              <article
                key={enquiry.id}
                className="
                  enquiry-record group
                  flex min-w-0 flex-col
                  rounded-2xl border border-slate-200
                  bg-white p-4
                  transition-all duration-300
                  hover:border-[#087F9C]/25
                  hover:shadow-md
                "
              >
                <CustomerInfo enquiry={enquiry} />

                <div className="mt-4">
                  <StatusBadge status={enquiry.status} />
                </div>

                <div className="mt-4 flex-1">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                    Subject
                  </p>

                  <h3 className="mt-1 break-words text-sm font-semibold text-[#032F40]">
                    {enquiry.subject || "General Enquiry"}
                  </h3>
                </div>

                <div className="mt-4 space-y-3">
                  {enquiry.phone && (
                    <a
                      href={`tel:${String(
                        enquiry.phone
                      ).replace(/[^\d+]/g, "")}`}
                      className="
                        flex items-center gap-2
                        break-all text-sm text-slate-600
                        hover:text-[#087F9C]
                      "
                    >
                      <Phone
                        size={15}
                        className="shrink-0 text-[#087F9C]"
                      />

                      {enquiry.phone}
                    </a>
                  )}

                  <div className="flex items-center gap-2 text-xs text-slate-500">
                    <CalendarDays
                      size={15}
                      className="text-[#087F9C]"
                    />

                    {formatDate(enquiry.created_at)}
                  </div>
                </div>

                <div
                  className="
                    mt-4 flex flex-wrap items-center
                    justify-between gap-2
                    border-t border-slate-100 pt-4
                  "
                >
                  <span className="text-xs font-medium text-slate-500">
                    Actions
                  </span>

                  <EnquiryActions
                    enquiry={enquiry}
                    onView={onView}
                    onStatusChange={onStatusChange}
                    onReopen={onReopen}
                  />
                </div>
              </article>
            ))}
          </div>
        </>
      )}
    </section>
  );
};

export default EnquiriesTable;