import {
  Navigate,
  Outlet,
  useOutletContext,
} from "react-router-dom";

import {
  ShieldCheck,
  LoaderCircle,
} from "lucide-react";

const SuperAdminRoute = ({ children }) => {
  // Receive authenticated admin from parent layout
  const context = useOutletContext();

  const admin = context?.admin ?? null;

  const authLoading =
    context?.authLoading ?? false;

  // Wait until the session has been checked
  if (authLoading) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="
          flex min-h-[50vh]
          items-center justify-center
          px-4
        "
      >
        <div className="flex flex-col items-center text-center">
          <div
            className="
              relative flex h-16 w-16
              items-center justify-center
              rounded-2xl bg-[#087F9C]/10
              text-[#07566B]
            "
          >
            <ShieldCheck
              size={30}
              strokeWidth={1.7}
              aria-hidden="true"
            />

            <LoaderCircle
              size={19}
              aria-hidden="true"
              className="
                absolute -bottom-2 -right-2
                rounded-full bg-white
                text-[#087F9C]
                motion-safe:animate-spin
              "
            />
          </div>

          <p
            className="
              mt-5 text-sm font-semibold
              text-[#032F40]
            "
          >
            Verifying administrator access
          </p>

          <p className="mt-1 text-xs text-slate-500">
            Please wait...
          </p>
        </div>
      </div>
    );
  }

  // User is not authenticated
  if (!admin) {
    return (
      <Navigate
        to="/admin/login"
        replace
      />
    );
  }

  // Deny inactive administrator accounts
  if (admin.is_active !== true) {
    return (
      <Navigate
        to="/admin/login"
        replace
      />
    );
  }

  // Regular administrators cannot access this page
  if (admin.role !== "super_admin") {
    return (
      <Navigate
        to="/admin/dashboard"
        replace
      />
    );
  }

  // Allow super admin access
  return children ?? <Outlet context={context} />;
};

export default SuperAdminRoute;