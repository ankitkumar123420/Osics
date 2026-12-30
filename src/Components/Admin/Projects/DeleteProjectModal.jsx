import { useEffect, useRef, useState } from "react";

import {
  Trash2,
  X,
  AlertTriangle,
  LoaderCircle,
} from "lucide-react";

import gsap from "gsap";

const DeleteProjectModal = ({
  project,
  onClose,
  onConfirm,
}) => {
  const dialogRef = useRef(null);
  const contentRef = useRef(null);

  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState("");

  // Open and animate the dialog.
  useEffect(() => {
    const dialog = dialogRef.current;

    if (!project || !dialog) return;

    setError("");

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
  }, [project]);

  // Prevent closing while deletion is in progress.
  const handleClose = () => {
    if (deleting) return;

    onClose();
  };

  // Handle project deletion.
  const handleDelete = async () => {
    if (!project || deleting) return;

    setError("");

    if (!onConfirm) {
      setError("Project deletion API is not connected yet.");
      return;
    }

    try {
      setDeleting(true);

      await onConfirm(project.id);

      onClose();
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : "Unable to delete the project. Please try again."
      );
    } finally {
      setDeleting(false);
    }
  };

  if (!project) return null;

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="delete-project-title"
      aria-describedby="delete-project-description"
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
        aria-busy={deleting}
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
            flex h-8 w-8 items-center
            justify-center rounded-lg
            text-slate-400 transition-colors
            enabled:cursor-pointer
            enabled:hover:bg-slate-100
            enabled:hover:text-slate-700
            disabled:opacity-40
            focus-visible:outline-2
            focus-visible:outline-[#087F9C]
          "
        >
          <X size={19} aria-hidden="true" />
        </button>

        {/* Delete icon */}
        <div
          className="
            mb-5 flex h-15 w-15
            items-center justify-center
            rounded-2xl border border-red-100
            bg-red-50 text-red-600
          "
        >
          <Trash2
            size={28}
            strokeWidth={1.8}
            aria-hidden="true"
          />
        </div>

        {/* Modal heading */}
        <h2
          id="delete-project-title"
          className="text-xl font-bold text-[#063D4E]"
        >
          Delete Project?
        </h2>

        <p
          id="delete-project-description"
          className="mt-2 text-sm leading-relaxed text-slate-500"
        >
          Are you sure you want to delete this project?
          It will no longer be displayed on your website
          after successful deletion.
        </p>

        {/* Selected project */}
        <div
          className="
            mt-5 flex items-center gap-3
            rounded-xl border border-slate-200
            bg-slate-50 p-3
          "
        >
          {project.image && (
            <img
              src={project.image}
              alt=""
              width={56}
              height={56}
              className="
                h-14 w-14 shrink-0
                rounded-lg object-cover
              "
            />
          )}

          <div className="min-w-0">
            <p className="break-words text-sm font-semibold text-[#063D4E]">
              {project.title || "Untitled Project"}
            </p>

            <p className="mt-1 text-xs text-slate-500">
              {project.sector || "Infrastructure Project"}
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
            aria-hidden="true"
            className="mt-0.5 shrink-0 text-amber-600"
          />

          <p className="text-xs leading-relaxed text-amber-800">
            This action cannot be undone from the admin panel.
            Please confirm before proceeding.
          </p>
        </div>

        {/* Error message */}
        {error && (
          <p
            role="alert"
            className="
              mt-4 rounded-lg border border-red-100
              bg-red-50 p-3 text-xs text-red-600
            "
          >
            {error}
          </p>
        )}

        {/* Action buttons */}
        <div className="mt-6 grid grid-cols-2 gap-3">
          <button
            type="button"
            autoFocus
            onClick={handleClose}
            disabled={deleting}
            className="
              rounded-xl border border-slate-200
              bg-white px-4 py-3
              text-sm font-semibold text-slate-600
              transition-colors duration-300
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
              px-3 py-3 text-sm font-semibold text-white
              shadow-sm transition-all duration-300
              enabled:cursor-pointer
              enabled:hover:bg-red-700
              enabled:hover:shadow-lg
              disabled:cursor-not-allowed
              disabled:opacity-60
              focus-visible:outline-2
              focus-visible:outline-offset-4
              focus-visible:outline-red-500
            "
          >
            {deleting ? (
              <LoaderCircle
                size={17}
                aria-hidden="true"
                className="motion-safe:animate-spin"
              />
            ) : (
              <Trash2 size={17} aria-hidden="true" />
            )}

            {deleting ? "Deleting..." : "Delete Project"}
          </button>
        </div>
      </div>
    </dialog>
  );
};

export default DeleteProjectModal;