import { useRef } from "react";
import { Link, NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  UsersRound,
  Mail,
  ShieldCheck,
  FolderKanban,
  Award,
  ArrowUpRight,
  ChevronRight,
  X,
} from "lucide-react";

import gsap from "gsap";
import { useGSAP } from "@gsap/react";

import osicsLogo from "../../../assets/Admin/onlylogo2.png";
import fullLogo from "../../../assets/Admin/full-logo.webp";

gsap.registerPlugin(useGSAP);

const navigationItems = [
  {
    title: "Dashboard",
    path: "/admin/dashboard",
    icon: LayoutDashboard,
  },
  {
    title: "Projects",
    path: "/admin/projects",
    icon: FolderKanban,
  },
  {
    title: "Certifications",
    path: "/admin/certifications",
    icon: Award,
  },
  {
    title: "Job Applications",
    path: "/admin/applications",
    icon: UsersRound,
  },
  {
    title: "Contact Enquiries",
    path: "/admin/enquiries",
    icon: Mail,
  },
  {
    title: "Manage Admins",
    path: "/admin/manage-admins",
    icon: ShieldCheck,
    superAdminOnly: true,
  },
];

const AdminSidebar = ({
  collapsed = false,
  setCollapsed,
  mobileOpen = false,
  setMobileOpen,
  admin = null,
  authLoading = false,
}) => {
  // Show administrator management only for an active super admin session.
  const isSuperAdmin =
    !authLoading &&
    admin?.role === "super_admin" &&
    admin?.is_active === true;

  const visibleNavigationItems = navigationItems.filter(
    (item) => !item.superAdminOnly || isSuperAdmin
  );

  const sidebarRef = useRef(null);
  const fullLogoRef = useRef(null);
  const smallLogoRef = useRef(null);
  const timelineRef = useRef(null);
  const collapsedRef = useRef(collapsed);

  collapsedRef.current = collapsed;

  // Create responsive GSAP animation
  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(
        {
          desktop: "(min-width: 1024px)",
          mobile: "(max-width: 1023px)",
          reducedMotion: "(prefers-reduced-motion: reduce)",
        },
        (context) => {
          const { desktop, reducedMotion } =
            context.conditions;

          const duration = reducedMotion ? 0 : 0.65;

          // Initial expanded state
          gsap.set(sidebarRef.current, {
            width: 256,
          });

          gsap.set(".sidebar-label", {
            autoAlpha: 1,
            x: 0,
          });

          gsap.set(fullLogoRef.current, {
            autoAlpha: 1,
            scale: 1,
          });

          gsap.set(smallLogoRef.current, {
            autoAlpha: 0,
            scale: 0.85,
          });

          if (!desktop) {
            timelineRef.current = null;
            return;
          }

          // Reversible sidebar animation
          const timeline = gsap.timeline({
            paused: true,
            defaults: {
              ease: "power3.inOut",
            },
          });

          timeline.to(
            sidebarRef.current,
            {
              width: 80,
              duration,
            },
            0
          );

          timeline.to(
            ".sidebar-label",
            {
              autoAlpha: 0,
              x: -10,
              duration: reducedMotion ? 0 : 0.25,
            },
            0
          );

          timeline.to(
            fullLogoRef.current,
            {
              autoAlpha: 0,
              scale: 0.95,
              duration: reducedMotion ? 0 : 0.25,
            },
            0
          );

          timeline.to(
            smallLogoRef.current,
            {
              autoAlpha: 1,
              scale: 1,
              duration: reducedMotion ? 0 : 0.3,
            },
            reducedMotion ? 0 : 0.3
          );

          timelineRef.current = timeline;

          timeline
            .progress(collapsedRef.current ? 1 : 0)
            .pause();

          return () => {
            timelineRef.current = null;
          };
        }
      );

      return () => mm.revert();
    },
    {
      scope: sidebarRef,
      // Rebuild the animation when the authorized menu changes.
      dependencies: [isSuperAdmin],
      revertOnUpdate: true,
    }
  );

  // Play or reverse the same animation
  useGSAP(
    () => {
      const timeline = timelineRef.current;

      if (!timeline) return;

      if (collapsed) {
        timeline.play();
      } else {
        timeline.reverse();
      }
    },
    {
      scope: sidebarRef,
      dependencies: [collapsed],
    }
  );

  const toggleSidebar = () => {
    if (window.matchMedia("(min-width: 1024px)").matches) {
      setCollapsed?.((previous) => !previous);
    }
  };

  // Toggle sidebar when clicking empty space
  const handleSidebarClick = (event) => {
    if (
      event.target.closest(
        "a, button, input, select, textarea"
      )
    ) {
      return;
    }

    toggleSidebar();
  };

  return (
    <>
      {/* MOBILE OVERLAY */}
      {mobileOpen && (
        <button
          type="button"
          aria-label="Close navigation"
          onClick={() => setMobileOpen?.(false)}
          className="
            fixed inset-0 z-40
            bg-black/30 backdrop-blur-sm
            lg:hidden
          "
        />
      )}

      {/* MAIN SIDEBAR */}
      <aside
        ref={sidebarRef}
        aria-label="Admin sidebar"
        onClick={handleSidebarClick}
        className={`
          fixed inset-y-0 left-0 z-50
          flex h-dvh w-64 flex-col
          overflow-hidden  
          bg-linear-to-b
          from-[#07566B]
          via-[#06485B]
          to-[#032F40]
          text-white
          shadow-[4px_0_24px_rgba(3,47,64,0.10)]
          transition-transform duration-300
          motion-reduce:transition-none
          lg:sticky lg:top-0 lg:shrink-0
          lg:translate-x-0
          lg:cursor-pointer
          ${
            mobileOpen
              ? "visible translate-x-0"
              : "invisible -translate-x-full lg:visible"
          }
        `}
      >
        {/* COMPANY LOGO SECTION */}
        <div
          className="
            relative flex h-20 shrink-0
            items-center justify-center
            border-b border-slate-200/80
            bg-white
          "
        >
          {/* LOGO TOGGLE */}
          <button
            type="button"
            onClick={toggleSidebar}
            aria-label={
              collapsed
                ? "Expand sidebar"
                : "Collapse sidebar"
            }
            aria-expanded={!collapsed}
            title={
              collapsed
                ? "Click to expand"
                : "Click to collapse"
            }
            className="
              relative flex h-full w-full
              items-center justify-center
              overflow-hidden
              bg-white
              focus-visible:outline-2
              focus-visible:outline-inset
              focus-visible:outline-[#087F9C]
              lg:cursor-pointer
            "
          >
            {/* FULL COMPANY LOGO */}
            <img
              ref={fullLogoRef}
              src={fullLogo}
              alt="Open Solutions Infrastructure Consultancy Services Pvt. Ltd."
              width={337}
              height={102}
              draggable={false}
              className="
                pointer-events-none
                absolute left-1/2 top-1/2
                h-auto w-[220px]
                max-h-[64px]
                max-w-[calc(100%_-_24px)]
                -translate-x-1/2
                -translate-y-1/2
                select-none object-contain
              "
            />

            {/* COLLAPSED COMPANY LOGO */}
            <img
              ref={smallLogoRef}
              src={osicsLogo}
              alt=""
              width={52}
              height={52}
              aria-hidden="true"
              draggable={false}
              className="
                pointer-events-none
                invisible absolute
                left-1/2 top-1/2
                h-13 w-13
                -translate-x-1/2
                -translate-y-1/2
                select-none object-contain
                opacity-0
              "
            />
          </button>

          {/* MOBILE CLOSE BUTTON */}
          <button
            type="button"
            onClick={() => setMobileOpen?.(false)}
            aria-label="Close sidebar"
            className="
              absolute top-1 right-1
              flex h-7 w-7
              items-center justify-center
              rounded-lg
              bg-slate-100 text-[#07566B]
              transition-colors
              hover:bg-slate-200
              focus-visible:outline-2
              focus-visible:outline-[#087F9C]
              lg:hidden
            "
          >
            <X size={16} aria-hidden="true" />
          </button>
        </div>

        {/* NAVIGATION SECTION */}
        <nav
          aria-label="Admin navigation"
          className="
            flex-1 overflow-x-hidden
            overflow-y-auto px-3 py-6
          "
        >
          {/* WORKSPACE LABEL */}
          <p
            className="
              sidebar-label mb-4 px-3
              whitespace-nowrap
              text-[10px] font-semibold
              tracking-[0.2em]
              text-white/50 uppercase
            "
          >
            Workspace
          </p>

          <ul className="space-y-2">
            {visibleNavigationItems.map(
              ({ title, path, icon: Icon }) => (
                <li key={path}>
                  <NavLink
                    to={path}
                    aria-label={title}
                    title={title}
                    onClick={() => setMobileOpen?.(false)}
                    className={({ isActive }) => `
                      group relative flex min-h-12
                      cursor-pointer items-center
                      gap-3 overflow-hidden
                      rounded-xl
                      px-[17px] py-3
                      text-sm font-medium
                      transition-colors duration-300
                      focus-visible:outline-2
                      focus-visible:outline-inset
                      focus-visible:outline-white
                      ${
                        isActive
                          ? "bg-white/15 text-white shadow-sm"
                          : "text-white/75 hover:bg-white/10 hover:text-white"
                      }
                    `}
                  >
                    {({ isActive }) => (
                      <>
                        {/* GOLDEN ACTIVE INDICATOR */}
                        <span
                          aria-hidden="true"
                          className={`
                            absolute inset-y-2 left-0
                            w-0.75 rounded-full
                            bg-[#E5C45B]
                            transition-opacity duration-300
                            ${
                              isActive
                                ? "opacity-100"
                                : "opacity-0"
                            }
                          `}
                        />

                        {/* NAVIGATION ICON */}
                        <Icon
                          size={22}
                          strokeWidth={1.8}
                          aria-hidden="true"
                          className={`
                            shrink-0 transition-colors
                            ${
                              isActive
                                ? "text-[#9DE5F0]"
                                : "text-white/70 group-hover:text-white"
                            }
                          `}
                        />

                        {/* NAVIGATION LABEL */}
                        <span
                          className="
                            sidebar-label flex-1
                            whitespace-nowrap
                          "
                        >
                          {title}
                        </span>

                        {/* NAVIGATION ARROW */}
                        <span className="sidebar-label shrink-0">
                          <ChevronRight
                            size={15}
                            aria-hidden="true"
                            className={`
                              transition-all duration-300
                              motion-safe:group-hover:translate-x-1
                              ${
                                isActive
                                  ? "opacity-100"
                                  : "opacity-0 group-hover:opacity-100"
                              }
                            `}
                          />
                        </span>
                      </>
                    )}
                  </NavLink>
                </li>
              )
            )}
          </ul>
        </nav>

        {/* BOTTOM NAVIGATION */}
        <div
          className="
            shrink-0
            border-t border-white/10
            bg-black/5 p-3
          "
        >
          {/* VIEW WEBSITE */}
          <Link
            to="/"
            title="View Website"
            aria-label="View Website"
            onClick={() => setMobileOpen?.(false)}
            className="
              group flex min-h-12
              items-center gap-3
              overflow-hidden rounded-xl
              px-[17px] py-3
              text-sm text-white/75
              transition-colors duration-300
              hover:bg-white/10 hover:text-white
              focus-visible:outline-2
              focus-visible:outline-inset
              focus-visible:outline-white
            "
          >
            <ArrowUpRight
              size={22}
              aria-hidden="true"
              className="
                shrink-0 transition-transform
                motion-safe:group-hover:-translate-y-0.5
                motion-safe:group-hover:translate-x-0.5
              "
            />

            <span className="sidebar-label whitespace-nowrap">
              View Website
            </span>
          </Link>
        </div>
      </aside>
    </>
  );
};

export default AdminSidebar;
