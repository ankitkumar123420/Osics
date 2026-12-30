import { useRef } from "react";

import {
  Award,
  Plus,
  ShieldCheck,
  AlertCircle,
  RefreshCw,
  FolderOpen,
  Database,
} from "lucide-react";

import gsap from "gsap";
import { useGSAP } from "@gsap/react";

import CertificationCard from "./CertificationCard";

gsap.registerPlugin(useGSAP);

// Loading skeleton component.
const CertificationSkeleton = () => {
  return (
    <div
      aria-hidden="true"
      className="
        overflow-hidden rounded-2xl
        border border-slate-200 bg-white
        motion-safe:animate-pulse
      "
    >
      <div className="h-[250px] bg-slate-100 sm:h-[280px]" />

      <div className="space-y-4 p-5">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 shrink-0 rounded-xl bg-slate-100" />

          <div className="flex-1 space-y-2">
            <div className="h-4 w-3/4 rounded bg-slate-100" />
            <div className="h-3 w-1/2 rounded bg-slate-100" />
          </div>
        </div>

        <div className="h-px bg-slate-100" />

        <div className="grid grid-cols-3 gap-2">
          <div className="h-10 rounded-lg bg-slate-100" />
          <div className="h-10 rounded-lg bg-slate-100" />
          <div className="h-10 rounded-lg bg-slate-100" />
        </div>
      </div>
    </div>
  );
};

