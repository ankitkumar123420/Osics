import { useEffect, useRef, useState } from "react";

import {
  X,
  UserRound,
  RotateCcw,
  UserRoundCheck,
  UserRoundX,
  BadgeCheck,
  Pencil,
  Check,
  LoaderCircle,
  AlertCircle,
} from "lucide-react";

import gsap from "gsap";
import { getAllowedStatuses, canReviewAgain, canUpdateApplicationStatus } from "../../../Data/applicationWorkflow";

const statusOptions = [
  {
    value: "new",
    label: "Review Again",
    description: "Return this rejected application to the New queue",
    icon: RotateCcw,
    color: "text-blue-700",
    background: "bg-blue-50",
  },
  {
    value: "shortlisted",
    label: "Shortlisted",
    description: "Selected for further evaluation",
    icon: UserRoundCheck,
    color: "text-amber-700",
    background: "bg-amber-50",
  },
  {
    value: "rejected",
    label: "Rejected",
    description: "Candidate not selected",
    icon: UserRoundX,
    color: "text-red-700",
    background: "bg-red-50",
  },
  {
    value: "hired",
    label: "Hired",
    description: "Candidate successfully recruited",
    icon: BadgeCheck,
    color: "text-emerald-700",
    background: "bg-emerald-50",
  },
];

