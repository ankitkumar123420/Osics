import { useRef } from "react";

import {
  Mail,
  MessageSquareText,
  RefreshCw,
} from "lucide-react";

import gsap from "gsap";
import { useGSAP } from "@gsap/react";

const EnquiriesHeader = ({
  onRefresh,
  loading = false,
}) => {
  const containerRef = useRef(null);

  // HEADER ENTRANCE ANIMATION
  useGSAP(
    () => {
      if (
        window.matchMedia(
          "(prefers-reduced-motion: reduce)"
        ).matches
      ) {
        return;
      }

      gsap.fromTo(
        ".enquiry-header-item",
        {
          opacity: 0,
          y: 20,
        },
        {
          opacity: 1,
          y: 0,
          duration: 0.65,
          stagger: 0.12,
          ease: "power3.out",
          clearProps: "transform,opacity",
        }
      );
    },
    { scope: containerRef }
  );

  return (
    <section
      ref={containerRef}
      aria-labelledby="enquiries-heading"
      className="
        relative overflow-hidden rounded-2xl
        border border-[#087F9C]/10
        bg-linear-to-br from-white
        via-white to-[#E5F4F7]
        p-5 shadow-sm sm:p-7 lg:p-8
      "
    >
      {/* DECORATIVE BACKGROUND */}
      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute
          -right-16 -top-24 h-64 w-64
          rounded-full border-[35px]
          border-[#087F9C]/5
        "
      />

      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute
          -bottom-24 right-28 h-48 w-48
          rounded-full border-[25px]
          border-[#C5A047]/5
        "
      />

      {/* HEADER CONTENT */}
      <div
        className="
          relative z-10 flex flex-col gap-5
          sm:flex-row sm:items-center
          sm:justify-between
        "
      >
        <div className="min-w-0">
          {/* SECTION BADGE */}
          <div
            className="
              enquiry-header-item
              inline-flex items-center gap-2
              rounded-full bg-[#087F9C]/10
              px-3 py-1.5 text-xs font-semibold
              text-[#07566B]
            "
          >
            <MessageSquareText
              size={15}
              aria-hidden="true"
            />

            Client Communication
          </div>

          {/* PAGE TITLE */}
          <h1
            id="enquiries-heading"
            className="
              enquiry-header-item mt-3
              flex flex-wrap items-center gap-3
              text-2xl font-bold tracking-tight
              text-[#032F40] sm:text-3xl
            "
          >
            Contact Enquiries

            <Mail
              size={28}
              strokeWidth={1.8}
              className="text-[#C5A047]"
              aria-hidden="true"
            />
          </h1>

          {/* DESCRIPTION */}
          <p
            className="
              enquiry-header-item mt-2
              max-w-xl text-sm leading-relaxed
              text-slate-500
            "
          >
            View and manage incoming client enquiries,
            business opportunities and follow-ups.
          </p>
        </div>

        {/* REFRESH BUTTON */}
        <div className="enquiry-header-item shrink-0">
          <button
            type="button"
            onClick={onRefresh}
            disabled={loading || !onRefresh}
            aria-busy={loading}
            className="
              inline-flex min-h-11 w-full
              cursor-pointer items-center
              justify-center gap-2.5 rounded-xl
              bg-linear-to-r from-[#07566B]
              to-[#087F9C] px-5 py-3
              text-sm font-semibold text-white
              shadow-md transition-all duration-300
              hover:shadow-lg hover:brightness-110
              motion-safe:hover:-translate-y-0.5
              disabled:cursor-not-allowed
              disabled:opacity-50
              disabled:translate-y-0
              focus-visible:outline-2
              focus-visible:outline-offset-2
              focus-visible:outline-[#087F9C]
              sm:w-auto
            "
          >
            <RefreshCw
              size={18}
              strokeWidth={2}
              aria-hidden="true"
              className={
                loading
                  ? "motion-safe:animate-spin"
                  : ""
              }
            />

            {loading ? "Refreshing..." : "Refresh"}
          </button>
        </div>
      </div>

      {/* BOTTOM ACCENT */}
      <div
        aria-hidden="true"
        className="
          absolute bottom-0 left-0
          h-[3px] w-full
          bg-linear-to-r from-[#087F9C]
          via-[#C5A047] to-transparent
        "
      />
    </section>
  );
};

export default EnquiriesHeader;