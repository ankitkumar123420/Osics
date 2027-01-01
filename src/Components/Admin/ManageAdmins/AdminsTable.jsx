import { useMemo, useRef, useState } from "react";

import {
  UsersRound,
  ShieldCheck,
  UserRound,
  UserRoundCheck,
  UserRoundX,
  Search,
  SearchX,
  X,
  CalendarDays,
  Inbox,
  LockKeyhole,
} from "lucide-react";

import gsap from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

// Format administrator initials
const getInitials = (name) => {
  return (
    String(name || "")
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((word) => word.charAt(0))
      .join("")
      .toUpperCase() || "?"
  );
};

// Format creation date
const formatDate = (value) => {
  if (!value) return "—";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return "—";
  }

  return date.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

// Role badge
const RoleBadge = ({ role }) => {
  const isSuperAdmin = role === "super_admin";

  const Icon = isSuperAdmin ? ShieldCheck : UserRound;

  return (
    <span
      className={`
        inline-flex w-fit items-center gap-1.5
        whitespace-nowrap rounded-full border
        px-2.5 py-1.5 text-[11px] font-semibold

        ${
          isSuperAdmin
            ? "border-amber-200 bg-amber-50 text-amber-700"
            : "border-[#087F9C]/15 bg-[#087F9C]/10 text-[#07566B]"
        }
      `}
    >
      <Icon size={13} aria-hidden="true" />

      {isSuperAdmin
        ? "Super Admin"
        : role === "admin"
          ? "Admin"
          : "Unknown"}
    </span>
  );
};

// Account status badge
const StatusBadge = ({ active }) => {
  const isActive = active === true;
  const isInactive = active === false;

  return (
    <span
      className={`
        inline-flex w-fit items-center gap-1.5
        rounded-full border px-2.5 py-1.5
        text-[11px] font-semibold

        ${
          isActive
            ? "border-emerald-100 bg-emerald-50 text-emerald-700"
            : isInactive
              ? "border-red-100 bg-red-50 text-red-600"
              : "border-slate-200 bg-slate-100 text-slate-500"
        }
      `}
    >
      <span
        aria-hidden="true"
        className="h-1.5 w-1.5 rounded-full bg-current"
      />

      {isActive
        ? "Active"
        : isInactive
          ? "Inactive"
          : "Unknown"}
    </span>
  );
};

