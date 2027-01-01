import {
  useEffect,
  useRef,
  useState,
} from "react";

import { createPortal } from "react-dom";

import {
  X,
  RefreshCw,
  PhoneCall,
  Clock3,
  CircleCheckBig,
  Check,
  RotateCcw,
  LoaderCircle,
  AlertCircle,
  ArrowRight,
  Mail,
} from "lucide-react";

import gsap from "gsap";
import { useGSAP } from "@gsap/react";

import {
  ENQUIRY_STATUS,
  getAllowedEnquiryStatuses,
  getEnquiryStatusLabel,
} from "../../../Data/enquiryWorkflow";

gsap.registerPlugin(useGSAP);

// Status configuration
const statusConfig = {
  [ENQUIRY_STATUS.CONTACTED]: {
    icon: PhoneCall,
    description: "The customer has been contacted.",
    iconStyle: "bg-amber-50 text-amber-600",
    selectedStyle: "border-amber-400 bg-amber-50/60",
    checkStyle: "bg-amber-500",
  },

  [ENQUIRY_STATUS.FOLLOW_UP]: {
    icon: Clock3,
    description: "Further communication is required.",
    iconStyle: "bg-purple-50 text-purple-600",
    selectedStyle: "border-purple-400 bg-purple-50/60",
    checkStyle: "bg-purple-500",
  },

  [ENQUIRY_STATUS.CLOSED]: {
    icon: CircleCheckBig,
    description: "This enquiry has been resolved.",
    iconStyle: "bg-emerald-50 text-emerald-600",
    selectedStyle: "border-emerald-400 bg-emerald-50/60",
    checkStyle: "bg-emerald-500",
  },
};

const badgeStyles = {
  [ENQUIRY_STATUS.NEW]:
    "bg-blue-50 text-blue-700 border-blue-100",

  [ENQUIRY_STATUS.CONTACTED]:
    "bg-amber-50 text-amber-700 border-amber-100",

  [ENQUIRY_STATUS.FOLLOW_UP]:
    "bg-purple-50 text-purple-700 border-purple-100",

  [ENQUIRY_STATUS.CLOSED]:
    "bg-emerald-50 text-emerald-700 border-emerald-100",
};

