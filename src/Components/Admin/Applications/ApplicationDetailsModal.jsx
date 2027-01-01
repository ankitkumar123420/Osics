import { useEffect, useRef } from "react";

import {
  X,
  UserRound,
  Mail,
  Phone,
  BriefcaseBusiness,
  CalendarDays,
  Clock3,
  FileText,
  ExternalLink,
  MessageSquare,
  Pencil,
  RotateCcw,
  Trash2,
} from "lucide-react";

import gsap from "gsap";
import { getAllowedStatuses, canReviewAgain, canDeleteApplication } from "../../../Data/applicationWorkflow";

const statusConfig = {
  new: "bg-blue-50 text-blue-700",
  shortlisted: "bg-amber-50 text-amber-700",
  rejected: "bg-red-50 text-red-700",
  hired: "bg-emerald-50 text-emerald-700",
};

const formatDate = (date) => {
  if (!date) return "—";

  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) return "—";

  return new Intl.DateTimeFormat("en-IN", {
    day: "2-digit",
    month: "long",
    year: "numeric",
    timeZone: "Asia/Kolkata",
  }).format(parsedDate);
};

// Allow only valid HTTP and HTTPS resume links
const getSafeResumeLink = (link) => {
  if (!link) return null;

  try {
    const url = new URL(link);

    return ["http:", "https:"].includes(url.protocol)
      ? url.href
      : null;
  } catch {
    return null;
  }
};

