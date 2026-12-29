import { useEffect, useState } from "react";
import { Outlet, useLocation } from "react-router-dom";

import AdminSidebar from "../Components/Admin/Common/AdminSidebar";
import AdminNavbar from "../Components/Admin/Common/AdminNavbar";

const AdminLayout = () => {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const { pathname } = useLocation();

  // Close mobile sidebar when navigating
  useEffect(() => {
    setMobileOpen(false);
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname]);

  // Prevent admin pages from being indexed
  useEffect(() => {
    const previousTitle = document.title;

    document.title = "Admin Panel | OSICS";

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

  // Prevent background scrolling when mobile sidebar is open
  useEffect(() => {
    if (!mobileOpen) return;

    const previousOverflow = document.body.style.overflow;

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

    window.addEventListener("keydown", handleEscape);
    window.addEventListener("resize", handleResize);

    return () => {
      document.body.style.overflow = previousOverflow;

      window.removeEventListener("keydown", handleEscape);
      window.removeEventListener("resize", handleResize);
    };
  }, [mobileOpen]);

  return (
    <div className="relative flex min-h-dvh w-full bg-[#F0F6F8]">

      {/* ADMIN SIDEBAR */}
      <AdminSidebar
        collapsed={collapsed}
        setCollapsed={setCollapsed}
        mobileOpen={mobileOpen}
        setMobileOpen={setMobileOpen}
      />

      {/* MAIN ADMIN WORKSPACE */}
      <div className="flex min-w-0 flex-1 flex-col">

        {/* ADMIN NAVBAR */}
        <AdminNavbar
          collapsed={collapsed}
          setCollapsed={setCollapsed}
          setMobileOpen={setMobileOpen}
        />

        {/* DYNAMIC PAGE CONTENT */}
        <main
          id="admin-main-content"
          className="
            min-w-0 flex-1
            p-4
            sm:p-6
            lg:p-8
          "
        >
          <div className="mx-auto w-full max-w-[1600px]">
            <Outlet />
          </div>
        </main>

        {/* ADMIN FOOTER */}
        <footer className="border-t border-slate-200 bg-white/70 px-4 py-3 text-center sm:px-6">
          <p className="text-xs text-slate-500">
            © {new Date().getFullYear()} OSICS. Administration Portal.
          </p>
        </footer>

      </div>
    </div>
  );
};

export default AdminLayout;