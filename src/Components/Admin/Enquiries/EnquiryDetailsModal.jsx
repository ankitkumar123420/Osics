import {
  useEffect,
  useRef,
} from "react";

import { createPortal } from "react-dom";

import {
  X,
  Mail,
  Phone,
  Building2,
  CalendarDays,
  MessageSquareText,
  RefreshCw,
  RotateCcw,
  Send,
  UserRound,
  Clock3,
} from "lucide-react";

import gsap from "gsap";
import { useGSAP } from "@gsap/react";

import {
  ENQUIRY_STATUS,
  getEnquiryStatusLabel,
} from "../../../Data/enquiryWorkflow";

gsap.registerPlugin(useGSAP);

const statusStyles = {
  [ENQUIRY_STATUS.NEW]:
    "bg-blue-50 text-blue-700 border-blue-100",

  [ENQUIRY_STATUS.CONTACTED]:
    "bg-amber-50 text-amber-700 border-amber-100",

  [ENQUIRY_STATUS.FOLLOW_UP]:
    "bg-purple-50 text-purple-700 border-purple-100",

  [ENQUIRY_STATUS.CLOSED]:
    "bg-emerald-50 text-emerald-700 border-emerald-100",
};

// Customer initials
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

// Format date and time
const getFormattedDate = (value) => {
  const date = new Date(value);

  if (!value || Number.isNaN(date.getTime())) {
    return {
      date: "Unavailable",
      time: "Unavailable",
    };
  }

  return {
    date: date.toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "long",
      year: "numeric",
    }),

    time: date.toLocaleTimeString("en-IN", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    }),
  };
};