const ApplicationStatusModal = ({
  application,
  onClose,
  onConfirm,
}) => {
  const dialogRef = useRef(null);
  const contentRef = useRef(null);
  const submittingRef = useRef(false);

  const currentStatus = String(
    application?.status || "unknown"
  ).toLowerCase();

  const reviewAgain = canReviewAgain(currentStatus);
  const allowedOptions = statusOptions.filter((option) =>
    getAllowedStatuses(currentStatus).includes(option.value)
  );
  const [selectedStatus, setSelectedStatus] = useState(
    reviewAgain ? "new" : ""
  );

  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const hasChanged = selectedStatus !== currentStatus;

  const isValidStatus = canUpdateApplicationStatus(currentStatus, selectedStatus);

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
          y: 18,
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

  const handleClose = () => {
    if (!submittingRef.current) {
      onClose?.();
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (
      !hasChanged ||
      !isValidStatus ||
      submittingRef.current
    ) {
      return;
    }

    setError("");

    if (!onConfirm) {
      setError("Application status API is not connected yet.");
      return;
    }

    submittingRef.current = true;
    setSaving(true);

    try {
      await onConfirm(application.id, selectedStatus);

      onClose?.();
    } catch (err) {
      setError(
        err?.message || "Unable to update application status."
      );
    } finally {
      submittingRef.current = false;
      setSaving(false);
    }
  };

  if (!application) return null;

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="application-status-title"
      aria-describedby="application-status-description"
      onCancel={(event) => {
        event.preventDefault();
        handleClose();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          handleClose();
        }
      }}
      className="
        fixed inset-0 m-auto
        max-h-[calc(100dvh-2rem)]
        w-[calc(100%-2rem)] max-w-[500px]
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
            onClick={handleClose}
            disabled={saving}
            aria-label="Close status modal"
            className="
              absolute right-4 top-4
              flex h-9 w-9 cursor-pointer
              items-center justify-center rounded-xl
              text-slate-500 transition-colors
              hover:bg-white hover:text-slate-800
              disabled:cursor-not-allowed disabled:opacity-50
              focus-visible:outline-2
              focus-visible:outline-[#087F9C]
            "
          >
            <X size={21} aria-hidden="true" />
          </button>

          <div className="flex items-center gap-3">
            <div
              className="
                flex h-12 w-12 shrink-0
                items-center justify-center rounded-xl
                bg-[#087F9C]/10 text-[#07566B]
              "
            >
              <Pencil size={23} aria-hidden="true" />
            </div>

            <div>
              <h2
                id="application-status-title"
                className="text-xl font-bold text-[#032F40]"
              >
                {reviewAgain ? "Review Again" : "Update Status"}
              </h2>

              <p
                id="application-status-description"
                className="mt-1 text-xs text-slate-500"
              >
                {reviewAgain ? "Confirm that you want to reconsider this candidate." : "Update the candidate's recruitment progress."}
              </p>
            </div>
          </div>
        </header>

        <form onSubmit={handleSubmit}>
          <div className="space-y-5 p-5 sm:p-6">
            {/* SELECTED APPLICANT */}
            <div
              className="
                flex items-center gap-3 rounded-xl
                border border-slate-200 bg-slate-50 p-3
              "
            >
              <div
                className="
                  flex h-11 w-11 shrink-0
                  items-center justify-center rounded-full
                  bg-[#087F9C]/10 text-[#07566B]
                "
              >
                <UserRound size={22} aria-hidden="true" />
              </div>

              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-bold text-slate-800">
                  {application.fullName || "Unnamed Applicant"}
                </p>

                <p className="mt-1 truncate text-xs text-slate-500">
                  {application.position || "Position unavailable"}
                </p>
              </div>

              <div className="shrink-0 text-right">
                <p className="text-[10px] text-slate-500">
                  Current Status
                </p>

                <p className="mt-1 text-xs font-semibold capitalize text-[#07566B]">
                  {currentStatus}
                </p>
              </div>
            </div>

            {/* STATUS OPTIONS */}
            <fieldset disabled={saving} className="space-y-2">
              <legend className="mb-3 text-sm font-bold text-[#032F40]">
                {reviewAgain ? "Confirm reconsideration" : "Select Next Status"}
              </legend>

              {allowedOptions.length === 0 && (
                <p className="text-sm text-slate-500">No further status changes are available.</p>
              )}
              {allowedOptions.map((status) => {
                const Icon = status.icon;

                const isSelected =
                  selectedStatus === status.value;

                return (
                  <label
                    key={status.value}
                    className={`
                      flex cursor-pointer items-center
                      gap-3 rounded-xl border p-3
                      transition-colors duration-200
                      focus-within:ring-2
                      focus-within:ring-[#087F9C]/30
                      ${
                        isSelected
                          ? "border-[#087F9C] bg-[#087F9C]/5"
                          : "border-slate-200 hover:border-[#087F9C]/30 hover:bg-slate-50"
                      }
                      ${saving ? "cursor-not-allowed opacity-70" : ""}
                    `}
                  >
                    <input
                      type="radio"
                      name="application-status"
                      value={status.value}
                      checked={isSelected}
                      onChange={() => {
                        setSelectedStatus(status.value);
                        setError("");
                      }}
                      className="sr-only"
                    />

                    <div
                      className={`
                        flex h-10 w-10 shrink-0
                        items-center justify-center
                        rounded-xl
                        ${status.background}
                        ${status.color}
                      `}
                    >
                      <Icon size={20} aria-hidden="true" />
                    </div>

                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-semibold text-slate-800">
                        {status.label}
                      </p>

                      <p className="mt-0.5 text-xs text-slate-500">
                        {status.description}
                      </p>
                    </div>

                    <div
                      aria-hidden="true"
                      className={`
                        flex h-5 w-5 shrink-0
                        items-center justify-center
                        rounded-full border
                        ${
                          isSelected
                            ? "border-[#087F9C] bg-[#087F9C] text-white"
                            : "border-slate-300 bg-white"
                        }
                      `}
                    >
                      {isSelected && <Check size={13} />}
                    </div>
                  </label>
                );
              })}
            </fieldset>

            {/* ERROR MESSAGE */}
            {error && (
              <div
                role="alert"
                className="
                  flex items-start gap-2 rounded-xl
                  border border-red-200 bg-red-50
                  p-3 text-xs leading-relaxed text-red-700
                "
              >
                <AlertCircle
                  size={17}
                  className="shrink-0"
                  aria-hidden="true"
                />

                {error}
              </div>
            )}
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
              onClick={handleClose}
              disabled={saving}
              className="
                cursor-pointer rounded-xl
                border border-slate-200 bg-white
                px-5 py-2.5 text-sm font-semibold
                text-slate-600 transition-colors
                hover:bg-slate-100
                disabled:cursor-not-allowed disabled:opacity-50
                focus-visible:outline-2
                focus-visible:outline-[#087F9C]
              "
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={saving || !hasChanged || !isValidStatus}
              aria-busy={saving}
              className="
                inline-flex cursor-pointer
                items-center justify-center gap-2
                rounded-xl bg-linear-to-r
                from-[#087F9C] to-[#07566B]
                px-5 py-2.5 text-sm font-semibold
                text-white shadow-sm
                transition-shadow hover:shadow-md
                disabled:cursor-not-allowed disabled:opacity-50
                focus-visible:outline-2
                focus-visible:outline-offset-2
                focus-visible:outline-[#087F9C]
              "
            >
              {saving ? (
                <LoaderCircle
                  size={17}
                  className="motion-safe:animate-spin"
                  aria-hidden="true"
                />
              ) : (
                <Check size={17} aria-hidden="true" />
              )}

              {saving ? "Updating..." : reviewAgain ? "Review Again" : "Update Status"}
            </button>
          </footer>
        </form>
      </div>
    </dialog>
  );
};

export default ApplicationStatusModal;