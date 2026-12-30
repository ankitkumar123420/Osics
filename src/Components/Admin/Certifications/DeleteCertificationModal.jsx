import { useEffect, useRef, useState } from "react";

import {
  Trash2,
  X,
  AlertTriangle,
  LoaderCircle,
  AlertCircle,
  Award,
} from "lucide-react";

import gsap from "gsap";

const DeleteCertificationModal = ({
  certification,
  onClose,
  onConfirm,
}) => {
  const dialogRef = useRef(null);
  const contentRef = useRef(null);

  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState("");

  // Open modal and animate entrance.
  useEffect(() => {
    const dialog = dialogRef.current;

    if (!dialog || !certification) return;

    if (!dialog.open) {
      dialog.showModal();
    }

    const context = gsap.context(() => {
      if (
        !window.matchMedia(
          "(prefers-reduced-motion: reduce)"
        ).matches
      ) {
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
      }
    }, dialog);

    return () => {
      context.revert();

      if (dialog.open) {
        dialog.close();
      }
    };
  }, [certification]);

  // Prevent closing during deletion.
  const handleClose = () => {
    if (deleting) return;

    onClose();
  };

  // Confirm certification deletion.
  const handleDelete = async () => {
    if (deleting || !certification) return;

    setError("");

    if (!onConfirm) {
      setError("Certification deletion API is not connected.");
      return;
    }

    try {
      setDeleting(true);

      await onConfirm(certification.id);

      onClose();
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : "Unable to delete certification. Please try again."
      );
    } finally {
      setDeleting(false);
    }
  };

  if (!certification) return null;

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="delete-certification-title"
      aria-describedby="delete-certification-description"
      onCancel={(e) => {
        e.preventDefault();
        handleClose();
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          handleClose();
        }
      }}
      className="
        fixed inset-0 m-auto
        max-h-[calc(100dvh-2rem)]
        w-[calc(100%-2rem)] max-w-[440px]
        overflow-y-auto rounded-2xl
        border-0 bg-transparent p-0
        shadow-2xl
        backdrop:bg-[#032F40]/45
        backdrop:backdrop-blur-sm
      "
    >
      <div
        ref={contentRef}
        className="relative rounded-2xl bg-white p-5 sm:p-7"
      >
        {/* Close button */}
        <button
          type="button"
          onClick={handleClose}
          disabled={deleting}
          aria-label="Close delete confirmation"
          className="
            absolute top-4 right-4
            flex h-9 w-9 items-center
            justify-center rounded-lg
            text-slate-400 transition-colors
            enabled:cursor-pointer
            enabled:hover:bg-slate-100
            enabled:hover:text-slate-600
            disabled:opacity-40
            focus-visible:outline-2
            focus-visible:outline-[#087F9C]
          "
        >
          <X size={20} aria-hidden="true" />
        </button>

        {/* Delete icon */}
        <div
          className="
            mb-5 flex h-16 w-16
            items-center justify-center
            rounded-2xl border border-red-100
            bg-red-50 text-red-600
          "
        >
          <Trash2 size={30} strokeWidth={1.7} aria-hidden="true" />
        </div>

        {/* Heading */}
        <h2
          id="delete-certification-title"
          className="text-xl font-bold text-[#063D4E]"
        >
          Delete Certification?
        </h2>

        <p
          id="delete-certification-description"
          className="mt-2 text-sm leading-relaxed text-slate-500"
        >
          Are you sure you want to delete this certification?
          After successful deletion, it will no longer be
          displayed on your website.
        </p>

        {/* Selected certification */}
        <div
          className="
            mt-5 flex items-center gap-3
            rounded-xl border border-slate-200
            bg-slate-50 p-3
          "
        >
          {certification.image ? (
            <img
              src={certification.image}
              alt=""
              className="
                h-16 w-16 shrink-0
                rounded-lg border border-slate-200
                bg-white object-contain p-1
              "
            />
          ) : (
            <div
              className="
                flex h-16 w-16 shrink-0
                items-center justify-center
                rounded-lg bg-[#B5A04C]/10
                text-[#948035]
              "
            >
              <Award size={27} aria-hidden="true" />
            </div>
          )}

          <div className="min-w-0">
            <h3 className="break-words text-sm font-bold text-[#063D4E]">
              {certification.title}
            </h3>

            <p className="mt-1 break-words text-xs text-slate-500">
              {certification.category || "Company Certification"}
            </p>
          </div>
        </div>

        {/* Warning */}
        <div
          className="
            mt-4 flex items-start gap-2
            rounded-xl border border-amber-100
            bg-amber-50 p-3
          "
        >
          <AlertTriangle
            size={17}
            className="mt-0.5 shrink-0 text-amber-600"
            aria-hidden="true"
          />

          <p className="text-xs leading-relaxed text-amber-800">
            This action cannot be undone from the admin panel.
            Please confirm before proceeding.
          </p>
        </div>

        {/* API error */}
        {error && (
          <div
            role="alert"
            className="
              mt-4 flex items-start gap-2
              rounded-xl border border-red-100
              bg-red-50 p-3 text-xs text-red-600
            "
          >
            <AlertCircle
              size={17}
              className="shrink-0"
              aria-hidden="true"
            />

            <span>{error}</span>
          </div>
        )}

        {/* Action buttons */}
        <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
          <button
            type="button"
            autoFocus
            onClick={handleClose}
            disabled={deleting}
            className="
              rounded-xl border border-slate-200
              bg-white px-4 py-3
              text-sm font-semibold text-slate-600
              transition-colors
              enabled:cursor-pointer
              enabled:hover:bg-slate-50
              disabled:opacity-50
              focus-visible:outline-2
              focus-visible:outline-[#087F9C]
            "
          >
            Cancel
          </button>

          <button
            type="button"
            onClick={handleDelete}
            disabled={deleting}
            className="
              inline-flex items-center justify-center
              gap-2 rounded-xl bg-red-600
              px-4 py-3 text-sm font-semibold
              text-white shadow-sm
              transition-all duration-300
              enabled:cursor-pointer
              enabled:hover:bg-red-700
              enabled:hover:shadow-md
              disabled:cursor-not-allowed
              disabled:opacity-60
              focus-visible:outline-2
              focus-visible:outline-offset-4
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
              <Trash2 size={17} aria-hidden="true" />
            )}

            {deleting ? "Deleting..." : "Delete Certification"}
          </button>
        </div>
      </div>
    </dialog>
  );
};

export default DeleteCertificationModal;