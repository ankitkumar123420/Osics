import { useRef } from "react";

import {
  ShieldCheck,
  UserRoundPlus,
  RefreshCw,
} from "lucide-react";

import gsap from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

const AdminManagementHeader = ({
  onCreate,
  onRefresh,
  loading = false,
}) => {
  const headerRef = useRef(null);

  // GSAP entrance animation
  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(
        "(prefers-reduced-motion: no-preference)",
        () => {
          gsap.from(".admin-management-header-item", {
            opacity: 0,
            y: 15,
            duration: 0.5,
            stagger: 0.1,
            ease: "power3.out",
            clearProps: "opacity,transform",
          });
        }
      );

      return () => mm.revert();
    },
    { scope: headerRef }
  );

  return (
    <header
      ref={headerRef}
      className="
        @container relative min-w-0
        overflow-hidden rounded-2xl
        border border-[#087F9C]/15

        bg-linear-to-br
        from-white via-white
        to-[#087F9C]/5

        p-4 shadow-sm
        sm:p-5 lg:p-6
      "
    >
      {/* DECORATIVE BACKGROUND */}
      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute
          -right-14 -top-20
          h-56 w-56 rounded-full
          bg-[#087F9C]/5 blur-3xl
        "
      />

      {/* HEADER LAYOUT */}
      <div
        className="
          relative flex flex-col gap-4

          @min-[650px]:flex-row
          @min-[650px]:items-center
          @min-[650px]:justify-between
        "
      >
        {/* LEFT SECTION */}
        <div
          className="
            admin-management-header-item
            flex min-w-0 items-center gap-3
            sm:gap-4
          "
        >
          {/* HEADER ICON */}
          <div
            className="
              group flex h-11 w-11 shrink-0
              items-center justify-center
              rounded-xl

              bg-linear-to-br
              from-[#087F9C] to-[#07566B]
              text-white

              shadow-[0_5px_16px_rgba(8,127,156,0.2)]

              transition-transform duration-300
              motion-safe:hover:scale-105

              sm:h-14 sm:w-14
              sm:rounded-2xl

              motion-reduce:transition-none
            "
          >
            <ShieldCheck
              aria-hidden="true"
              strokeWidth={1.7}
              className="
                h-6 w-6
                sm:h-7 sm:w-7
              "
            />
          </div>

          {/* HEADER TITLE */}
          <div className="min-w-0">
            <h1
              className="
                text-lg font-bold
                tracking-tight text-[#032F40]
                sm:text-2xl
              "
            >
              Manage Admins
            </h1>

            <p
              className="
                mt-1 text-xs leading-relaxed
                text-slate-500
                sm:text-sm
              "
            >
              Manage administrator accounts and access.
            </p>
          </div>
        </div>

        {/* RIGHT SECTION */}
        <div
          className="
            admin-management-header-item
            flex items-center gap-2.5
            @min-[650px]:shrink-0
          "
        >
          {/* REFRESH BUTTON */}
          <button
            type="button"
            onClick={onRefresh}
            disabled={loading || !onRefresh}
            aria-label="Refresh administrator records"
            title="Refresh"
            className="
              group flex h-11 w-11 shrink-0
              cursor-pointer items-center
              justify-center rounded-xl

              border border-slate-200
              bg-white text-[#07566B]

              transition-all duration-300

              enabled:hover:border-[#087F9C]/40
              enabled:hover:bg-[#087F9C]/5
              enabled:hover:shadow-sm

              disabled:cursor-not-allowed
              disabled:opacity-50

              focus-visible:outline-2
              focus-visible:outline-offset-2
              focus-visible:outline-[#087F9C]

              motion-reduce:transition-none
            "
          >
            <RefreshCw
              size={18}
              aria-hidden="true"
             className={`transition-transform duration-500 motion-reduce:transition-none
             ${
                    loading
                 ? "motion-safe:animate-spin"
                 : "motion-safe:group-hover:rotate-180"
                 }
            `}
            />
          </button>

          {/* CREATE ADMIN BUTTON */}
          <button
            type="button"
            onClick={onCreate}
            disabled={loading || !onCreate}
            className="
              group relative isolate
              inline-flex h-11 min-w-0 flex-1
              cursor-pointer items-center
              justify-center gap-2

              overflow-hidden rounded-xl
              bg-linear-to-r
              from-[#087F9C] to-[#07566B]

              px-4 text-xs font-semibold
              text-white shadow-sm

              transition-all duration-300

              enabled:hover:shadow-[0_6px_20px_rgba(8,127,156,0.3)]
              motion-safe:enabled:hover:-translate-y-0.5
              motion-safe:enabled:active:scale-95

              disabled:cursor-not-allowed
              disabled:opacity-50

              focus-visible:outline-2
              focus-visible:outline-offset-2
              focus-visible:outline-[#087F9C]

              @min-[650px]:flex-none
              sm:px-5 sm:text-sm

              motion-reduce:transition-none
            "
          >
            {/* SHINE EFFECT */}
            <span
              aria-hidden="true"
              className="
                pointer-events-none absolute
                inset-y-0 -left-full
                w-1/2 -skew-x-12

                bg-linear-to-r
                from-transparent via-white/25
                to-transparent

                transition-all duration-700
                motion-safe:group-hover:left-[150%]
                motion-reduce:transition-none
              "
            />

            <UserRoundPlus
              size={18}
              aria-hidden="true"
              className="
                shrink-0 transition-transform
                duration-300
                motion-safe:group-hover:scale-110
              "
            />

            <span className="relative">
              Create Admin
            </span>
          </button>
        </div>
      </div>
    </header>
  );
};

export default AdminManagementHeader;