import {
  Navigate,
  Outlet,
  Link,
} from "react-router-dom";

import {
  ShieldCheck,
  LoaderCircle,
  AlertCircle,
  RefreshCw,
} from "lucide-react";

import { useAuth } from "../../../Context/AuthContext";

const ProtectedAdminRoute = () => {
  const {
    admin,
    authLoading,
    authError,
    isAuthenticated,
    refreshSession,
    logout,
  } = useAuth();

  // Session verification loading state
  if (authLoading) {
    return (
      <div
        role="status"
        className="
          flex min-h-dvh items-center
          justify-center bg-[#F0F6F8] px-4
        "
      >
        <div className="flex flex-col items-center text-center">
          <div
            className="
              relative flex h-20 w-20
              items-center justify-center
              rounded-2xl bg-white
              text-[#087F9C] shadow-sm
            "
          >
            <ShieldCheck
              size={36}
              strokeWidth={1.7}
              aria-hidden="true"
            />

            <LoaderCircle
              size={22}
              aria-hidden="true"
              className="
                absolute -bottom-2 -right-2
                rounded-full bg-white
                text-[#07566B]
                motion-safe:animate-spin
              "
            />
          </div>

          <h2 className="mt-6 text-lg font-bold text-[#032F40]">
            Verifying session
          </h2>

          <p className="mt-2 text-sm text-slate-500">
            Please wait while we verify your access.
          </p>
        </div>
      </div>
    );
  }

  // Backend connection or session verification error
  if (!isAuthenticated && authError) {
    return (
      <div
        className="
          flex min-h-dvh items-center
          justify-center bg-[#F0F6F8] p-4
        "
      >
        <div
          role="alert"
          className="
            w-full max-w-sm rounded-2xl
            border border-slate-200
            bg-white p-6 text-center shadow-sm
          "
        >
          <div
            className="
              mx-auto flex h-14 w-14
              items-center justify-center
              rounded-xl bg-red-50
              text-red-600
            "
          >
            <AlertCircle
              size={28}
              aria-hidden="true"
            />
          </div>

          <h2 className="mt-4 text-lg font-bold text-[#032F40]">
            Unable to verify session
          </h2>

          <p className="mt-2 text-sm text-slate-500">
            {authError}
          </p>

          <button
            type="button"
            onClick={() => refreshSession()}
            className="
              mt-5 inline-flex w-full
              cursor-pointer items-center
              justify-center gap-2 rounded-xl
              bg-[#087F9C] px-4 py-3
              text-sm font-semibold text-white
              transition-colors duration-300
              hover:bg-[#07566B]
            "
          >
            <RefreshCw size={16} aria-hidden="true" />

            Try Again
          </button>

          <Link
            to="/admin/login"
            className="
              mt-4 inline-block text-sm
              font-medium text-[#07566B]
              hover:underline
            "
          >
            Back to Login
          </Link>
        </div>
      </div>
    );
  }

  // Redirect unauthenticated users
  if (!isAuthenticated) {
    return (
      <Navigate
        to="/admin/login"
        replace
      />
    );
  }

  // Pass authenticated user to AdminLayout
  return (
    <>
      {authError && (
        <p
          role="alert"
          className="
            fixed inset-x-4 top-4 z-[150]
            mx-auto max-w-sm rounded-xl
            border border-red-200
            bg-red-50 p-3 text-sm
            text-red-700 shadow-md
          "
        >
          {authError}
        </p>
      )}

      <Outlet
        context={{
          admin,
          authLoading,
          onLogout: logout,
        }}
      />
    </>
  );
};

export default ProtectedAdminRoute;