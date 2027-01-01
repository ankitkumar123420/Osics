import { useRef, useState } from "react";

import {
  UserRoundCheck,
  UserRoundX,
  AlertTriangle,
  LoaderCircle,
  ArrowRight,
  AlertCircle,
} from "lucide-react";

import { AdminDialog } from "./CreateAdminModal";

const AdminStatusConfirmation = ({
  admin,
  onClose,
  onConfirm,
}) => {
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const submittingRef = useRef(false);

  const isActive = admin.is_active === true;
  const nextStatus = !isActive;

  const Icon = isActive
    ? UserRoundX
    : UserRoundCheck;

  // Submit account status change
  const handleConfirm = async () => {
    if (
      submittingRef.current ||
      !onConfirm ||
      admin.role !== "admin" ||
      typeof admin.is_active !== "boolean"
    ) {
      return;
    }

    submittingRef.current = true;
    setSaving(true);
    setError("");

    try {
      await onConfirm(admin.id, {
        is_active: nextStatus,
      });

      onClose?.();
    } catch (err) {
      setError(
        err?.message ||
          "Unable to update account status. Please try again."
      );
    } finally {
      submittingRef.current = false;
      setSaving(false);
    }
  };

  return (
    <AdminDialog
      title={
        isActive
          ? "Deactivate Admin"
          : "Activate Admin"
      }
      titleId="admin-status-modal-title"
      icon={Icon}
      busy={saving}
      onClose={onClose}
    >
      {/* MODAL CONTENT */}
      <div
        className="
          min-h-0 flex-1 space-y-4
          overflow-y-auto overscroll-contain
          p-4 sm:p-5
        "
      >
        {/* ACTION ICON */}
        <div
          className={`
            mx-auto flex h-16 w-16
            items-center justify-center
            rounded-2xl

            ${
              isActive
                ? "bg-red-50 text-red-600"
                : "bg-emerald-50 text-emerald-600"
            }
          `}
        >
          <Icon
            size={32}
            strokeWidth={1.7}
            aria-hidden="true"
          />
        </div>

        {/* CONFIRMATION MESSAGE */}
        <div className="text-center">
          <h3 className="text-base font-bold text-[#032F40]">
            {isActive
              ? "Deactivate this administrator?"
              : "Activate this administrator?"}
          </h3>

          <p className="mt-2 text-sm leading-relaxed text-slate-500">
            {isActive
              ? "This will disable the administrator's account access."
              : "This will enable the administrator's account access again."}
          </p>
        </div>

        {/* ADMIN INFORMATION */}
        <div
          className="
            rounded-xl border border-slate-200
            bg-slate-50 p-4
          "
        >
          <p
            className="
              break-words text-sm
              font-bold text-[#032F40]
            "
          >
            {admin.name || "Administrator"}
          </p>

          <p className="mt-1 break-all text-xs text-slate-500">
            {admin.email}
          </p>

          {/* STATUS TRANSITION */}
          <div
            className="
              mt-3 flex flex-wrap
              items-center justify-center gap-3
              border-t border-slate-200 pt-3
            "
          >
            <span
              className={`
                rounded-full px-3 py-1.5
                text-xs font-semibold

                ${
                  isActive
                    ? "bg-emerald-100 text-emerald-700"
                    : "bg-red-100 text-red-600"
                }
              `}
            >
              {isActive ? "Active" : "Inactive"}
            </span>

            <ArrowRight
              size={17}
              aria-hidden="true"
              className="text-slate-400"
            />

            <span
              className={`
                rounded-full px-3 py-1.5
                text-xs font-semibold

                ${
                  nextStatus
                    ? "bg-emerald-100 text-emerald-700"
                    : "bg-red-100 text-red-600"
                }
              `}
            >
              {nextStatus ? "Active" : "Inactive"}
            </span>
          </div>
        </div>

        {/* DEACTIVATION INFORMATION */}
        {isActive && (
          <div
            className="
              flex items-start gap-2.5
              rounded-xl border border-amber-100
              bg-amber-50 p-3
            "
          >
            <AlertTriangle
              size={18}
              aria-hidden="true"
              className="shrink-0 text-amber-600"
            />

            <p className="text-xs leading-relaxed text-amber-800">
              The account and its records will be retained.
              You can activate the administrator again at any time.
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
              bg-red-50 p-3 text-red-600
            "
          >
            <AlertCircle
              size={18}
              className="shrink-0"
            />

            <p className="text-xs leading-relaxed">
              {error}
            </p>
          </div>
        )}
      </div>

      {/* FOOTER */}
      <footer
        className="
          flex shrink-0 items-center gap-2.5
          border-t border-slate-100 bg-white
          p-4 sm:p-5
        "
      >
        {/* CANCEL */}
        <button
          type="button"
          disabled={saving}
          onClick={onClose}
          className="
            min-h-11 flex-1 cursor-pointer
            rounded-xl border border-slate-200
            bg-white px-4 py-2.5

            text-sm font-semibold text-slate-600
            transition-colors duration-300

            enabled:hover:bg-slate-100

            disabled:cursor-not-allowed
            disabled:opacity-50

            focus-visible:outline-2
            focus-visible:outline-[#087F9C]
          "
        >
          Cancel
        </button>

        {/* CONFIRM */}
        <button
          type="button"
          disabled={saving || !onConfirm}
          onClick={handleConfirm}
          className={`
            inline-flex min-h-11 flex-1
            cursor-pointer items-center
            justify-center gap-2 rounded-xl

            px-4 py-2.5 text-sm
            font-semibold text-white
            shadow-sm

            transition-all duration-300
            enabled:hover:shadow-md
            motion-safe:enabled:hover:-translate-y-0.5

            disabled:cursor-not-allowed
            disabled:opacity-50

            focus-visible:outline-2
            focus-visible:outline-offset-2

            motion-reduce:transition-none

            ${
              isActive
                ? `
                  bg-red-600 enabled:hover:bg-red-700
                  focus-visible:outline-red-600
                `
                : `
                  bg-emerald-600 enabled:hover:bg-emerald-700
                  focus-visible:outline-emerald-600
                `
            }
          `}
        >
          {saving ? (
            <>
              <LoaderCircle
                size={17}
                className="motion-safe:animate-spin"
              />

              Updating...
            </>
          ) : (
            <>
              <Icon size={17} aria-hidden="true" />

              {isActive ? "Deactivate" : "Activate"}
            </>
          )}
        </button>
      </footer>
    </AdminDialog>
  );
};

const AdminStatusModal = ({
  isOpen = false,
  admin = null,
  onClose,
  onConfirm,
}) => {
  // Only regular administrators can be managed
  if (
    !isOpen ||
    !admin ||
    admin.role !== "admin" ||
    typeof admin.is_active !== "boolean"
  ) {
    return null;
  }

  return (
    <AdminStatusConfirmation
      key={admin.id}
      admin={admin}
      onClose={onClose}
      onConfirm={onConfirm}
    />
  );
};

export default AdminStatusModal;