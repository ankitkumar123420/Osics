import { useEffect, useState } from "react";

import {
  Outlet,
  useLocation,
  useOutletContext,
} from "react-router-dom";

import AdminSidebar from "../Components/Admin/Common/AdminSidebar";
import AdminNavbar from "../Components/Admin/Common/AdminNavbar";

const AdminLayout = ({
  admin: adminProp,
  authLoading: authLoadingProp,
  onLogout: onLogoutProp,
}) => {
  // Receive authentication details from the parent route or props
  const parentSession = useOutletContext();

  const admin =
    adminProp !== undefined
      ? adminProp
      : parentSession?.admin ?? null;

  const authLoading =
    authLoadingProp ??
    parentSession?.authLoading ??
    false;

  const onLogout =
    onLogoutProp ??
    parentSession?.onLogout;

  // Sidebar states
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const { pathname } = useLocation();

  // Close mobile sidebar when navigating
  useEffect(() => {
    setMobileOpen(false);

    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "instant",
    });
  }, [pathname]);

  // Prevent admin pages from being indexed
  useEffect(() => {
    const previousTitle = document.title;

    document.title = "Admin Panel | OSICS";

    let robots = document.querySelector(
      'meta[name="robots"]'
    );

    const created = !robots;

    const previousContent =
      robots?.getAttribute("content");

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
        robots.setAttribute(
          "content",
          previousContent
        );
      } else {
        robots.removeAttribute("content");
      }
    };
  }, []);

  // Prevent background scrolling when mobile sidebar is open
  useEffect(() => {
    if (!mobileOpen) return;

    const previousOverflow =
      document.body.style.overflow;

    document.body.style.overflow = "hidden";

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
      }
    };

    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setMobileOpen(false);
      }
    };

    window.addEventListener(
      "keydown",
      handleEscape
    );

    window.addEventListener(
      "resize",
      handleResize
    );

    return () => {
      document.body.style.overflow =
        previousOverflow;

      window.removeEventListener(
        "keydown",
        handleEscape
      );

      window.removeEventListener(
        "resize",
        handleResize
      );
    };
  }, [mobileOpen]);

  return (
    <div
      className="
        relative flex min-h-dvh
        w-full bg-[#F0F6F8]
      "
    >
      {/* ADMIN SIDEBAR */}
      <AdminSidebar
        collapsed={collapsed}
        setCollapsed={setCollapsed}
        mobileOpen={mobileOpen}
        setMobileOpen={setMobileOpen}
        admin={admin}
        authLoading={authLoading}
      />

      {/* MAIN ADMIN WORKSPACE */}
      <div className="flex min-w-0 flex-1 flex-col">

        {/* ADMIN NAVBAR */}
        <AdminNavbar
          collapsed={collapsed}
          setCollapsed={setCollapsed}
          setMobileOpen={setMobileOpen}
          admin={admin}
          authLoading={authLoading}
          onLogout={onLogout}
        />

        {/* DYNAMIC PAGE CONTENT */}
        <main
          id="admin-main-content"
          className="
            min-w-0 flex-1
            p-4 sm:p-6 lg:p-8
          "
        >
          <div className="mx-auto w-full max-w-[1600px]">

            <Outlet
              context={{
                admin,
                authLoading,
                onLogout,
              }}
            />

          </div>
        </main>

        {/* ADMIN FOOTER */}
        <footer
          className="
            border-t border-slate-200
            bg-white/70 px-4 py-3
            text-center sm:px-6
          "
        >
          <p className="text-xs text-slate-500">
            © {new Date().getFullYear()} OSICS.
            Administration Portal.
          </p>
        </footer>

      </div>
    </div>
  );
};

export default AdminLayout;