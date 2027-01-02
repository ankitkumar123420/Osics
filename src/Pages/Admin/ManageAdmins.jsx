import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

import {
  CircleCheckBig,
  AlertCircle,
  RefreshCw,
  X,
} from "lucide-react";

import gsap from "gsap";
import { useGSAP } from "@gsap/react";

import AdminManagementHeader from "../../Components/Admin/ManageAdmins/AdminManagementHeader";

import AdminManagementStats from "../../Components/Admin/ManageAdmins/AdminManagementStats";

import AdminsTable from "../../Components/Admin/ManageAdmins/AdminsTable";

import CreateAdminModal from "../../Components/Admin/ManageAdmins/CreateAdminModal";

import AdminStatusModal from "../../Components/Admin/ManageAdmins/AdminStatusModal";

gsap.registerPlugin(useGSAP);

const ManageAdmins = ({
  fetchAdmins,
  createAdmin,
  updateAdminStatus,
}) => {
  const pageRef = useRef(null);
  const notificationRef = useRef(null);
  const requestRef = useRef(0);
  const controllerRef = useRef(null);

  // Administrator data
  const [admins, setAdmins] = useState([]);

  const [loading, setLoading] = useState(
    Boolean(fetchAdmins)
  );

  const [hasLoaded, setHasLoaded] = useState(false);
  const [error, setError] = useState("");

  // Modal management
  const [activeModal, setActiveModal] = useState(null);
  const [selectedAdmin, setSelectedAdmin] = useState(null);

  // Success notification
  const [notification, setNotification] = useState("");

  // Fetch administrator records
  const loadAdmins = useCallback(async () => {
    const requestId = ++requestRef.current;
    controllerRef.current?.abort();

    if (!fetchAdmins) {
      setLoading(false);
      setHasLoaded(false);
      setAdmins([]);
      setError("");
      return;
    }

    const controller = new AbortController();
    controllerRef.current = controller;

    setLoading(true);
    setError("");

    try {
      // Fetch real administrator accounts, canceling stale requests.
      const data = await fetchAdmins({
        signal: controller.signal,
      });

      if (requestId !== requestRef.current) return;

      if (!Array.isArray(data)) {
        throw new Error("Invalid administrator response.");
      }

      setAdmins(data);
      setHasLoaded(true);
    } catch (err) {
      if (
        controller.signal.aborted ||
        requestId !== requestRef.current
      ) return;

      setError(
        err?.message ||
          "Unable to load administrators. Please try again."
      );
    } finally {
      if (requestId === requestRef.current) {
        controllerRef.current = null;
        setLoading(false);
      }
    }
  }, [fetchAdmins]);

  // Initial data loading
  useEffect(() => {
    loadAdmins();

    return () => {
      requestRef.current += 1;
      controllerRef.current?.abort();
      controllerRef.current = null;
    };
  }, [loadAdmins]);

  // Calculate administrator statistics
  const stats = useMemo(() => {
    if (!hasLoaded) {
      return {};
    }

    return {
      total: admins.length,

      active: admins.filter(
        (admin) => admin.is_active === true
      ).length,

      inactive: admins.filter(
        (admin) => admin.is_active === false
      ).length,
    };
  }, [admins, hasLoaded]);

  // Refresh administrator records
  const handleRefresh = async () => {
    if (loading || activeModal || !fetchAdmins) {
      return;
    }

    await loadAdmins();
  };

  // Open create admin modal
  const handleOpenCreate = () => {
    if (loading || error || !hasLoaded || !createAdmin) return;

    setSelectedAdmin(null);
    setActiveModal("create");
  };

  // Open status confirmation modal
  const handleOpenStatus = (admin) => {
    if (
      loading ||
      error ||
      !hasLoaded ||
      !updateAdminStatus ||
      admin?.role !== "admin" ||
      typeof admin?.is_active !== "boolean"
    ) {
      return;
    }

    setSelectedAdmin(admin);
    setActiveModal("status");
  };

  // Close all modals
  const handleCloseModal = useCallback(() => {
    setActiveModal(null);
    setSelectedAdmin(null);
  }, []);

  // Create administrator
  const handleCreateAdmin = async (formData) => {
    if (!createAdmin) {
      throw new Error("Create admin API is not connected.");
    }

    /*
      Exact backend request:

      {
        name: "...",
        email: "...",
        password: "..."
      }
    */

    const createdAdmin = await createAdmin({
      name: formData.name,
      email: formData.email,
      password: formData.password,
    });

    // Validate backend response
    if (
      !createdAdmin?.id ||
      createdAdmin.role !== "admin" ||
      typeof createdAdmin.is_active !== "boolean"
    ) {
      throw new Error(
        "The new account could not be confirmed. Refresh the list before retrying."
      );
    }

    // Update administrator records
    setAdmins((previous) => {
      const alreadyExists = previous.some(
        (item) => item.id === createdAdmin.id
      );

      if (alreadyExists) {
        return previous.map((item) =>
          item.id === createdAdmin.id
            ? createdAdmin
            : item
        );
      }

      return [createdAdmin, ...previous];
    });

    setNotification(
      "Administrator created successfully."
    );
  };

  // Activate or deactivate administrator
  const handleUpdateStatus = async (
    adminId,
    payload
  ) => {
    if (!updateAdminStatus) {
      throw new Error("Admin status API is not connected.");
    }

    const currentAdmin = admins.find(
      (admin) => admin.id === adminId
    );

    if (!currentAdmin) {
      throw new Error("Administrator account not found.");
    }

    // Protect super admin accounts
    if (currentAdmin.role !== "admin") {
      throw new Error("This account cannot be modified.");
    }

    if (typeof payload.is_active !== "boolean") {
      throw new Error("Invalid account status.");
    }

    if (currentAdmin.is_active === payload.is_active) {
      throw new Error(
        "This administrator already has the selected status."
      );
    }

    /*
      Backend endpoint:

      /api/v1/admins/{admin_id}/status

      Exact request body:

      {
        is_active: true or false
      }
    */

    const updatedAdmin = await updateAdminStatus(
      adminId,
      {
        is_active: payload.is_active,
      }
    );

    if (
      !updatedAdmin ||
      updatedAdmin.id !== adminId ||
      updatedAdmin.is_active !== payload.is_active
    ) {
      throw new Error(
        "The account status could not be confirmed. Please refresh the list."
      );
    }

    // Update account after successful backend response
    setAdmins((previous) =>
      previous.map((admin) =>
        admin.id === adminId
          ? {
              ...admin,
              ...updatedAdmin,
            }
          : admin
      )
    );

    setNotification(
      payload.is_active
        ? "Administrator activated successfully."
        : "Administrator deactivated successfully."
    );
  };

  // Automatically dismiss notification
  useEffect(() => {
    if (!notification) return;

    const timer = window.setTimeout(() => {
      setNotification("");
    }, 3500);

    return () => window.clearTimeout(timer);
  }, [notification]);

  // Notification entrance animation
  useGSAP(
    () => {
      if (
        !notification ||
        !notificationRef.current
      ) {
        return;
      }

      const mm = gsap.matchMedia();

      mm.add(
        "(prefers-reduced-motion: no-preference)",
        () => {
          gsap.from(notificationRef.current, {
            opacity: 0,
            y: -15,
            scale: 0.96,
            duration: 0.4,
            ease: "power3.out",
            clearProps: "opacity,transform",
          });
        }
      );

      return () => mm.revert();
    },
    {
      scope: pageRef,
      dependencies: [notification],
      revertOnUpdate: true,
    }
  );

  return (
    <div
      ref={pageRef}
      className="
        relative min-w-0
        space-y-3
        sm:space-y-4
        lg:space-y-6
      "
    >
      {/* PAGE HEADER */}
      <AdminManagementHeader
        loading={loading}
        onCreate={
          createAdmin && hasLoaded && !loading && !error
            ? handleOpenCreate
            : undefined
        }
        onRefresh={
          fetchAdmins ? handleRefresh : undefined
        }
      />

      {/* STATISTICS */}
      <AdminManagementStats
        stats={stats}
        loading={loading}
      />

      {/* API CONNECTION INFORMATION */}
      {!fetchAdmins && (
        <div
          role="status"
          className="
            flex items-start gap-3
            rounded-xl border border-[#087F9C]/15
            bg-[#087F9C]/5 p-3 sm:p-4
          "
        >
          <AlertCircle
            size={18}
            aria-hidden="true"
            className="shrink-0 text-[#087F9C]"
          />

          <p className="text-xs leading-relaxed text-[#07566B]">
            Administrator records will be available
            after the backend API is connected.
          </p>
        </div>
      )}

      {/* ERROR STATE */}
      {error && (
        <div
          role="alert"
          className="
            flex flex-wrap items-center
            justify-between gap-3
            rounded-xl border border-red-100
            bg-red-50 p-4
          "
        >
          <div className="flex min-w-0 items-start gap-3">
            <AlertCircle
              size={20}
              aria-hidden="true"
              className="shrink-0 text-red-600"
            />

            <div className="min-w-0">
              <h2 className="text-sm font-semibold text-red-800">
                Unable to load administrators
              </h2>

              <p className="mt-1 break-words text-xs text-red-600">
                {error}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleRefresh}
            disabled={loading}
            className="
              inline-flex min-h-10
              cursor-pointer items-center
              justify-center gap-2
              rounded-lg bg-red-100 px-4

              text-xs font-semibold text-red-700
              transition-colors duration-300
              enabled:hover:bg-red-200

              disabled:cursor-not-allowed
              disabled:opacity-50

              focus-visible:outline-2
              focus-visible:outline-red-600
            "
          >
            <RefreshCw
              size={15}
              aria-hidden="true"
            />

            Try Again
          </button>
        </div>
      )}

      {/* ADMINISTRATOR TABLE */}
      {(!error || hasLoaded) && (
        <AdminsTable
          admins={admins}
          loading={loading}
          onStatusChange={
            updateAdminStatus && hasLoaded && !loading && !error
              ? handleOpenStatus
              : undefined
          }
        />
      )}

      {/* CREATE ADMIN MODAL */}
      <CreateAdminModal
        isOpen={activeModal === "create"}
        onClose={handleCloseModal}
        onConfirm={handleCreateAdmin}
      />

      {/* ACTIVATE / DEACTIVATE MODAL */}
      <AdminStatusModal
        isOpen={activeModal === "status"}
        admin={selectedAdmin}
        onClose={handleCloseModal}
        onConfirm={handleUpdateStatus}
      />

      {/* SUCCESS NOTIFICATION */}
      {notification && (
        <div
          ref={notificationRef}
          role="status"
          aria-live="polite"
          className="
            fixed inset-x-3 top-4 z-[150]
            mx-auto flex max-w-sm
            items-center gap-3

            rounded-2xl border border-emerald-100
            bg-white p-3

            shadow-[0_12px_40px_rgba(3,47,64,0.16)]

            sm:inset-x-auto
            sm:right-6 sm:top-6
            sm:mx-0 sm:p-4
          "
        >
          {/* NOTIFICATION ICON */}
          <div
            className="
              flex h-10 w-10 shrink-0
              items-center justify-center
              rounded-xl bg-emerald-50
              text-emerald-600
            "
          >
            <CircleCheckBig
              size={21}
              aria-hidden="true"
            />
          </div>

          {/* NOTIFICATION CONTENT */}
          <div className="min-w-0 flex-1">
            <p className="text-sm font-bold text-[#032F40]">
              Success
            </p>

            <p
              className="
                mt-0.5 break-words text-xs
                leading-relaxed text-slate-500
              "
            >
              {notification}
            </p>
          </div>

          {/* DISMISS NOTIFICATION */}
          <button
            type="button"
            onClick={() => setNotification("")}
            aria-label="Dismiss notification"
            className="
              flex h-9 w-9 shrink-0
              cursor-pointer items-center
              justify-center rounded-lg

              text-slate-400 transition-colors
              hover:bg-slate-100
              hover:text-slate-700

              focus-visible:outline-2
              focus-visible:outline-[#087F9C]
            "
          >
            <X size={17} aria-hidden="true" />
          </button>
        </div>
      )}
    </div>
  );
};

export default ManageAdmins;