import { useRef } from "react";
import { UsersRound, RefreshCw, BriefcaseBusiness } from "lucide-react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

const ApplicationsHeader = ({ onRefresh, loading = false }) => {
  const headerRef = useRef(null);

  useGSAP(
    () => {
      if (
        window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ) {
        return;
      }

      gsap.fromTo(
        ".application-header-item",
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.65,
          stagger: 0.12,
          ease: "power3.out",
        }
      );
    },
    { scope: headerRef }
  );

  return (
    <section
      ref={headerRef}
      aria-labelledby="applications-heading"
      className="
        relative isolate overflow-hidden rounded-2xl
        border border-[#087F9C]/10
        bg-linear-to-br from-white to-[#E5F4F7]
        p-5 sm:p-7 lg:p-8
        shadow-sm
      "
    >
      {/* Decorative circles */}
      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute -right-20 -top-28
          h-72 w-72 rounded-full border
          border-[#087F9C]/10
        "
      />

      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute -right-10 -top-20
          h-56 w-56 rounded-full border
          border-[#087F9C]/10
        "
      />

      <div className="relative flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0">
          {/* Badge */}
          <div
            className="
              application-header-item inline-flex
              items-center gap-2 rounded-full
              bg-[#087F9C]/10 px-3 py-1.5
              text-xs font-semibold text-[#07566B]
            "
          >
            <BriefcaseBusiness size={14} aria-hidden="true" />
            Recruitment Management
          </div>

          {/* Heading */}
          <h1
            id="applications-heading"
            className="
              application-header-item mt-3
              flex items-center gap-3
              text-2xl font-bold tracking-tight
              text-[#032F40] sm:text-3xl
            "
          >
            Job Applications

            <UsersRound
              size={28}
              className="shrink-0 text-[#C5A047]"
              aria-hidden="true"
            />
          </h1>

          {/* Description */}
          <p
            className="
              application-header-item mt-2
              max-w-xl text-sm leading-relaxed
              text-slate-600
            "
          >
            View, review and manage job applications submitted
            through your website.
          </p>
        </div>

        {/* Refresh button */}
        <button
          type="button"
          onClick={onRefresh}
          disabled={loading || !onRefresh}
          aria-busy={loading}
          className="
            application-header-item inline-flex
            shrink-0 cursor-pointer items-center
            justify-center gap-2 rounded-xl
            bg-linear-to-r from-[#087F9C] to-[#07566B]
            px-5 py-3 text-sm font-semibold text-white
            shadow-md transition-all duration-300
            hover:shadow-lg active:scale-95
            disabled:cursor-not-allowed disabled:opacity-50
            focus-visible:outline-2
            focus-visible:outline-offset-2
            focus-visible:outline-[#087F9C]
            motion-reduce:transition-none
          "
        >
          <RefreshCw
            size={17}
            aria-hidden="true"
            className={loading ? "motion-safe:animate-spin" : ""}
          />

          {loading ? "Refreshing..." : "Refresh"}
        </button>
      </div>

      {/* Bottom accent */}
      <div
        aria-hidden="true"
        className="
          absolute inset-x-0 bottom-0 h-0.5
          bg-linear-to-r from-[#087F9C]
          via-[#C5A047] to-transparent
        "
      />
    </section>
  );
};

export default ApplicationsHeader;