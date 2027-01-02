import { useEffect, useRef, useState } from "react";
import { Link, Navigate } from "react-router-dom";

import {
  Mail,
  UserRound,
  LockKeyhole,
  Eye,
  EyeOff,
  ArrowRight,
  ArrowLeft,
  ShieldCheck,
  LoaderCircle,
} from "lucide-react";

import gsap from "gsap";
import { useGSAP } from "@gsap/react";

import { useAuth } from "../../Context/AuthContext";

import loginBackground from "../../assets/Admin/admin-login-bg3.jpg";
import osicsLogo from "../../assets/Admin/onlylogo2.png";

gsap.registerPlugin(useGSAP);

const AdminLogin = () => {
  const containerRef = useRef(null);
  const submittingRef = useRef(false);

  const {
    login,
    authLoading,
    authError,
    isAuthenticated,
  } = useAuth();

  const [submitting, setSubmitting] = useState(false);

  const busy = authLoading || submitting;

  const [showPassword, setShowPassword] = useState(false);
  const [forgotPassword, setForgotPassword] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [error, setError] = useState("");

  // Page metadata
  useEffect(() => {
    const previousTitle = document.title;

    document.title = "Admin Login | OSICS";

    let robots = document.querySelector('meta[name="robots"]');

    const created = !robots;
    const previousContent = robots?.getAttribute("content");

    if (!robots) {
      robots = document.createElement("meta");
      robots.name = "robots";
      document.head.appendChild(robots);
    }

    robots.content = "noindex, nofollow";

    return () => {
      document.title = previousTitle;

      if (created) {
        robots.remove();
      } else if (previousContent !== null) {
        robots.setAttribute("content", previousContent);
      } else {
        robots.removeAttribute("content");
      }
    };
  }, []);

  // GSAP entrance animations
  useGSAP(
    () => {
      if (!containerRef.current) return;

      const mm = gsap.matchMedia();

      mm.add(
        "(prefers-reduced-motion: no-preference)",
        () => {
          const tl = gsap.timeline({
            defaults: {
              ease: "power3.out",
            },
          });

          // Background entrance
          tl.fromTo(
            ".login-background",
            { scale: 1.08 },
            {
              scale: 1,
              duration: 2,
              ease: "power2.out",
            }
          );

          // Glass card entrance
          tl.from(
            ".glass-card-wrapper",
            {
              y: 30,
              scale: 0.95,
              opacity: 0,
              duration: 0.9,
              clearProps: "transform,opacity",
            },
            0.1
          );

          // Logo animation
          tl.from(
            ".login-logo",
            {
              scale: 0.75,
              rotation: -10,
              opacity: 0,
              duration: 0.7,
              clearProps: "transform,opacity",
            },
            0.3
          );

          // Form entrance
          tl.from(
            ".login-item",
            {
              y: 15,
              opacity: 0,
              duration: 0.5,
              stagger: 0.07,
              clearProps: "transform,opacity",
            },
            0.45
          );

          // Glass reflection
          tl.fromTo(
            ".glass-reflection",
            {
              xPercent: -100,
            },
            {
              xPercent: 500,
              duration: 1.8,
              ease: "power2.inOut",
            },
            0.5
          );
        }
      );

      return () => mm.revert();
    },
    { scope: containerRef }
  );

  // Animate switching between login and password recovery
  useGSAP(
    () => {
      if (!containerRef.current) return;

      const mm = gsap.matchMedia();

      mm.add(
        "(prefers-reduced-motion: no-preference)",
        () => {
          gsap.from(".form-content", {
            y: 8,
            opacity: 0,
            duration: 0.35,
            ease: "power2.out",
            clearProps: "transform,opacity",
          });
        }
      );

      return () => mm.revert();
    },
    {
      scope: containerRef,
      dependencies: [forgotPassword],
      revertOnUpdate: true,
    }
  );

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (submittingRef.current || authLoading) return;

    const email = formData.email.trim();
    const password = formData.password;

    if (!email || !password) {
      setError("Please enter your email address and password.");
      return;
    }

    submittingRef.current = true;
    setSubmitting(true);
    setError("");

    try {
      // The name field is optional display text. Authenticate with
      // exactly the email and password required by AdminLogin.
      await login({ email, password });

      setFormData((previous) => ({
        ...previous,
        password: "",
      }));

      // The session check below redirects on successful login.
    } catch (err) {
      setError(
        err?.message ||
          "Unable to log in. Please try again."
      );
    } finally {
      submittingRef.current = false;
      setSubmitting(false);
    }
  };

  const handleForgotPassword = (e) => {
    e.preventDefault();

    if (busy) return;

    // No password recovery endpoint is available yet.
    setError("Password recovery is currently unavailable. Please contact an administrator.");
  };

  const switchForm = (value) => {
    if (busy) return;

    setForgotPassword(value);
    setError("");
    setShowPassword(false);

    setFormData((prev) => ({
      ...prev,
      password: "",
    }));
  };

  // Reusable input styling
  const inputClasses = `
    w-full min-w-0 rounded-xl
    border border-white/70
    bg-white/45
    py-2 pl-10 min-h-10
    text-base text-[#063D4E]
    shadow-sm outline-none
    transition-all duration-300
    placeholder:text-slate-600
    hover:bg-white/60
    focus:border-[#087F9C]
    focus:bg-white/80
    focus:ring-4 focus:ring-[#087F9C]/15
    disabled:cursor-not-allowed disabled:opacity-60
    sm:text-sm
  `;

  // An existing or newly verified session must go to the dashboard.
  if (isAuthenticated && !authLoading) {
    return <Navigate to="/admin/dashboard" replace />;
  }

  const displayError = error || (!authLoading ? authError : "");

  return (
    <main
      ref={containerRef}
      className="
        relative isolate flex min-h-dvh w-full
        items-center justify-center overflow-hidden
        bg-sky-100 px-3 py-3 sm:px-6
      "
    >
      {/* =========================================
          FULL SCREEN BACKGROUND
      ========================================= */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-30 overflow-hidden"
      >
        <img
          src={loginBackground}
          alt=""
          fetchPriority="high"
          decoding="async"
          className="login-background h-full w-full object-cover object-center"
        />
      </div>

      {/* Light background overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-20 bg-[#07566B]/[0.02]"
      />

      {/* Subtle background gradient */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-20 bg-linear-to-t from-[#043D4E]/[0.03] via-transparent to-transparent"
      />

      {/* =========================================
          CENTERED GLASS CARD
      ========================================= */}

      <section
        aria-labelledby="admin-login-title"
        className="glass-card-wrapper relative mx-auto w-full max-w-[350px]"
      >
        <div
          className="
            group/card relative isolate overflow-hidden
            rounded-[24px]
            border border-white/75
            bg-white/20
            p-4 sm:px-5 sm:py-4
            shadow-[0_8px_40px_rgba(0,50,70,0.20),inset_0_1px_1px_rgba(255,255,255,0.8)]
            backdrop-blur-[8px]
            backdrop-saturate-150
            supports-[not(backdrop-filter:blur(1px))]:bg-white/90
            transition-all duration-500
            hover:border-white
            hover:bg-white/25
            hover:shadow-[0_18px_60px_rgba(0,70,90,0.30)]
            motion-safe:hover:-translate-y-1
            motion-reduce:transition-none
          "
        >
          {/* Glass surface gradient */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 bg-linear-to-br from-white/20 via-white/10 to-[#087F9C]/5"
          />

          {/* Animated glass reflection */}
          <div
            aria-hidden="true"
            className="glass-reflection pointer-events-none absolute -top-1/2 -left-1/2 -z-10 hidden h-[200%] w-1/3 rotate-25 bg-linear-to-r from-transparent via-white/40 to-transparent motion-safe:block"
          />

          {/* Glass edge highlight */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-8 top-0 h-px bg-linear-to-r from-transparent via-white to-transparent"
          />

          {/* Hover glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-24 -z-10 h-52 w-52 rounded-full bg-white/15 blur-3xl transition-all duration-700 group-hover/card:bg-white/35 motion-reduce:transition-none"
          />

          {/* Bottom teal reflection */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-20 -left-20 -z-10 h-48 w-48 rounded-full bg-[#087F9C]/10 blur-3xl"
          />

          {/* =========================================
              OSICS LOGO
          ========================================= */}

          <div className="mb-2 flex justify-center">
            <div
              className="
                login-logo
                flex h-12 w-12 items-center justify-center
                overflow-hidden rounded-full
                border border-white/80
                bg-white/85 p-1
                shadow-[0_4px_20px_rgba(0,80,100,0.15)]
                transition-shadow duration-500
                group-hover/card:shadow-[0_0_25px_rgba(8,127,156,0.35)]
                sm:h-14 sm:w-14
              "
            >
              <img
                src={osicsLogo}
                alt="OSICS company logo"
                width={56}
                height={56}
                className="h-full w-full rounded-full object-contain"
              />
            </div>
          </div>

          {/* =========================================
              LOGIN HEADER
          ========================================= */}

          <header className="login-item mb-2.5 text-center">
            <p className="mb-1 text-[10px] font-bold tracking-[0.25em] text-[#07566B] uppercase">
              OSICS Admin Portal
            </p>

            <h1
              id="admin-login-title"
              className="break-words text-2xl font-bold tracking-tight text-[#063D4E] sm:text-[26px]"
            >
              {forgotPassword
                ? "Reset Password"
                : formData.name.trim()
                  ? `Welcome Back, ${formData.name.trim().split(/\s+/)[0]}`
                  : "Welcome Back"}
            </h1>

            <p className="mt-1 text-xs font-medium leading-relaxed text-[#244D59]">
              {forgotPassword
                ? "Enter your registered email address."
                : "Login to manage your website content."}
            </p>

            <div
              aria-hidden="true"
              className="mx-auto mt-1.5 h-0.75 w-10 rounded-full bg-linear-to-r from-[#087F9C] to-[#B5A04C]"
            />
          </header>

          {/* =========================================
              LOGIN / PASSWORD RECOVERY FORM
          ========================================= */}

          <form
            onSubmit={
              forgotPassword
                ? handleForgotPassword
                : handleSubmit
            }
            className="form-content space-y-2"
            aria-busy={busy}
          >
            {/* Administrator name - login mode only */}
            {!forgotPassword && (
              <div className="login-item">
                <label
                  htmlFor="admin-name"
                  className="mb-1 block text-sm font-semibold text-[#063D4E]"
                >
                  Full Name <span className="text-[10px] font-normal">(optional)</span>
                </label>

                <div className="group/input relative">
                  <UserRound
                    size={17}
                    aria-hidden="true"
                    className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-[#386773] transition-colors group-focus-within/input:text-[#087F9C]"
                  />

                  <input
                    id="admin-name"
                    disabled={busy}
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    autoComplete="name"
                    placeholder="Enter your name"
                    maxLength={80}
                    className={`${inputClasses} pr-4`}
                  />
                </div>
              </div>
            )}

            {/* Email address */}
            <div className="login-item">
              <label
                htmlFor="admin-email"
                className="mb-1 block text-sm font-semibold text-[#063D4E]"
              >
                Email Address
              </label>

              <div className="group/input relative">
                <Mail
                  size={17}
                  aria-hidden="true"
                  className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-[#386773] transition-colors group-focus-within/input:text-[#087F9C]"
                />

                <input
                  id="admin-email"
                  disabled={busy}
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  autoComplete="username"
                  placeholder="Enter your email"
                  required
                  className={`${inputClasses} pr-4`}
                />
              </div>
            </div>

            {/* Password field - only in login mode */}
            {!forgotPassword && (
              <div className="login-item">
                <div className="mb-1 flex flex-wrap items-center justify-between gap-1">
                  <label
                    htmlFor="admin-password"
                    className="text-sm font-semibold text-[#063D4E]"
                  >
                    Password
                  </label>

                  {/* Forgot Password */}
                  <button
                    type="button"
                    onClick={() => switchForm(true)}
                    disabled={busy}
                    className="
                      cursor-pointer rounded
                      text-xs font-semibold text-[#07566B]
                      transition-colors
                      hover:text-[#087F9C]
                      hover:underline
                      focus-visible:outline-2
                      focus-visible:outline-[#07566B]
                    "
                  >
                    Forgot Password?
                  </button>
                </div>

                <div className="group/input relative">
                  <LockKeyhole
                    size={17}
                    aria-hidden="true"
                    className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-[#386773] transition-colors group-focus-within/input:text-[#087F9C]"
                  />

                  <input
                    id="admin-password"
                    disabled={busy}
                    name="password"
                    type={showPassword ? "text" : "password"}
                    value={formData.password}
                    onChange={handleChange}
                    autoComplete="current-password"
                    placeholder="Enter your password"
                    required
                    className={`${inputClasses} pr-11`}
                  />

                  {/* Password visibility */}
                  <button
                    type="button"
                    onClick={() =>
                      setShowPassword((prev) => !prev)
                    }
                    disabled={busy}
                    aria-label={
                      showPassword
                        ? "Hide password"
                        : "Show password"
                    }
                    className="
                      absolute inset-y-0 right-1
                      flex w-10 cursor-pointer
                      items-center justify-center
                      rounded-lg text-[#386773]
                      transition-colors
                      hover:text-[#087F9C]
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
              </div>
            )}

            {/* Error message */}
            {displayError && (
              <p
                role="alert"
                className="rounded-lg border border-red-200 bg-red-50/90 p-2.5 text-xs text-red-700"
              >
                {displayError}
              </p>
            )}

            {/* =========================================
                SUBMIT BUTTON
            ========================================= */}

            <div className="login-item pt-1">
              <button
                type="submit"
                disabled={busy}
                className="
                  group/btn relative isolate
                  flex w-full cursor-pointer
                  items-center justify-center gap-2
                  overflow-hidden rounded-xl
                  border border-white/25
                  bg-linear-to-r
                  from-[#07566B]
                  via-[#087F9C]
                  to-[#1195AA]
                  px-4 py-2.5 min-h-11
                  text-sm font-bold text-white
                  shadow-[0_5px_20px_rgba(8,127,156,0.30)]
                  transition-all duration-300
                  hover:shadow-[0_8px_30px_rgba(8,127,156,0.45)]
                  motion-safe:hover:-translate-y-0.5
                  motion-safe:active:scale-[0.98]
                  disabled:cursor-not-allowed
                  disabled:opacity-65
                  disabled:translate-y-0
                  focus-visible:outline-2
                  focus-visible:outline-offset-4
                  focus-visible:outline-[#07566B]
                "
              >
                {/* Hover gradient */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 -z-10 translate-y-full bg-linear-to-r from-[#043D4E] to-[#087F9C] transition-transform duration-500 group-hover/btn:translate-y-0 motion-reduce:hidden"
                />

                {/* Shine effect */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 -left-full -z-10 w-1/2 -skew-x-25 bg-linear-to-r from-transparent via-white/45 to-transparent transition-all duration-700 group-hover/btn:left-[150%] motion-reduce:hidden"
                />

                {busy ? (
                  <LoaderCircle
                    size={17}
                    aria-hidden="true"
                    className="motion-safe:animate-spin"
                  />
                ) : (
                  <ShieldCheck size={17} aria-hidden="true" />
                )}

                <span aria-live="polite">
                  {submitting
                    ? "Logging in..."
                    : authLoading
                      ? "Checking session..."
                      : forgotPassword
                        ? "Send Reset Link"
                        : "Log in"}
                </span>

                {!busy && (
                  <ArrowRight
                    size={17}
                    aria-hidden="true"
                    className="absolute right-3 transition-transform duration-300 group-hover/btn:translate-x-1 motion-reduce:transform-none"
                  />
                )}
              </button>
            </div>
          </form>

          {/* =========================================
              SECURITY NOTICE / BACK TO LOGIN
          ========================================= */}

          {forgotPassword ? (
            <div className="mt-2 text-center">
              <button
                type="button"
                onClick={() => switchForm(false)}
                disabled={busy}
                className="group inline-flex cursor-pointer items-center gap-1.5 rounded text-xs font-semibold text-[#07566B] hover:text-[#087F9C] focus-visible:outline-2 focus-visible:outline-[#07566B]"
              >
                <ArrowLeft
                  size={14}
                  aria-hidden="true"
                  className="transition-transform group-hover:-translate-x-1 motion-reduce:transform-none"
                />

                Back to Login
              </button>
            </div>
          ) : (
            <div className="login-item mt-2 flex items-center justify-center gap-1.5 text-[11px] font-medium text-[#244D59]">
              <ShieldCheck
                size={13}
                aria-hidden="true"
                className="shrink-0 text-[#087F9C]"
              />

              Authorized administrators only
            </div>
          )}

          {/* =========================================
              BACK TO WEBSITE
          ========================================= */}

          <div className="login-item mt-2 border-t border-white/50 pt-1.5 text-center">
            <Link
              to="/"
              className="
                group/link inline-flex items-center gap-1.5
                rounded text-xs font-semibold text-[#07566B]
                transition-colors hover:text-[#043D4E]
                focus-visible:outline-2
                focus-visible:outline-offset-4
                focus-visible:outline-[#07566B]
              "
            >
              <ArrowLeft
                size={14}
                aria-hidden="true"
                className="transition-transform group-hover/link:-translate-x-1 motion-reduce:transform-none"
              />

              Back to Website
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
};

export default AdminLogin;