// Administrator identity
const AdminIdentity = ({ admin }) => {
  const isSuperAdmin = admin.role === "super_admin";

  return (
    <div className="flex min-w-0 items-center gap-3">
      <div
        aria-hidden="true"
        className={`
          flex h-10 w-10 shrink-0
          items-center justify-center
          rounded-xl text-sm font-bold
          transition-all duration-300

          ${
            isSuperAdmin
              ? "bg-amber-100 text-amber-700"
              : "bg-[#087F9C]/10 text-[#07566B]"
          }

          motion-safe:group-hover:scale-105
        `}
      >
        {getInitials(admin.name)}
      </div>

      <div className="min-w-0">
        <p
          title={admin.name}
          className="
            truncate text-sm font-semibold
            text-[#032F40]
          "
        >
          {admin.name || "Unknown Admin"}
        </p>

        <p
          title={admin.email}
          className="
            mt-1 truncate text-xs
            text-slate-500
            @min-[850px]:hidden
          "
        >
          {admin.email || "Email unavailable"}
        </p>
      </div>
    </div>
  );
};

// Activate and deactivate action
const AdminStatusAction = ({
  admin,
  onStatusChange,
}) => {
  const isProtected =
    admin.role !== "admin" ||
    typeof admin.is_active !== "boolean";

  if (isProtected) {
    return (
      <span
        className="
          inline-flex items-center gap-1.5
          rounded-lg bg-slate-100
          px-3 py-2 text-xs
          font-medium text-slate-500
        "
      >
        <LockKeyhole size={14} aria-hidden="true" />

        Protected
      </span>
    );
  }

  const isActive = admin.is_active;
  const Icon = isActive
    ? UserRoundX
    : UserRoundCheck;

  return (
    <button
      type="button"
      disabled={!onStatusChange}
      onClick={() => onStatusChange?.(admin)}
      aria-label={
        `${isActive ? "Deactivate" : "Activate"} ${admin.name}`
      }
      className={`
        group inline-flex min-h-10
        cursor-pointer items-center
        justify-center gap-1.5
        whitespace-nowrap rounded-lg border
        px-3 py-2 text-xs font-semibold

        transition-all duration-300
        motion-safe:enabled:hover:-translate-y-0.5
        motion-safe:enabled:active:scale-95

        disabled:cursor-not-allowed
        disabled:opacity-50

        focus-visible:outline-2
        focus-visible:outline-offset-2
        focus-visible:outline-[#087F9C]

        motion-reduce:transition-none

        ${
          isActive
            ? `
              border-red-100 bg-red-50
              text-red-600
              enabled:hover:border-red-600
              enabled:hover:bg-red-600
              enabled:hover:text-white
            `
            : `
              border-emerald-100 bg-emerald-50
              text-emerald-600
              enabled:hover:border-emerald-600
              enabled:hover:bg-emerald-600
              enabled:hover:text-white
            `
        }
      `}
    >
      <Icon size={16} aria-hidden="true" />

      {isActive ? "Deactivate" : "Activate"}
    </button>
  );
};

const AdminsTable = ({
  admins = [],
  loading = false,
  onStatusChange,
}) => {
  const sectionRef = useRef(null);
  const searchRef = useRef(null);

  const [search, setSearch] = useState("");

  // Filter administrators
  const filteredAdmins = useMemo(() => {
    const query = search.trim().toLowerCase();

    if (!query) return admins;

    return admins.filter((admin) =>
      [admin.name, admin.email].some((value) =>
        String(value ?? "")
          .toLowerCase()
          .includes(query)
      )
    );
  }, [admins, search]);

  // Entrance animation
  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(
        "(prefers-reduced-motion: no-preference)",
        () => {
          gsap.from(sectionRef.current, {
            opacity: 0,
            y: 15,
            duration: 0.5,
            ease: "power3.out",
            clearProps: "opacity,transform",
          });
        }
      );

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  const headingClass = `
    px-4 py-4 text-left text-[11px]
    font-bold uppercase tracking-wide
    text-slate-500
  `;

  const cellClass = "px-4 py-4 align-middle";

  return (
    <section
      ref={sectionRef}
      aria-labelledby="admins-table-heading"
      aria-busy={loading}
      className="
        @container min-w-0 overflow-hidden
        rounded-2xl border border-slate-200/80
        bg-white shadow-sm
      "
    >
      {/* TABLE HEADER */}
      <div
        className="
          flex flex-col gap-3
          border-b border-slate-100
          p-4 sm:p-5

          @min-[650px]:flex-row
          @min-[650px]:items-center
          @min-[650px]:justify-between
        "
      >
        <div className="flex min-w-0 items-center gap-3">
          <div
            className="
              flex h-10 w-10 shrink-0
              items-center justify-center
              rounded-xl bg-[#087F9C]/10
              text-[#07566B]
            "
          >
            <UsersRound size={21} aria-hidden="true" />
          </div>

          <div className="min-w-0">
            <h2
              id="admins-table-heading"
              className="text-base font-bold text-[#032F40]"
            >
              Administrator Records
            </h2>

            <p
              aria-live="polite"
              className="mt-0.5 text-xs text-slate-500"
            >
              {loading
                ? "Loading administrators..."
                : `${filteredAdmins.length} administrator${filteredAdmins.length === 1 ? "" : "s"}`}
            </p>
          </div>
        </div>

        {/* COMPACT SEARCH */}
        <div className="relative w-full @min-[650px]:w-64">
          <Search
            size={17}
            aria-hidden="true"
            className="
              pointer-events-none absolute
              left-3 top-1/2
              -translate-y-1/2 text-slate-400
            "
          />

          <input
            ref={searchRef}
            type="search"
            value={search}
            onChange={(event) =>
              setSearch(event.target.value)
            }
            aria-label="Search administrators"
            placeholder="Search name or email..."
            autoComplete="off"
            className="
              h-11 w-full min-w-0
              rounded-xl border border-slate-200
              bg-slate-50 pl-10 pr-10

              text-base text-slate-700
              placeholder:text-xs
              sm:text-sm

              outline-none transition-colors
              duration-300

              focus:border-[#087F9C]
              focus:bg-white focus:ring-2
              focus:ring-[#087F9C]/10

              [&::-webkit-search-cancel-button]:appearance-none
            "
          />

          {search && (
            <button
              type="button"
              aria-label="Clear administrator search"
              onClick={() => {
                setSearch("");
                searchRef.current?.focus();
              }}
              className="
                absolute right-1 top-1/2
                flex h-9 w-9 -translate-y-1/2
                cursor-pointer items-center
                justify-center rounded-lg
                text-slate-400
                hover:bg-slate-200
                hover:text-slate-700
              "
            >
              <X size={16} aria-hidden="true" />
            </button>
          )}
        </div>
      </div>

      {/* LOADING STATE */}
      {loading ? (
        <div role="status" className="space-y-3 p-4">
          <span className="sr-only">
            Loading administrators
          </span>

          {Array.from({ length: 3 }).map((_, index) => (
            <div
              key={index}
              aria-hidden="true"
              className="
                flex items-center gap-3
                rounded-xl border border-slate-100
                p-4 motion-safe:animate-pulse
              "
            >
              <div className="h-10 w-10 shrink-0 rounded-xl bg-slate-100" />

              <div className="flex-1 space-y-2">
                <div className="h-4 w-1/3 rounded bg-slate-100" />
                <div className="h-3 w-2/3 rounded bg-slate-100" />
              </div>

              <div className="h-8 w-20 rounded-lg bg-slate-100" />
            </div>
          ))}
        </div>
      ) : filteredAdmins.length === 0 ? (
        /* EMPTY STATE */
        <div className="px-4 py-12 text-center sm:py-16">
          <div
            className="
              mx-auto mb-4 flex h-16 w-16
              items-center justify-center
              rounded-2xl bg-[#087F9C]/10
              text-[#087F9C]
            "
          >
            {search.trim() ? (
              <SearchX size={30} strokeWidth={1.5} />
            ) : (
              <Inbox size={30} strokeWidth={1.5} />
            )}
          </div>

          <h3 className="text-base font-bold text-[#032F40]">
            {search.trim()
              ? "No matching administrators"
              : "No administrator records"}
          </h3>

          <p className="mt-2 text-sm text-slate-500">
            {search.trim()
              ? "Try searching with another name or email."
              : "Administrator accounts will appear here."}
          </p>
        </div>
      ) : (
        <>
          {/* DESKTOP TABLE */}
          <div className="hidden @min-[850px]:block">
            <table className="w-full table-fixed border-collapse">
              <caption className="sr-only">
                Administrator accounts
              </caption>

              <thead className="bg-slate-50">
                <tr>
                  <th scope="col" className={`${headingClass} w-[21%]`}>
                    Name
                  </th>

                  <th scope="col" className={`${headingClass} w-[23%]`}>
                    Email
                  </th>

                  <th scope="col" className={`${headingClass} w-[15%]`}>
                    Role
                  </th>

                  <th scope="col" className={`${headingClass} w-[12%]`}>
                    Status
                  </th>

                  <th scope="col" className={`${headingClass} w-[13%]`}>
                    Created On
                  </th>

                  <th scope="col" className={`${headingClass} w-[16%]`}>
                    Action
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100">
                {filteredAdmins.map((admin) => (
                  <tr
                    key={admin.id}
                    className="
                      group transition-colors duration-300
                      hover:bg-[#087F9C]/[0.035]
                    "
                  >
                    <td className={cellClass}>
                      <AdminIdentity admin={admin} />
                    </td>

                    <td className={cellClass}>
                      <p className="break-all text-xs text-slate-600">
                        {admin.email || "—"}
                      </p>
                    </td>

                    <td className={cellClass}>
                      <RoleBadge role={admin.role} />
                    </td>

                    <td className={cellClass}>
                      <StatusBadge active={admin.is_active} />
                    </td>

                    <td className={cellClass}>
                      <span className="text-xs text-slate-500">
                        {formatDate(admin.created_at)}
                      </span>
                    </td>

                    <td className={cellClass}>
                      <AdminStatusAction
                        admin={admin}
                        onStatusChange={onStatusChange}
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* MOBILE AND TABLET CARDS */}
          <div
            className="
              grid grid-cols-1 gap-3 p-3

              @min-[520px]:grid-cols-2
              @min-[850px]:hidden
            "
          >
            {filteredAdmins.map((admin) => (
              <article
                key={admin.id}
                className="
                  group min-w-0 rounded-xl
                  border border-slate-200
                  bg-white p-3

                  transition-all duration-300
                  hover:border-[#087F9C]/25
                  hover:shadow-md
                "
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0 flex-1">
                    <AdminIdentity admin={admin} />
                  </div>

                  <StatusBadge active={admin.is_active} />
                </div>

                <div className="mt-3 flex flex-wrap items-center gap-2">
                  <RoleBadge role={admin.role} />

                  <span className="flex items-center gap-1 text-[11px] text-slate-500">
                    <CalendarDays
                      size={13}
                      aria-hidden="true"
                      className="text-[#087F9C]"
                    />

                    {formatDate(admin.created_at)}
                  </span>
                </div>

                <div
                  className="
                    mt-3 flex items-center
                    justify-between gap-2
                    border-t border-slate-100 pt-3
                  "
                >
                  <span className="text-xs text-slate-500">
                    Account Access
                  </span>

                  <AdminStatusAction
                    admin={admin}
                    onStatusChange={onStatusChange}
                  />
                </div>
              </article>
            ))}
          </div>
        </>
      )}
    </section>
  );
};

export default AdminsTable;