const CertificationGrid = ({
  certifications = [],
  loading = false,
  connected = false,
  error = "",
  onAdd,
  onView,
  onEdit,
  onDelete,
  onRetry,
}) => {
  const gridRef = useRef(null);

  // Animate cards when certification data changes.
  useGSAP(
    () => {
      if (
        loading ||
        error ||
        !connected ||
        !certifications.length
      ) {
        return;
      }

      const mm = gsap.matchMedia();

      mm.add(
        "(prefers-reduced-motion: no-preference)",
        () => {
          gsap.from(".certification-card", {
            opacity: 0,
            y: 20,
            duration: 0.6,
            stagger: 0.1,
            ease: "power3.out",
            clearProps: "transform,opacity",
          });
        }
      );

      return () => mm.revert();
    },
    {
      scope: gridRef,
      dependencies: [
        certifications,
        loading,
        error,
        connected,
      ],
      revertOnUpdate: true,
    }
  );

  const gridClasses = `
    grid min-w-0 grid-cols-1 gap-5
    md:grid-cols-2
    2xl:grid-cols-3
  `;

  return (
    <section
      ref={gridRef}
      aria-labelledby="all-certifications-heading"
      className="min-w-0 space-y-5"
    >
      {/* =====================================
          SECTION HEADER
      ===================================== */}

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div
            className="
              flex h-11 w-11 shrink-0
              items-center justify-center
              rounded-xl bg-[#B5A04C]/10
              text-[#948035]
            "
          >
            <Award size={23} aria-hidden="true" />
          </div>

          <div>
            <h2
              id="all-certifications-heading"
              className="text-xl font-bold text-[#063D4E]"
            >
              All Certifications
            </h2>

            <p className="mt-1 text-xs text-slate-500 sm:text-sm">
              Manage your company certification documents.
            </p>
          </div>
        </div>

        {/* Certification count */}
        {connected && !loading && !error && (
          <span
            className="
              inline-flex items-center gap-2
              rounded-lg border border-[#087F9C]/10
              bg-[#087F9C]/5 px-3 py-2
              text-xs font-semibold text-[#07566B]
            "
          >
            <ShieldCheck size={15} aria-hidden="true" />

            {certifications.length}{" "}
            {certifications.length === 1
              ? "Certification"
              : "Certifications"}
          </span>
        )}
      </div>

      {/* =====================================
          LOADING STATE
      ===================================== */}

      {loading ? (
        <div
          role="status"
          aria-busy="true"
          className={gridClasses}
        >
          <span className="sr-only">
            Loading certifications...
          </span>

          {Array.from({ length: 3 }, (_, index) => (
            <CertificationSkeleton key={index} />
          ))}
        </div>
      ) : error ? (
        /* =====================================
            ERROR STATE
        ===================================== */

        <div
          role="alert"
          className="
            flex flex-col items-center
            justify-center rounded-2xl
            border border-red-100
            bg-white px-5 py-12 text-center
          "
        >
          <div
            className="
              mb-4 flex h-16 w-16
              items-center justify-center
              rounded-2xl bg-red-50
              text-red-600
            "
          >
            <AlertCircle size={30} aria-hidden="true" />
          </div>

          <h3 className="text-lg font-bold text-[#063D4E]">
            Unable to Load Certifications
          </h3>

          <p className="mt-2 max-w-md text-sm text-slate-500">
            {error}
          </p>

          {onRetry && (
            <button
              type="button"
              onClick={onRetry}
              className="
                mt-5 inline-flex cursor-pointer
                items-center gap-2 rounded-xl
                border border-slate-200
                px-5 py-2.5 text-sm font-semibold
                text-[#07566B]
                transition-colors hover:bg-slate-50
                focus-visible:outline-2
                focus-visible:outline-[#087F9C]
              "
            >
              <RefreshCw size={16} aria-hidden="true" />
              Try Again
            </button>
          )}
        </div>
      ) : !connected || certifications.length === 0 ? (
        /* =====================================
            EMPTY / DISCONNECTED STATE
        ===================================== */

        <div
          className="
            relative isolate overflow-hidden
            rounded-2xl border border-slate-200/80
            bg-white px-5 py-16 text-center
            shadow-[0_4px_20px_rgba(3,47,64,0.04)]
          "
        >
          <div
            aria-hidden="true"
            className="
              pointer-events-none absolute
              top-1/2 left-1/2 -z-10
              h-64 w-64 -translate-x-1/2
              -translate-y-1/2 rounded-full
              bg-[#087F9C]/3 blur-3xl
            "
          />

          <div
            className="
              mx-auto mb-5 flex h-20 w-20
              items-center justify-center
              rounded-3xl border border-[#087F9C]/10
              bg-[#087F9C]/5 text-[#087F9C]
            "
          >
            {connected ? (
              <FolderOpen
                size={36}
                strokeWidth={1.5}
                aria-hidden="true"
              />
            ) : (
              <Database
                size={34}
                strokeWidth={1.5}
                aria-hidden="true"
              />
            )}
          </div>

          <h3 className="text-lg font-bold text-[#063D4E]">
            {connected
              ? "No Certifications Yet"
              : "Certification Data Unavailable"}
          </h3>

          <p
            className="
              mx-auto mt-2 max-w-md
              text-sm leading-relaxed text-slate-500
            "
          >
            {connected
              ? "Upload your first company certification to display it on your website."
              : "Certification documents will appear here once the backend is connected."}
          </p>

          {connected && onAdd && (
            <button
              type="button"
              onClick={onAdd}
              className="
                mt-6 inline-flex cursor-pointer
                items-center justify-center gap-2
                rounded-xl bg-linear-to-r
                from-[#07566B] to-[#087F9C]
                px-5 py-3 text-sm font-semibold
                text-white shadow-sm
                transition-all duration-300
                hover:shadow-lg
                motion-safe:hover:-translate-y-0.5
                focus-visible:outline-2
                focus-visible:outline-offset-4
                focus-visible:outline-[#087F9C]
              "
            >
              <Plus size={18} aria-hidden="true" />
              Add Certification
            </button>
          )}
        </div>
      ) : (
        /* =====================================
            CERTIFICATION CARDS
        ===================================== */

        <div className={gridClasses}>
          {certifications.map((certification) => (
            <CertificationCard
              key={certification.id}
              certification={certification}
              onView={onView}
              onEdit={onEdit}
              onDelete={onDelete}
            />
          ))}
        </div>
      )}
    </section>
  );
};

export default CertificationGrid;