// Contact information card
const InfoCard = ({
  icon: Icon,
  label,
  value,
  href,
}) => {
  return (
    <div
      className="
        enquiry-detail-item group
        flex min-w-0 items-start gap-3
        rounded-xl border border-slate-200/80
        bg-white p-3.5
        transition-all duration-300
        hover:border-[#087F9C]/25
        hover:shadow-sm
      "
    >
      <div
        className="
          flex h-10 w-10 shrink-0
          items-center justify-center
          rounded-xl bg-[#087F9C]/10
          text-[#07566B]
          transition-colors duration-300
          group-hover:bg-[#087F9C]
          group-hover:text-white
        "
      >
        <Icon size={18} aria-hidden="true" />
      </div>

      <div className="min-w-0">
        <p className="text-[11px] font-medium text-slate-500">
          {label}
        </p>

        {href && value ? (
          <a
            href={href}
            className="
              mt-1 block break-all
              text-sm font-semibold text-[#032F40]
              transition-colors hover:text-[#087F9C]
              hover:underline
            "
          >
            {value}
          </a>
        ) : (
          <p
            className="
              mt-1 break-words text-sm
              font-semibold text-[#032F40]
            "
          >
            {value || "Not provided"}
          </p>
        )}
      </div>
    </div>
  );
};

const EnquiryDetailsModal = ({
  isOpen = false,
  enquiry = null,
  onClose,
  onStatusChange,
  onReopen,
}) => {
  const overlayRef = useRef(null);
  const modalRef = useRef(null);
  const closeButtonRef = useRef(null);

  const isVisible = Boolean(isOpen && enquiry);

  const isClosed =
    enquiry?.status === ENQUIRY_STATUS.CLOSED;

  const { date, time } = getFormattedDate(
    enquiry?.created_at
  );

  const phoneLink = enquiry?.phone
    ? `tel:${String(enquiry.phone).replace(/[^\d+]/g, "")}`
    : null;

  // Prepare email reply
  const mailLink = enquiry?.email
    ? `mailto:${encodeURIComponent(enquiry.email)}?subject=${encodeURIComponent(
        `Re: ${enquiry.subject || "Your enquiry at OSICS"}`
      )}&body=${encodeURIComponent(
        `Dear ${enquiry.name || "Customer"},\n\nThank you for contacting OSICS.\n\n\n\nRegards,\nOSICS Team`
      )}`
    : null;

  // Modal entrance animation
  useGSAP(
    () => {
      if (!isVisible) return;

      const mm = gsap.matchMedia();

      mm.add(
        "(prefers-reduced-motion: no-preference)",
        () => {
          const timeline = gsap.timeline({
            defaults: {
              ease: "power3.out",
            },
          });

          timeline.from(overlayRef.current, {
            opacity: 0,
            duration: 0.2,
            clearProps: "opacity",
          });

          timeline.from(
            modalRef.current,
            {
              opacity: 0,
              y: 30,
              scale: 0.96,
              duration: 0.4,
              clearProps: "opacity,transform",
            },
            "-=0.12"
          );

          timeline.from(
            ".enquiry-detail-item",
            {
              opacity: 0,
              y: 10,
              duration: 0.3,
              stagger: 0.04,
              clearProps: "opacity,transform",
            },
            "-=0.2"
          );
        }
      );

      return () => mm.revert();
    },
    {
      scope: overlayRef,
      dependencies: [isVisible],
      revertOnUpdate: true,
    }
  );

  // Lock background scroll and manage focus
  useEffect(() => {
    if (!isVisible) return;

    const previousOverflow = document.body.style.overflow;
    const previousFocus = document.activeElement;

    document.body.style.overflow = "hidden";

    closeButtonRef.current?.focus({
      preventScroll: true,
    });

    return () => {
      document.body.style.overflow = previousOverflow;

      if (
        previousFocus instanceof HTMLElement &&
        previousFocus.isConnected
      ) {
        previousFocus.focus({
          preventScroll: true,
        });
      }
    };
  }, [isVisible]);

  // Escape key and focus trap
  useEffect(() => {
    if (!isVisible) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose?.();
        return;
      }

      if (event.key !== "Tab") return;

      const focusableElements =
        modalRef.current?.querySelectorAll(
          'button:not([disabled]), a[href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex="0"]'
        );

      if (!focusableElements?.length) return;

      const firstElement = focusableElements[0];

      const lastElement =
        focusableElements[focusableElements.length - 1];

      if (
        event.shiftKey &&
        document.activeElement === firstElement
      ) {
        event.preventDefault();
        lastElement.focus();
      } else if (
        !event.shiftKey &&
        document.activeElement === lastElement
      ) {
        event.preventDefault();
        firstElement.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener(
        "keydown",
        handleKeyDown
      );
    };
  }, [isVisible, onClose]);

  if (!isVisible) return null;

  const actionClass = `
    inline-flex min-h-11 cursor-pointer
    items-center justify-center gap-2
    rounded-xl px-4 py-3
    text-sm font-semibold
    transition-all duration-300
    motion-safe:hover:-translate-y-0.5
    motion-safe:active:scale-95
    focus-visible:outline-2
    focus-visible:outline-offset-2
    focus-visible:outline-[#087F9C]
    disabled:cursor-not-allowed
    disabled:opacity-50
    motion-reduce:transition-none
  `;

  return createPortal(
    <div
      ref={overlayRef}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose?.();
        }
      }}
      className="
        fixed inset-0 z-[100]
        flex items-center justify-center
        bg-[#032F40]/45 p-3
        backdrop-blur-[4px] sm:p-6
      "
    >
      <div
        ref={modalRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="enquiry-details-title"
        className="
          relative flex max-h-[92dvh]
          w-full max-w-2xl flex-col
          overflow-hidden rounded-2xl
          border border-white/60
          bg-white shadow-2xl sm:rounded-3xl
        "
      >
        {/* TOP ACCENT */}
        <div
          aria-hidden="true"
          className="
            h-1 shrink-0
            bg-linear-to-r
            from-[#07566B] via-[#087F9C]
            to-[#C5A047]
          "
        />

        {/* MODAL HEADER */}
        <header
          className="
            flex shrink-0 items-center
            justify-between gap-3
            border-b border-slate-100
            px-4 py-4 sm:px-6 sm:py-5
          "
        >
          <div className="flex min-w-0 items-center gap-3">
            <div
              className="
                flex h-11 w-11 shrink-0
                items-center justify-center
                rounded-xl bg-[#087F9C]/10
                text-[#07566B]
              "
            >
              <MessageSquareText
                size={22}
                aria-hidden="true"
              />
            </div>

            <div className="min-w-0">
              <h2
                id="enquiry-details-title"
                className="
                  text-lg font-bold
                  tracking-tight text-[#032F40]
                  sm:text-xl
                "
              >
                Enquiry Details
              </h2>

              <p className="mt-0.5 text-xs text-slate-500">
                Customer information and message
              </p>
            </div>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close enquiry details"
            className="
              flex h-10 w-10 shrink-0
              cursor-pointer items-center
              justify-center rounded-xl
              bg-slate-100 text-slate-500
              transition-all duration-300
              hover:bg-red-50 hover:text-red-600
              motion-safe:hover:rotate-90
              focus-visible:outline-2
              focus-visible:outline-[#087F9C]
              motion-reduce:transition-none
            "
          >
            <X size={20} aria-hidden="true" />
          </button>
        </header>

        {/* SCROLLABLE CONTENT */}
        <div
          className="
            min-h-0 flex-1 space-y-6
            overflow-y-auto overscroll-contain
            p-4 sm:p-6
          "
        >
          {/* CUSTOMER PROFILE */}
          <div
            className="
              enquiry-detail-item
              flex flex-wrap items-center
              justify-between gap-4
              rounded-2xl border border-[#087F9C]/10
              bg-linear-to-r from-[#087F9C]/10
              to-[#087F9C]/[0.02]
              p-4 sm:p-5
            "
          >
            <div className="flex min-w-0 items-center gap-3">
              <div
                aria-hidden="true"
                className="
                  flex h-14 w-14 shrink-0
                  items-center justify-center
                  rounded-2xl bg-linear-to-br
                  from-[#087F9C] to-[#07566B]
                  text-lg font-bold text-white
                  shadow-md
                "
              >
                {getInitials(enquiry.name)}
              </div>

              <div className="min-w-0">
                <h3
                  className="
                    break-words text-base font-bold
                    text-[#032F40] sm:text-lg
                  "
                >
                  {enquiry.name || "Unknown Customer"}
                </h3>

                <div className="mt-1 flex items-center gap-1.5 text-xs text-slate-500">
                  <UserRound
                    size={13}
                    aria-hidden="true"
                  />

                  Website Enquiry
                </div>
              </div>
            </div>

            {/* CURRENT STATUS */}
            <span
              className={`
                inline-flex items-center gap-1.5
                rounded-full border px-3 py-1.5
                text-xs font-semibold
                ${
                  statusStyles[enquiry.status] ||
                  "bg-slate-100 text-slate-600 border-slate-200"
                }
              `}
            >
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-current"
              />

              {getEnquiryStatusLabel(enquiry.status) ||
                "Unknown"}
            </span>
          </div>

          {/* CONTACT INFORMATION */}
          <section aria-labelledby="enquiry-contact-heading">
            <h3
              id="enquiry-contact-heading"
              className="
                mb-3 text-sm font-bold
                text-[#032F40]
              "
            >
              Contact Information
            </h3>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <InfoCard
                icon={Mail}
                label="Email Address"
                value={enquiry.email}
                href={mailLink}
              />

              <InfoCard
                icon={Phone}
                label="Phone Number"
                value={enquiry.phone}
                href={phoneLink}
              />

              {enquiry.company && (
                <InfoCard
                  icon={Building2}
                  label="Company / Organisation"
                  value={enquiry.company}
                />
              )}

              <InfoCard
                icon={CalendarDays}
                label="Date Received"
                value={date}
              />

              <InfoCard
                icon={Clock3}
                label="Time Received"
                value={time}
              />
            </div>
          </section>

          {/* ENQUIRY MESSAGE */}
          <section
            aria-labelledby="enquiry-message-heading"
            className="enquiry-detail-item"
          >
            <h3
              id="enquiry-message-heading"
              className="
                mb-3 text-sm font-bold
                text-[#032F40]
              "
            >
              Enquiry Information
            </h3>

            <div
              className="
                overflow-hidden rounded-2xl
                border border-slate-200/80
                bg-slate-50/70
              "
            >
              {/* SUBJECT */}
              <div className="border-b border-slate-200/70 p-4">
                <p
                  className="
                    text-[11px] font-semibold
                    uppercase tracking-wider
                    text-slate-500
                  "
                >
                  Subject
                </p>

                <h4
                  className="
                    mt-1.5 break-words
                    text-sm font-semibold
                    leading-relaxed text-[#032F40]
                  "
                >
                  {enquiry.subject || "General Enquiry"}
                </h4>
              </div>

              {/* MESSAGE */}
              <div className="p-4">
                <p
                  className="
                    text-[11px] font-semibold
                    uppercase tracking-wider
                    text-slate-500
                  "
                >
                  Message
                </p>

                <p
                  className="
                    mt-2 whitespace-pre-wrap
                    break-words text-sm
                    leading-7 text-slate-700
                    [overflow-wrap:anywhere]
                  "
                >
                  {enquiry.message ||
                    "No message provided."}
                </p>
              </div>
            </div>
          </section>
        </div>

        {/* FIXED ACTION FOOTER */}
        <footer
          className="
            grid shrink-0 grid-cols-2 gap-2
            border-t border-slate-100
            bg-white p-4
            sm:flex sm:flex-wrap
            sm:items-center sm:justify-end
            sm:gap-3 sm:px-6
          "
        >
          {/* CALL BUTTON */}
          {phoneLink && (
            <a
              href={phoneLink}
              className={`
                ${actionClass}
                border border-emerald-200
                bg-emerald-50 text-emerald-700
                hover:bg-emerald-600 hover:text-white
                hover:border-emerald-600
              `}
            >
              <Phone size={16} aria-hidden="true" />

              Call
            </a>
          )}

          {/* EMAIL BUTTON */}
          {mailLink && (
            <a
              href={mailLink}
              className={`
                ${actionClass}
                border border-blue-200
                bg-blue-50 text-blue-700
                hover:bg-blue-600 hover:text-white
                hover:border-blue-600
              `}
            >
              <Send size={16} aria-hidden="true" />

              Reply
            </a>
          )}

          {/* UPDATE STATUS */}
          {isClosed ? (
            <button
              type="button"
              disabled={!onReopen}
              onClick={() => onReopen?.(enquiry)}
              className={`
                ${actionClass}
                col-span-2
                bg-linear-to-r
                from-[#087F9C] to-[#07566B]
                text-white shadow-sm
                hover:shadow-md
              `}
            >
              <RotateCcw size={16} aria-hidden="true" />

              Reopen Enquiry
            </button>
          ) : (
            <button
              type="button"
              disabled={!onStatusChange}
              onClick={() => onStatusChange?.(enquiry)}
              className={`
                ${actionClass}
                col-span-2
                bg-linear-to-r
                from-[#087F9C] to-[#07566B]
                text-white shadow-sm
                hover:shadow-md
              `}
            >
              <RefreshCw size={16} aria-hidden="true" />

              Update Status
            </button>
          )}
        </footer>
      </div>
    </div>,

    document.body
  );
};

export default EnquiryDetailsModal;