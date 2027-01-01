import { useEffect, useRef, useState } from "react";

import {
  X,
  Trash2,
  UserRound,
  AlertTriangle,
  AlertCircle,
  LoaderCircle,
} from "lucide-react";

import gsap from "gsap";

import {
  canDeleteApplication,
} from "../../../Data/applicationWorkflow";

const DeleteApplicationModal = ({
  application,
  onClose,
  onConfirm,
}) => {
  const dialogRef = useRef(null);
  const contentRef = useRef(null);
  const deletingRef = useRef(false);

  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState("");

  const allowedToDelete = canDeleteApplication(
    application?.status
  );

  // MODAL OPENING ANIMATION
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
          scale: 0.95,
          y: 15,
        },
        {
          opacity: 1,
          scale: 1,
          y: 0,
          duration: 0.35,
          ease: "power3.out",
          clearProps: "transform,opacity",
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

  // CLOSE MODAL
  const handleClose = () => {
    if (!deletingRef.current) {
      onClose?.();
    }
  };

  // DELETE APPLICATION
  const handleDelete = async () => {
    if (deletingRef.current) return;

    setError("");

    if (!allowedToDelete) {
      setError(
        "Only rejected applications can be deleted."
      );

      return;
    }

    if (!onConfirm) {
      setError(
        "Application deletion API is not connected yet."
      );

      return;
    }

    deletingRef.current = true;
    setDeleting(true);

    try {
      await onConfirm(application.id);

      onClose?.();
    } catch (err) {
      setError(
        err?.message ||
          "Unable to delete application. Please try again."
      );
    } finally {
      deletingRef.current = false;
      setDeleting(false);
    }
  };

  if (!application) return null;

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="delete-application-title"
      aria-describedby="delete-application-description"
      aria-busy={deleting}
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
        w-[calc(100%-2rem)] max-w-[460px]
        overflow-y-auto rounded-2xl
        border-0 bg-transparent p-0
        backdrop:bg-[#032F40]/45
        backdrop:backdrop-blur-sm
      "
    >
      <div
        ref={contentRef}
        className="
          relative overflow-hidden rounded-2xl
          bg-white p-5 shadow-2xl sm:p-7
        "
      >
        {/* CLOSE BUTTON */}
        <button
          type="button"
          onClick={handleClose}
          disabled={deleting}
          aria-label="Close deletion confirmation"
          className="
            absolute right-4 top-4
            flex h-9 w-9 cursor-pointer
            items-center justify-center rounded-xl
            text-slate-400 transition-colors
            hover:bg-slate-100 hover:text-slate-700
            disabled:cursor-not-allowed
            disabled:opacity-50
            focus-visible:outline-2
            focus-visible:outline-[#087F9C]
          "
        >
          <X size={21} aria-hidden="true" />
        </button>

        {/* DELETE ICON */}
        <div
          className="
            flex h-14 w-14 items-center
            justify-center rounded-2xl
            bg-red-50 text-red-600
          "
        >
          <Trash2
            size={27}
            strokeWidth={1.8}
            aria-hidden="true"
          />
        </div>

        {/* MODAL HEADING */}
        <h2
          id="delete-application-title"
          className="
            mt-5 text-xl font-bold
            tracking-tight text-[#032F40]
          "
        >
          Delete Application?
        </h2>

        <p
          id="delete-application-description"
          className="
            mt-2 text-sm leading-relaxed
            text-slate-500
          "
        >
          Are you sure you want to delete this job
          application from the recruitment records?
        </p>

        {/* APPLICANT INFORMATION */}
        <div
          className="
            mt-5 rounded-xl border border-slate-200
            bg-slate-50/80 p-4
          "
        >
          <div className="flex items-start gap-3">
            {/* APPLICANT ICON */}
            <div
              className="
                flex h-12 w-12 shrink-0
                items-center justify-center
                rounded-xl bg-[#087F9C]/10
                text-[#07566B]
              "
            >
              <UserRound
                size={23}
                aria-hidden="true"
              />
            </div>

            {/* APPLICANT DETAILS */}
            <div className="min-w-0 flex-1">
              <p
                className="
                  break-words text-sm font-bold
                  text-slate-800
                "
              >
                {application.fullName ||
                  "Unnamed Applicant"}
              </p>

              <p
                className="
                  mt-1 break-all text-xs
                  text-slate-500
                "
              >
                {application.email || "—"}
              </p>

              <p
                className="
                  mt-1.5 break-words text-xs
                  font-medium text-[#07566B]
                "
              >
                {application.position ||
                  "Position unavailable"}
              </p>

              {/* CURRENT STATUS */}
              <span
                className={`
                  mt-2 inline-flex rounded-full
                  px-2.5 py-1 text-[11px]
                  font-semibold capitalize
                  ${
                    allowedToDelete
                      ? "bg-red-100 text-red-700"
                      : "bg-slate-200 text-slate-600"
                  }
                `}
              >
                {application.status || "Unknown"}
              </span>
            </div>
          </div>
        </div>

        {/* DELETION WARNING */}
        <div
          className="
            mt-4 flex items-start gap-3
            rounded-xl border border-amber-200
            bg-amber-50 p-3.5
          "
        >
          <AlertTriangle
            size={19}
            className="mt-0.5 shrink-0 text-amber-600"
            aria-hidden="true"
          />

          <div>
            <p className="text-xs font-bold text-amber-800">
              Important
            </p>

            <p
              className="
                mt-1 text-xs leading-relaxed
                text-amber-700
              "
            >
              The application will be removed from the
              recruitment records after successful deletion.
              This action cannot be undone from the admin panel.
            </p>
          </div>
        </div>

        {/* INVALID STATUS WARNING */}
        {!allowedToDelete && (
          <div
            role="alert"
            className="
              mt-4 flex items-start gap-2
              rounded-xl border border-red-200
              bg-red-50 p-3 text-xs
              leading-relaxed text-red-700
            "
          >
            <AlertCircle
              size={17}
              className="shrink-0"
              aria-hidden="true"
            />

            Only rejected applications can be deleted.
          </div>
        )}

        {/* ERROR MESSAGE */}
        {error && (
          <div
            role="alert"
            className="
              mt-4 flex items-start gap-2
              rounded-xl border border-red-200
              bg-red-50 p-3 text-xs
              leading-relaxed text-red-700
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

        {/* MODAL ACTIONS */}
        <div
          className="
            mt-6 flex flex-col-reverse gap-3
            sm:flex-row sm:justify-end
          "
        >
          {/* CANCEL BUTTON */}
          <button
            type="button"
            autoFocus
            onClick={handleClose}
            disabled={deleting}
            className="
              inline-flex cursor-pointer
              items-center justify-center
              rounded-xl border border-slate-200
              bg-white px-5 py-2.5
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

          {/* DELETE BUTTON */}
          <button
            type="button"
            onClick={handleDelete}
            disabled={deleting || !allowedToDelete}
            aria-busy={deleting}
            className="
              inline-flex cursor-pointer
              items-center justify-center gap-2
              rounded-xl bg-red-600
              px-5 py-2.5 text-sm font-semibold
              text-white shadow-sm
              transition-colors duration-300
              hover:bg-red-700
              disabled:cursor-not-allowed
              disabled:opacity-50
              focus-visible:outline-2
              focus-visible:outline-offset-2
              focus-visible:outline-red-600
            "
          >
            {deleting ? (
              <LoaderCircle
                size={17}
                className="motion-safe:animate-spin"
                aria-hidden="true"
              />
            ) : (
              <Trash2
                size={17}
                aria-hidden="true"
              />
            )}

            {deleting
              ? "Deleting..."
              : "Delete Application"}
          </button>
        </div>
      </div>
    </dialog>
  );
};

export default DeleteApplicationModal;