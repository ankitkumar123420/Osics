import { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";

import {
  Menu,
  ChevronDown,
  UserRound,
  ShieldCheck,
  LogOut,
} from "lucide-react";

import gsap from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

const getPageTitle = (pathname) => {
  if (pathname.startsWith("/admin/projects/edit/")) {
    return "Edit Project";
  }

  const titles = {
    "/admin": "Dashboard",
    "/admin/dashboard": "Dashboard",
    "/admin/projects": "Manage Projects",
    "/admin/projects/add": "Add Project",
    "/admin/certifications": "Manage Certifications",
  };

  return titles[pathname] || "Admin Panel";
};

const AdminNavbar = ({
  setMobileOpen,
  admin,
  onLogout,
}) => {
  const { pathname } = useLocation();

  const [profileOpen, setProfileOpen] = useState(false);

  const profileRef = useRef(null);
  const profileButtonRef = useRef(null);
  const dropdownRef = useRef(null);

  const pageTitle = getPageTitle(pathname);

  // Profile dropdown animation
  useGSAP(
    () => {
      if (!profileOpen || !dropdownRef.current) return;

      if (
        window.matchMedia(
          "(prefers-reduced-motion: reduce)"
        ).matches
      ) {
        return;
      }

      gsap.fromTo(
        dropdownRef.current,
        {
          opacity: 0,
          y: -8,
          scale: 0.97,
        },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.35,
          ease: "power3.out",
          transformOrigin: "top right",
        }
      );
    },
    {
      scope: profileRef,
      dependencies: [profileOpen],
      revertOnUpdate: true,
    }
  );

  // Close profile dropdown
  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (
        profileRef.current &&
        !profileRef.current.contains(event.target)
      ) {
        setProfileOpen(false);
      }
    };

    const handleEscape = (event) => {
      if (event.key === "Escape" && profileOpen) {
        setProfileOpen(false);
        profileButtonRef.current?.focus();
      }
    };

    document.addEventListener(
      "pointerdown",
      handleOutsideClick
    );

    document.addEventListener(
      "keydown",
      handleEscape
    );

    return () => {
      document.removeEventListener(
        "pointerdown",
        handleOutsideClick
      );

      document.removeEventListener(
        "keydown",
        handleEscape
      );
    };
  }, [profileOpen]);

  // Close dropdown when route changes
  useEffect(() => {
    setProfileOpen(false);
  }, [pathname]);

  return (
    <header
      className="
        sticky top-0 z-30
        flex h-20 shrink-0
        items-center justify-between
        gap-3
         
        border-b border-slate-200/80
        bg-white/95
        px-4 sm:px-6 lg:px-7
        shadow-[0_4px_20px_rgba(3,47,64,0.04)]
        backdrop-blur-xl
      "
    >
      {/* LEFT SECTION */}
      <div className="flex min-w-0 items-center gap-3">
        {/* MOBILE MENU */}
        <button
          type="button"
          onClick={() => setMobileOpen?.(true)}
          aria-label="Open navigation"
          className="
            flex h-11 w-11 shrink-0
            cursor-pointer
            items-center justify-center
            rounded-xl
            border border-slate-200
            bg-slate-50 text-[#07566B]
            transition-colors duration-300
            hover:border-[#087F9C]/30
            hover:bg-[#087F9C]/10
            focus-visible:outline-2
            focus-visible:outline-[#087F9C]
            lg:hidden
          "
        >
          <Menu size={23} aria-hidden="true" />
        </button>

        {/* PAGE TITLE */}
        <div className="min-w-0">
          <p
            className="
              hidden text-[10px]
              font-semibold
              tracking-[0.15em]
              text-slate-500 uppercase
              sm:block
            "
          >
            OSICS Administration
          </p>

          <p
            className="
              mt-0.5 truncate
              text-base font-bold
              tracking-tight
              text-[#07566B]
              sm:text-xl lg:text-[22px]
            "
          >
            {pageTitle}
          </p>
        </div>
      </div>

      {/* RIGHT SECTION */}
      <div className="flex shrink-0 items-center">
        {/* ADMIN PROFILE */}
        <div ref={profileRef} className="relative">
          <button
            ref={profileButtonRef}
            type="button"
            onClick={() =>
              setProfileOpen((previous) => !previous)
            }
            aria-label="Admin profile options"
            aria-expanded={profileOpen}
            aria-controls={
              profileOpen
                ? "admin-profile-dropdown"
                : undefined
            }
            className={`
              group flex cursor-pointer
              items-center gap-2
              rounded-xl
              border border-transparent
              p-1.5 sm:gap-3 sm:pr-3
              transition-colors duration-300
              hover:border-slate-200
              hover:bg-slate-50
              focus-visible:outline-2
              focus-visible:outline-[#087F9C]
              ${
                profileOpen
                  ? "border-slate-200 bg-slate-50"
                  : ""
              }
            `}
          >
            {/* PROFILE AVATAR */}
            <div
              className="
                flex h-10 w-10 shrink-0
                items-center justify-center
                rounded-full
                bg-linear-to-br
                from-[#087F9C] to-[#07566B]
                text-white
                shadow-[0_3px_10px_rgba(8,127,156,0.20)]
                transition-shadow duration-300
                group-hover:shadow-md
              "
            >
              <UserRound
                size={20}
                strokeWidth={1.8}
                aria-hidden="true"
              />
            </div>

            {/* ADMIN DETAILS */}
            <div className="hidden text-left sm:block">
              <p className="max-w-32 truncate text-sm font-semibold text-slate-800">
                {admin?.name || "Admin"}
              </p>

              <p className="text-[11px] text-slate-500">
                Administrator
              </p>
            </div>

            <ChevronDown
              size={16}
              aria-hidden="true"
              className={`
                shrink-0 text-slate-500
                transition-transform duration-300
                motion-reduce:transition-none
                ${profileOpen ? "rotate-180" : ""}
              `}
            />
          </button>

          {/* PROFILE DROPDOWN */}
          {profileOpen && (
            <div
              ref={dropdownRef}
              id="admin-profile-dropdown"
              className="
                absolute top-full right-0 mt-3
                w-64
                max-w-[calc(100vw_-_2rem)]
                overflow-hidden rounded-2xl
                border border-slate-200
                bg-white
                shadow-[0_12px_40px_rgba(3,47,64,0.12)]
              "
            >
              {/* DROPDOWN HEADER */}
              <div
                className="
                  border-b border-slate-100
                  bg-linear-to-br
                  from-[#087F9C]/10 to-white
                  p-4
                "
              >
                <div className="flex items-center gap-3">
                  <div
                    className="
                      flex h-11 w-11 shrink-0
                      items-center justify-center
                      rounded-full
                      bg-[#087F9C]/10
                      text-[#07566B]
                    "
                  >
                    <UserRound
                      size={22}
                      aria-hidden="true"
                    />
                  </div>

                  <div className="min-w-0">
                    <p className="truncate text-sm font-bold text-slate-800">
                      {admin?.name || "Admin"}
                    </p>

                    <p className="truncate text-xs text-slate-500">
                      {admin?.email || "OSICS Admin Portal"}
                    </p>
                  </div>
                </div>

                {/* ADMIN BADGE */}
                <div
                  className="
                    mt-3 inline-flex items-center
                    gap-1.5 rounded-full
                    bg-[#087F9C]/10
                    px-2.5 py-1
                    text-[10px] font-semibold
                    text-[#07566B]
                  "
                >
                  <ShieldCheck
                    size={13}
                    aria-hidden="true"
                  />

                  Administrator
                </div>
              </div>

              {/* LOGOUT */}
              <div className="p-2">
                <button
                  type="button"
                  disabled={!onLogout}
                  onClick={() => {
                    setProfileOpen(false);
                    onLogout?.();
                  }}
                  className="
                    flex w-full cursor-pointer
                    items-center gap-3
                    rounded-xl px-3 py-3
                    text-sm font-medium text-red-600
                    transition-colors duration-300
                    hover:bg-red-50
                    disabled:cursor-not-allowed
                    disabled:opacity-50
                    focus-visible:outline-2
                    focus-visible:outline-red-500
                  "
                >
                  <LogOut size={17} aria-hidden="true" />

                  Logout
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default AdminNavbar;