// Reusable information field
const DetailItem = ({ icon: Icon, label, value }) => {
  return (
    <div className="flex min-w-0 items-start gap-3">
      <div
        className="
          flex h-10 w-10 shrink-0 items-center
          justify-center rounded-xl
          bg-[#087F9C]/10 text-[#07566B]
        "
      >
        <Icon size={18} aria-hidden="true" />
      </div>

      <div className="min-w-0">
        <p className="text-xs font-medium text-slate-500">
          {label}
        </p>

        <p className="mt-1 break-words text-sm font-semibold text-slate-800">
          {value || "—"}
        </p>
      </div>
    </div>
  );
};

const ApplicationDetailsModal = ({
  application,
  onClose,
  onUpdateStatus,
  onDelete,
}) => {
  const dialogRef = useRef(null);
  const contentRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;

    if (!dialog || !application) return;

    if (!dialog.open) {
      dialog.showModal();
    }

    const context = gsap.context(() => {
      if (
        window.matchMedia(
          "(prefers-reduced-motion: reduce)"
        ).matches
      ) {
        return;
      }

      gsap.fromTo(
        contentRef.current,
        {
          opacity: 0,
          scale: 0.96,
          y: 20,
        },
        {
          opacity: 1,
          scale: 1,
          y: 0,
          duration: 0.4,
          ease: "power3.out",
        }
      );
    }, dialog);

    return () => {
      context.revert();

      if (dialog.open) {
        dialog.close();
      }
    };
  }, [application]);

  if (!application) return null;

  const status = String(
    application.status || "unknown"
  ).toLowerCase();

  const canEdit = getAllowedStatuses(status).length > 0 && !canReviewAgain(status);
  const resumeLink = getSafeResumeLink(
    application.resumeLink
  );

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="application-details-title"
      onCancel={(event) => {
        event.preventDefault();
        onClose?.();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose?.();
        }
      }}
      className="
        fixed inset-0 m-auto
        max-h-[calc(100dvh-2rem)]
        w-[calc(100%-2rem)] max-w-[720px]
        overflow-y-auto rounded-2xl
        border-0 bg-transparent p-0
        backdrop:bg-[#032F40]/45
        backdrop:backdrop-blur-sm
      "
    >
      <div
        ref={contentRef}
        className="overflow-hidden rounded-2xl bg-white shadow-2xl"
      >
        {/* MODAL HEADER */}
        <header
          className="
            relative border-b border-[#087F9C]/10
            bg-linear-to-br from-white to-[#E5F4F7]
            p-5 pr-14 sm:p-6 sm:pr-16
          "
        >
          <button
            type="button"
            autoFocus
            onClick={onClose}
            aria-label="Close application details"
            className="
              absolute right-4 top-4
              flex h-9 w-9 cursor-pointer
              items-center justify-center
              rounded-xl text-slate-500
              transition-colors
              hover:bg-white hover:text-slate-800
              focus-visible:outline-2
              focus-visible:outline-[#087F9C]
            "
          >
            <X size={21} aria-hidden="true" />
          </button>

          <div className="flex items-center gap-4">
            <div
              className="
                flex h-16 w-16 shrink-0
                items-center justify-center
                rounded-2xl
                bg-linear-to-br
                from-[#087F9C] to-[#07566B]
                text-white shadow-md
              "
            >
              <UserRound
                size={30}
                strokeWidth={1.7}
                aria-hidden="true"
              />
            </div>

            <div className="min-w-0">
              <p className="text-xs font-semibold text-[#087F9C]">
                Applicant Details
              </p>

              <h2
                id="application-details-title"
                className="
                  mt-1 break-words text-xl
                  font-bold text-[#032F40]
                  sm:text-2xl
                "
              >
                {application.fullName || "Unnamed Applicant"}
              </h2>

              <span
                className={`
                  mt-2 inline-flex rounded-full
                  px-3 py-1 text-xs font-semibold
                  capitalize
                  ${
                    statusConfig[status] ||
                    "bg-slate-100 text-slate-600"
                  }
                `}
              >
                {status}
              </span>
            </div>
          </div>
        </header>

        {/* MODAL BODY */}
        <div className="space-y-6 p-5 sm:p-6">
          {/* PERSONAL INFORMATION */}
          <section aria-labelledby="personal-information">
            <h3
              id="personal-information"
              className="
                mb-4 flex items-center gap-2
                text-base font-bold text-[#032F40]
              "
            >
              <UserRound
                size={19}
                className="text-[#C5A047]"
                aria-hidden="true"
              />

              Personal Information
            </h3>

            <div
              className="
                grid grid-cols-1 gap-5
                rounded-xl border border-slate-100
                bg-slate-50/70 p-4
                sm:grid-cols-2
              "
            >
              <DetailItem
                icon={UserRound}
                label="Full Name"
                value={application.fullName}
              />

              <DetailItem
                icon={Mail}
                label="Email Address"
                value={application.email}
              />

              <DetailItem
                icon={Phone}
                label="Phone Number"
                value={application.phone}
              />

              <DetailItem
                icon={CalendarDays}
                label="Applied On"
                value={formatDate(application.createdAt)}
              />
            </div>
          </section>

          {/* PROFESSIONAL INFORMATION */}
          <section aria-labelledby="professional-information">
            <h3
              id="professional-information"
              className="
                mb-4 flex items-center gap-2
                text-base font-bold text-[#032F40]
              "
            >
              <BriefcaseBusiness
                size={19}
                className="text-[#C5A047]"
                aria-hidden="true"
              />

              Professional Information
            </h3>

            <div
              className="
                grid grid-cols-1 gap-5
                rounded-xl border border-slate-100
                bg-slate-50/70 p-4
                sm:grid-cols-2
              "
            >
              <DetailItem
                icon={BriefcaseBusiness}
                label="Applied Position"
                value={application.position}
              />

              <DetailItem
                icon={Clock3}
                label="Work Experience"
                value={application.experience}
              />
            </div>
          </section>

          {/* RESUME */}
          <section aria-labelledby="applicant-resume">
            <h3
              id="applicant-resume"
              className="
                mb-4 flex items-center gap-2
                text-base font-bold text-[#032F40]
              "
            >
              <FileText
                size={19}
                className="text-[#C5A047]"
                aria-hidden="true"
              />

              Resume / CV
            </h3>

            <div
              className="
                flex flex-wrap items-center
                justify-between gap-4
                rounded-xl border border-slate-200
                bg-slate-50/70 p-4
              "
            >
              <div className="flex min-w-0 items-center gap-3">
                <div
                  className="
                    flex h-12 w-12 shrink-0
                    items-center justify-center
                    rounded-xl bg-[#087F9C]/10
                    text-[#07566B]
                  "
                >
                  <FileText size={23} aria-hidden="true" />
                </div>

                <div>
                  <p className="text-sm font-semibold text-slate-800">
                    Applicant Resume
                  </p>

                  <p className="mt-1 text-xs text-slate-500">
                    {resumeLink
                      ? "Resume link available"
                      : "No valid resume link provided"}
                  </p>
                </div>
              </div>

              {resumeLink && (
                <a
                  href={resumeLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="
                    inline-flex items-center
                    justify-center gap-2
                    rounded-lg bg-[#087F9C]/10
                    px-4 py-2.5 text-xs font-semibold
                    text-[#07566B]
                    transition-colors
                    hover:bg-[#087F9C]
                    hover:text-white
                    focus-visible:outline-2
                    focus-visible:outline-[#087F9C]
                  "
                >
                  View Resume

                  <ExternalLink
                    size={15}
                    aria-hidden="true"
                  />
                </a>
              )}
            </div>
          </section>

          {/* COVER MESSAGE */}
          <section aria-labelledby="applicant-message">
            <h3
              id="applicant-message"
              className="
                mb-4 flex items-center gap-2
                text-base font-bold text-[#032F40]
              "
            >
              <MessageSquare
                size={19}
                className="text-[#C5A047]"
                aria-hidden="true"
              />

              Cover Message
            </h3>

            <div
              className="
                max-h-56 overflow-y-auto
                whitespace-pre-wrap break-words
                rounded-xl border border-slate-100
                bg-slate-50/70 p-4
                text-sm leading-relaxed text-slate-600
              "
            >
              {application.message?.trim() ||
                "No additional message provided by the applicant."}
            </div>
          </section>
        </div>

        {/* MODAL FOOTER */}
        <footer
          className="
            flex flex-wrap items-center
            justify-end gap-3
            border-t border-slate-100
            bg-slate-50/70 p-5 sm:px-6
          "
        >
          <button
            type="button"
            onClick={onClose}
            className="
              cursor-pointer rounded-xl
              border border-slate-200
              bg-white px-5 py-2.5
              text-sm font-semibold text-slate-600
              transition-colors hover:bg-slate-100
              focus-visible:outline-2
              focus-visible:outline-[#087F9C]
            "
          >
            Close
          </button>

          {canEdit && (
          <button
            type="button"
            disabled={!onUpdateStatus}
            onClick={() => onUpdateStatus?.(application)}
            className="
              inline-flex cursor-pointer
              items-center justify-center gap-2
              rounded-xl bg-linear-to-r
              from-[#087F9C] to-[#07566B]
              px-5 py-2.5 text-sm font-semibold
              text-white shadow-sm
              transition-shadow hover:shadow-md
              disabled:cursor-not-allowed
              disabled:opacity-50
              focus-visible:outline-2
              focus-visible:outline-offset-2
              focus-visible:outline-[#087F9C]
            "
          >
            <Pencil size={16} aria-hidden="true" />

            Update Status
          </button>
          )}
          {canReviewAgain(status) && (
          <button
            type="button"
            disabled={!onUpdateStatus}
            onClick={() => onUpdateStatus?.(application)}
            className="
              inline-flex cursor-pointer
              items-center justify-center gap-2
              rounded-xl bg-linear-to-r
              from-[#087F9C] to-[#07566B]
              px-5 py-2.5 text-sm font-semibold
              text-white shadow-sm
              transition-shadow hover:shadow-md
              disabled:cursor-not-allowed
              disabled:opacity-50
              focus-visible:outline-2
              focus-visible:outline-offset-2
              focus-visible:outline-[#087F9C]
            "
          >
            <RotateCcw size={16} aria-hidden="true" />

            Review Again
          </button>
          )}
          {canDeleteApplication(status) && (
            <button type="button" disabled={!onDelete} onClick={() => onDelete?.(application)} className="inline-flex items-center gap-2 rounded-xl bg-red-50 px-5 py-2.5 text-sm font-semibold text-red-700 hover:bg-red-100 disabled:opacity-50 disabled:cursor-not-allowed focus-visible:outline-2 focus-visible:outline-red-600">
              <Trash2 size={16} aria-hidden="true" /> Delete Application
            </button>
          )}
        </footer>
      </div>
    </dialog>
  );
};

export default ApplicationDetailsModal;