const EnquiryStatusModal = ({
  isOpen = false,
  enquiry = null,
  onClose,
  onConfirm,
}) => {
  const overlayRef = useRef(null);
  const modalRef = useRef(null);
  const closeButtonRef = useRef(null);
  const submittingRef = useRef(false);

  const [selectedStatus, setSelectedStatus] = useState("");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const isVisible = Boolean(isOpen && enquiry);

  const isReopening =
    enquiry?.status === ENQUIRY_STATUS.CLOSED;

  // Available status options
  const allowedStatuses = enquiry
    ? getAllowedEnquiryStatuses(enquiry.status)
        .map((item) =>
          typeof item === "string" ? item : item.value
        )
        .filter(
          (status) =>
            status !== ENQUIRY_STATUS.NEW &&
            status !== enquiry.status &&
            statusConfig[status]
        )
    : [];

  // Reset modal whenever opened
  useEffect(() => {
    if (!isVisible) return;

    setSelectedStatus(
      isReopening ? ENQUIRY_STATUS.FOLLOW_UP : ""
    );

    setError("");
    setSaving(false);
    submittingRef.current = false;
  }, [isVisible, enquiry?.id, isReopening]);

  // GSAP entrance animation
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
              y: 25,
              scale: 0.95,
              duration: 0.4,
              clearProps: "opacity,transform",
            },
            "-=0.1"
          );

          const options =
            modalRef.current.querySelectorAll(
              ".enquiry-status-option"
            );

          if (options.length) {
            timeline.from(
              options,
              {
                opacity: 0,
                y: 10,
                duration: 0.3,
                stagger: 0.07,
                clearProps: "opacity,transform",
              },
              "-=0.2"
            );
          }
        }
      );

      return () => mm.revert();
    },
    {
      scope: overlayRef,
      dependencies: [isVisible, enquiry?.id],
      revertOnUpdate: true,
    }
  );

  // Lock background scrolling
  useEffect(() => {
    if (!isVisible) return;

    const previousOverflow =
      document.body.style.overflow;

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

  // Escape key and keyboard focus
  useEffect(() => {
    if (!isVisible) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        event.preventDefault();

        if (!submittingRef.current) {
          onClose?.();
        }

        return;
      }

      if (event.key !== "Tab") return;

      const elements =
        modalRef.current?.querySelectorAll(
          'button:not([disabled]), input:not([disabled]), [tabindex="0"]'
        );

      if (!elements?.length) {
        event.preventDefault();
        modalRef.current?.focus();
        return;
      }

      const first = elements[0];
      const last = elements[elements.length - 1];

      if (
        event.shiftKey &&
        document.activeElement === first
      ) {
        event.preventDefault();
        last.focus();
      } else if (
        !event.shiftKey &&
        document.activeElement === last
      ) {
        event.preventDefault();
        first.focus();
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

  // Handle status selection
  const handleSelect = (status) => {
    if (saving) return;

    setSelectedStatus(status);
    setError("");
  };

  // Submit status update
  const handleSubmit = async (event) => {
    event.preventDefault();

    if (
      submittingRef.current ||
      !enquiry ||
      !onConfirm
    ) {
      return;
    }

    const nextStatus = isReopening
      ? ENQUIRY_STATUS.FOLLOW_UP
      : selectedStatus;

    if (!nextStatus) {
      setError("Please select an enquiry status.");
      return;
    }

    if (
      !isReopening &&
      !allowedStatuses.includes(nextStatus)
    ) {
      setError("This status change is unavailable.");
      return;
    }

    submittingRef.current = true;
    setSaving(true);
    setError("");

    try {
      await onConfirm(enquiry.id, nextStatus);
    } catch (err) {
      setError(
        err?.message ||
          "Unable to update enquiry status. Please try again."
      );
    } finally {
      submittingRef.current = false;
      setSaving(false);
    }
  };

  if (!isVisible) return null;

  return createPortal(
    <div
      ref={overlayRef}
      onClick={(event) => {
        if (
          event.target === event.currentTarget &&
          !submittingRef.current
        ) {
          onClose?.();
        }
      }}
      className="
        fixed inset-0 z-[110]
        flex items-center justify-center
        bg-[#032F40]/45 p-3
        backdrop-blur-[4px] sm:p-6
      "
    >
      <form
        ref={modalRef}
        onSubmit={handleSubmit}
        role="dialog"
        aria-modal="true"
        aria-labelledby="enquiry-status-title"
        aria-busy={saving}
        tabIndex={-1}
        className="
          relative flex max-h-[92dvh]
          w-full max-w-lg flex-col
          overflow-hidden rounded-2xl
          bg-white shadow-2xl
          outline-none sm:rounded-3xl
        "
      >
        {/* TOP ACCENT */}
        <div
          aria-hidden="true"
          className="
            h-1 shrink-0 bg-linear-to-r
            from-[#07566B] via-[#087F9C]
            to-[#C5A047]
          "
        />

        {/* HEADER */}
        <header
          className="
            flex shrink-0 items-center
            justify-between gap-3
            border-b border-slate-100
            p-4 sm:p-6
          "
        >
          <div className="flex items-center gap-3">
            <div
              className="
                flex h-11 w-11 shrink-0
                items-center justify-center
                rounded-xl bg-[#087F9C]/10
                text-[#07566B]
              "
            >
              {isReopening ? (
                <RotateCcw size={22} />
              ) : (
                <RefreshCw size={22} />
              )}
            </div>

            <div>
              <h2
                id="enquiry-status-title"
                className="
                  text-base font-bold
                  text-[#032F40] sm:text-lg
                "
              >
                {isReopening
                  ? "Reopen Enquiry"
                  : "Update Enquiry Status"}
              </h2>

              <p className="mt-1 text-xs text-slate-500">
                {isReopening
                  ? "Resume customer communication"
                  : "Manage enquiry progress"}
              </p>
            </div>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            disabled={saving}
            onClick={onClose}
            aria-label="Close status modal"
            className="
              flex h-10 w-10 shrink-0
              cursor-pointer items-center
              justify-center rounded-xl
              bg-slate-100 text-slate-500
              transition-all duration-300
              hover:bg-red-50 hover:text-red-600
              motion-safe:hover:rotate-90
              disabled:cursor-not-allowed
              disabled:opacity-50
              focus-visible:outline-2
              focus-visible:outline-[#087F9C]
              motion-reduce:transition-none
            "
          >
            <X size={20} />
          </button>
        </header>

        {/* SCROLLABLE CONTENT */}
        <div
          className="
            min-h-0 flex-1 space-y-5
            overflow-y-auto overscroll-contain
            p-4 sm:p-6
          "
        >
          {/* CUSTOMER INFORMATION */}
          <div
            className="
              rounded-2xl border border-[#087F9C]/10
              bg-[#087F9C]/5 p-4
            "
          >
            <div className="flex items-start gap-3">
              <div
                className="
                  flex h-10 w-10 shrink-0
                  items-center justify-center
                  rounded-xl bg-white
                  text-[#087F9C] shadow-sm
                "
              >
                <Mail size={19} />
              </div>

              <div className="min-w-0">
                <h3 className="break-words text-sm font-bold text-[#032F40]">
                  {enquiry.name || "Unknown Customer"}
                </h3>

                <p className="mt-1 break-words text-xs leading-relaxed text-slate-500">
                  {enquiry.subject || "General Enquiry"}
                </p>
              </div>
            </div>

            <div
              className="
                mt-4 flex flex-wrap items-center
                justify-between gap-2
                border-t border-[#087F9C]/10 pt-3
              "
            >
              <span className="text-xs font-medium text-slate-500">
                Current Status
              </span>

              <span
                className={`
                  inline-flex items-center gap-1.5
                  rounded-full border px-3 py-1.5
                  text-xs font-semibold
                  ${
                    badgeStyles[enquiry.status] ||
                    "bg-slate-100 text-slate-600"
                  }
                `}
              >
                <span className="h-1.5 w-1.5 rounded-full bg-current" />

                {getEnquiryStatusLabel(enquiry.status)}
              </span>
            </div>
          </div>

          {/* REOPEN CONFIRMATION */}
          {isReopening ? (
            <div
              className="
                enquiry-status-option
                rounded-2xl border border-purple-100
                bg-purple-50/60 p-5
              "
            >
              <div className="flex items-center gap-3">
                <RotateCcw
                  size={21}
                  className="shrink-0 text-purple-600"
                />

                <h3 className="text-sm font-bold text-purple-800">
                  Reopen this enquiry?
                </h3>
              </div>

              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                This enquiry will move back to Follow Up
                so that further communication can continue.
              </p>

              <div className="mt-4 flex flex-wrap items-center gap-3">
                <span className="rounded-full bg-emerald-100 px-3 py-1.5 text-xs font-semibold text-emerald-700">
                  Closed
                </span>

                <ArrowRight
                  size={17}
                  className="text-slate-400"
                />

                <span className="rounded-full bg-purple-100 px-3 py-1.5 text-xs font-semibold text-purple-700">
                  Follow Up
                </span>
              </div>
            </div>
          ) : (
            // STATUS OPTIONS
            <fieldset disabled={saving}>
              <legend className="mb-3 text-sm font-bold text-[#032F40]">
                Select New Status
              </legend>

              <div className="space-y-3">
                {allowedStatuses.map((status) => {
                  const config = statusConfig[status];
                  const Icon = config.icon;

                  const isSelected =
                    selectedStatus === status;

                  return (
                    <label
                      key={status}
                      className={`
                        enquiry-status-option group
                        relative flex cursor-pointer
                        items-center gap-3
                        rounded-2xl border p-3.5
                        transition-all duration-300
                        focus-within:ring-2
                        focus-within:ring-[#087F9C]/25
                        motion-reduce:transition-none
                        ${
                          isSelected
                            ? config.selectedStyle
                            : "border-slate-200 bg-white hover:border-[#087F9C]/30 hover:bg-slate-50"
                        }
                      `}
                    >
                      <input
                        type="radio"
                        name="enquiry-status"
                        value={status}
                        checked={isSelected}
                        onChange={() =>
                          handleSelect(status)
                        }
                        className="sr-only"
                      />

                      <div
                        className={`
                          flex h-11 w-11 shrink-0
                          items-center justify-center
                          rounded-xl
                          transition-transform duration-300
                          motion-safe:group-hover:scale-110
                          ${config.iconStyle}
                        `}
                      >
                        <Icon size={20} />
                      </div>

                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-semibold text-[#032F40]">
                          {getEnquiryStatusLabel(status)}
                        </p>

                        <p className="mt-1 text-xs leading-relaxed text-slate-500">
                          {config.description}
                        </p>
                      </div>

                      <div
                        aria-hidden="true"
                        className={`
                          flex h-5 w-5 shrink-0
                          items-center justify-center
                          rounded-full transition-all
                          duration-300
                          ${
                            isSelected
                              ? config.checkStyle
                              : "border-2 border-slate-300"
                          }
                        `}
                      >
                        {isSelected && (
                          <Check
                            size={13}
                            strokeWidth={3}
                            className="text-white"
                          />
                        )}
                      </div>
                    </label>
                  );
                })}

                {!allowedStatuses.length && (
                  <p className="text-sm text-slate-500">
                    No status changes are available.
                  </p>
                )}
              </div>
            </fieldset>
          )}

          {/* CLOSING INFORMATION */}
          {selectedStatus === ENQUIRY_STATUS.CLOSED && (
            <div
              className="
                flex items-start gap-3
                rounded-xl border border-emerald-100
                bg-emerald-50 p-3.5
              "
            >
              <CircleCheckBig
                size={18}
                className="mt-0.5 shrink-0 text-emerald-600"
              />

              <p className="text-xs leading-relaxed text-emerald-800">
                This enquiry will be marked as completed.
                You can reopen it later if further
                communication is required.
              </p>
            </div>
          )}

          {/* ERROR MESSAGE */}
          {error && (
            <div
              role="alert"
              className="
                flex items-start gap-2
                rounded-xl border border-red-100
                bg-red-50 p-3.5 text-red-700
              "
            >
              <AlertCircle
                size={18}
                className="shrink-0"
              />

              <p className="text-sm">{error}</p>
            </div>
          )}
        </div>

        {/* FOOTER */}
        <footer
          className="
            flex shrink-0 items-center
            justify-end gap-3
            border-t border-slate-100
            bg-white p-4 sm:px-6 sm:py-5
          "
        >
          <button
            type="button"
            disabled={saving}
            onClick={onClose}
            className="
              min-h-11 cursor-pointer
              rounded-xl border border-slate-200
              bg-white px-4 py-3
              text-sm font-semibold text-slate-600
              transition-colors duration-300
              hover:bg-slate-100
              disabled:cursor-not-allowed
              disabled:opacity-50
              focus-visible:outline-2
              focus-visible:outline-[#087F9C]
            "
          >
            Cancel
          </button>

          <button
            type="submit"
            disabled={
              saving ||
              !selectedStatus ||
              !onConfirm
            }
            className="
              inline-flex min-h-11 cursor-pointer
              items-center justify-center gap-2
              rounded-xl bg-linear-to-r
              from-[#087F9C] to-[#07566B]
              px-5 py-3 text-sm font-semibold
              text-white shadow-sm
              transition-all duration-300
              enabled:hover:shadow-lg
              motion-safe:enabled:hover:-translate-y-0.5
              disabled:cursor-not-allowed
              disabled:opacity-50
              focus-visible:outline-2
              focus-visible:outline-offset-2
              focus-visible:outline-[#087F9C]
              motion-reduce:transition-none
            "
          >
            {saving ? (
              <>
                <LoaderCircle
                  size={17}
                  className="motion-safe:animate-spin"
                />

                Saving...
              </>
            ) : (
              <>
                {isReopening ? (
                  <RotateCcw size={17} />
                ) : (
                  <Check size={17} />
                )}

                {isReopening
                  ? "Reopen"
                  : "Update Status"}
              </>
            )}
          </button>
        </footer>
      </form>
    </div>,
    document.body
  );
};

export default EnquiryStatusModal;