import {
  useLayoutEffect,
  useRef,
  useState,
} from "react";

import { createPortal } from "react-dom";

import {
  X,
  UserRoundPlus,
  UserRound,
  Mail,
  LockKeyhole,
  Eye,
  EyeOff,
  LoaderCircle,
  AlertCircle,
} from "lucide-react";

import gsap from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

// Reusable accessible modal
export const AdminDialog = ({
  title,
  titleId,
  icon: Icon,
  onClose,
  busy = false,
  children,
}) => {
  const dialogRef = useRef(null);

  // Native modal opening and background scroll lock
  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    const previousFocus = document.activeElement;
    const previousOverflow = document.body.style.overflow;

    dialog.showModal();

    document.body.style.overflow = "hidden";

    return () => {
      if (dialog.open) {
        dialog.close();
      }

      document.body.style.overflow = previousOverflow;

      if (
        previousFocus instanceof HTMLElement &&
        previousFocus.isConnected
      ) {
        previousFocus.focus({ preventScroll: true });
      }
    };
  }, []);

  // GSAP modal animation
  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(
        "(prefers-reduced-motion: no-preference)",
        () => {
          gsap.from(dialogRef.current, {
            opacity: 0,
            y: 20,
            scale: 0.96,
            duration: 0.35,
            ease: "power3.out",
            clearProps: "opacity,transform",
          });
        }
      );

      return () => mm.revert();
    },
    { scope: dialogRef }
  );

  return createPortal(
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      aria-busy={busy}
      onCancel={(event) => {
        event.preventDefault();

        if (!busy) {
          onClose?.();
        }
      }}
      onClick={(event) => {
        if (
          event.target === event.currentTarget &&
          !busy
        ) {
          onClose?.();
        }
      }}
      className="
        fixed inset-0 m-auto
        max-h-[90dvh] w-[calc(100%-24px)]
        max-w-md overflow-hidden
        rounded-2xl bg-white p-0
        shadow-2xl outline-none

        backdrop:bg-[#032F40]/45
        backdrop:backdrop-blur-[4px]

        sm:w-[calc(100%-48px)]
        sm:rounded-3xl
      "
    >
      <div
        className="
          flex max-h-[90dvh]
          flex-col overflow-hidden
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

        {/* MODAL HEADER */}
        <header
          className="
            flex shrink-0 items-center
            justify-between gap-3
            border-b border-slate-100
            p-4 sm:p-5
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
              <Icon size={22} aria-hidden="true" />
            </div>

            <h2
              id={titleId}
              className="
                text-base font-bold
                text-[#032F40] sm:text-lg
              "
            >
              {title}
            </h2>
          </div>

          <button
            type="button"
            disabled={busy}
            onClick={onClose}
            aria-label="Close dialog"
            className="
              flex h-10 w-10 shrink-0
              cursor-pointer items-center
              justify-center rounded-xl

              bg-slate-100 text-slate-500
              transition-all duration-300

              enabled:hover:bg-red-50
              enabled:hover:text-red-600
              motion-safe:enabled:hover:rotate-90

              disabled:cursor-not-allowed
              disabled:opacity-50

              focus-visible:outline-2
              focus-visible:outline-[#087F9C]
              motion-reduce:transition-none
            "
          >
            <X size={19} aria-hidden="true" />
          </button>
        </header>

        {children}
      </div>
    </dialog>,

    document.body
  );
};

const MIN_PASSWORD_LENGTH = 15;

const initialForm = {
  name: "",
  email: "",
  password: "",
};

const inputClass = `
  h-11 w-full min-w-0
  rounded-xl border border-slate-200
  bg-slate-50 pl-10 pr-3

  text-base text-slate-700
  sm:text-sm

  outline-none transition-colors
  duration-300

  focus:border-[#087F9C]
  focus:bg-white
  focus:ring-2 focus:ring-[#087F9C]/10

  disabled:opacity-60
`;

const labelClass = `
  mb-2 block text-xs
  font-semibold text-slate-600
`;

const iconClass = `
  pointer-events-none absolute
  left-3 top-1/2 -translate-y-1/2
  text-slate-400
`;

// Actual create admin form
const CreateAdminForm = ({
  onClose,
  onConfirm,
}) => {
  const [form, setForm] = useState(initialForm);
  const [showPassword, setShowPassword] = useState(false);
  const [saving, setSaving] = useState(false);
  const [errors, setErrors] = useState({});
  const [submitError, setSubmitError] = useState("");

  const submittingRef = useRef(false);

  // Update form fields
  const handleChange = (event) => {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));

    setErrors((previous) => ({
      ...previous,
      [name]: "",
    }));

    setSubmitError("");
  };

  // Frontend validation
  const validateForm = () => {
    const nextErrors = {};

    if (!form.name.trim()) {
      nextErrors.name = "Please enter the administrator's name.";
    }

    if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
        form.email.trim()
      )
    ) {
      nextErrors.email = "Please enter a valid email address.";
    }

    if ([...form.password].length < MIN_PASSWORD_LENGTH) {
      nextErrors.password =
        `Password must contain at least ${MIN_PASSWORD_LENGTH} characters.`;
    }

    setErrors(nextErrors);

    return Object.keys(nextErrors).length === 0;
  };

  // Create administrator
  const handleSubmit = async (event) => {
    event.preventDefault();

    if (submittingRef.current || !onConfirm) {
      return;
    }

    if (!validateForm()) return;

    submittingRef.current = true;
    setSaving(true);
    setSubmitError("");

    try {
      // Send only the fields required by the backend
      await onConfirm({
        name: form.name.trim(),
        email: form.email.trim(),
        password: form.password,
      });

      setForm({ ...initialForm });
      setShowPassword(false);

      onClose?.();
    } catch (error) {
      // Map sanitized API validation errors to their form fields.
      const fieldErrors = {};

      for (const field of ["name", "email", "password"]) {
        const message = error?.fieldErrors?.[field];

        if (typeof message === "string" && message) {
          fieldErrors[field] = message;
        }
      }

      if (Object.keys(fieldErrors).length > 0) {
        setErrors(fieldErrors);
        setSubmitError("Please correct the highlighted fields.");
      } else {
        setSubmitError(
          error?.message ||
            "Unable to create administrator. Please try again."
        );
      }
    } finally {
      submittingRef.current = false;
      setSaving(false);
    }
  };

  return (
    <AdminDialog
      title="Create Admin"
      titleId="create-admin-title"
      icon={UserRoundPlus}
      onClose={onClose}
      busy={saving}
    >
      <form
        onSubmit={handleSubmit}
        noValidate
        className="flex min-h-0 flex-1 flex-col"
      >
        {/* FORM CONTENT */}
        <div
          className="
            min-h-0 flex-1 space-y-4
            overflow-y-auto overscroll-contain
            p-4 sm:p-5
          "
        >
          {/* FULL NAME */}
          <div>
            <label htmlFor="admin-name" className={labelClass}>
              Full Name
              <span className="ml-1 text-red-500">*</span>
            </label>

            <div className="relative">
              <UserRound
                size={18}
                aria-hidden="true"
                className={iconClass}
              />

              <input
                id="admin-name"
                name="name"
                type="text"
                value={form.name}
                onChange={handleChange}
                autoComplete="off"
                placeholder="Enter full name"
                required
                disabled={saving}
                aria-invalid={Boolean(errors.name)}
                aria-describedby={
                  errors.name ? "admin-name-error" : undefined
                }
                className={`
                  ${inputClass}
                  ${errors.name ? "border-red-400" : ""}
                `}
              />
            </div>

            {errors.name && (
              <p
                id="admin-name-error"
                className="mt-1.5 text-xs text-red-600"
              >
                {errors.name}
              </p>
            )}
          </div>

          {/* EMAIL ADDRESS */}
          <div>
            <label htmlFor="admin-email" className={labelClass}>
              Email Address
              <span className="ml-1 text-red-500">*</span>
            </label>

            <div className="relative">
              <Mail
                size={18}
                aria-hidden="true"
                className={iconClass}
              />

              <input
                id="admin-email"
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                autoComplete="off"
                placeholder="Enter email address"
                required
                disabled={saving}
                aria-invalid={Boolean(errors.email)}
                aria-describedby={
                  errors.email ? "admin-email-error" : undefined
                }
                className={`
                  ${inputClass}
                  ${errors.email ? "border-red-400" : ""}
                `}
              />
            </div>

            {errors.email && (
              <p
                id="admin-email-error"
                className="mt-1.5 text-xs text-red-600"
              >
                {errors.email}
              </p>
            )}
          </div>

          {/* PASSWORD */}
          <div>
            <label
              htmlFor="admin-password"
              className={labelClass}
            >
              Password
              <span className="ml-1 text-red-500">*</span>
            </label>

            <div className="relative">
              <LockKeyhole
                size={17}
                aria-hidden="true"
                className={iconClass}
              />

              <input
                id="admin-password"
                name="password"
                type={showPassword ? "text" : "password"}
                value={form.password}
                onChange={handleChange}
                autoComplete="new-password"
                placeholder="Create a password"
                minLength={MIN_PASSWORD_LENGTH}
                required
                disabled={saving}
                aria-invalid={Boolean(errors.password)}
                aria-describedby="admin-password-hint"
                className={`
                  ${inputClass} pr-11
                  ${errors.password ? "border-red-400" : ""}
                `}
              />

              <button
                type="button"
                onClick={() =>
                  setShowPassword((previous) => !previous)
                }
                aria-label={
                  showPassword
                    ? "Hide password"
                    : "Show password"
                }
                aria-pressed={showPassword}
                className="
                  absolute right-1 top-1/2
                  flex h-9 w-9 -translate-y-1/2
                  cursor-pointer items-center
                  justify-center rounded-lg

                  text-slate-400 transition-colors
                  hover:bg-slate-200
                  hover:text-[#07566B]

                  focus-visible:outline-2
                  focus-visible:outline-[#087F9C]
                "
              >
                {showPassword ? (
                  <EyeOff size={18} aria-hidden="true" />
                ) : (
                  <Eye size={18} aria-hidden="true" />
                )}
              </button>
            </div>

            <p
              id="admin-password-hint"
              aria-live="polite"
              className={`
                mt-1.5 text-xs
                ${
                  errors.password
                    ? "text-red-600"
                    : "text-slate-500"
                }
              `}
            >
              {errors.password ||
                `Use at least ${MIN_PASSWORD_LENGTH} characters and a unique password.`}
            </p>
          </div>

          {/* SUBMISSION ERROR */}
          {submitError && (
            <div
              role="alert"
              className="
                flex items-start gap-2
                rounded-xl border border-red-100
                bg-red-50 p-3 text-red-600
              "
            >
              <AlertCircle size={17} className="shrink-0" />

              <p className="text-xs leading-relaxed">
                {submitError}
              </p>
            </div>
          )}
        </div>

        {/* FOOTER BUTTONS */}
        <footer
          className="
            flex shrink-0 items-center gap-2.5
            border-t border-slate-100
            bg-white p-4 sm:p-5
          "
        >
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

          <button
            type="submit"
            disabled={
              saving ||
              !onConfirm ||
              !form.name.trim() ||
              !form.email.trim() ||
              !form.password
            }
            className="
              inline-flex min-h-11 flex-1
              cursor-pointer items-center
              justify-center gap-2 rounded-xl

              bg-linear-to-r
              from-[#087F9C] to-[#07566B]

              px-4 py-2.5 text-sm
              font-semibold text-white
              shadow-sm transition-all duration-300

              enabled:hover:shadow-md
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

                Creating...
              </>
            ) : (
              <>
                <UserRoundPlus size={17} />

                Create Admin
              </>
            )}
          </button>
        </footer>
      </form>
    </AdminDialog>
  );
};

const CreateAdminModal = ({
  isOpen = false,
  onClose,
  onConfirm,
}) => {
  if (!isOpen) return null;

  return (
    <CreateAdminForm
      onClose={onClose}
      onConfirm={onConfirm}
    />
  );
};

export default CreateAdminModal;