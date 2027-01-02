import { useRef } from "react";
import { CalendarDays } from "lucide-react";

import gsap from "gsap";
import { useGSAP } from "@gsap/react";

import { useAuth } from "../../../Context/AuthContext";

gsap.registerPlugin(useGSAP);

const DashboardHeader = ({ adminName = "Admin" }) => {
  const headerRef = useRef(null);

  // Get authenticated administrator from backend
  const { admin } = useAuth();

  // Dynamic administrator name
  const displayName = admin?.name?.trim() || adminName;

  const currentDate = new Intl.DateTimeFormat("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Asia/Kolkata",
  }).format(new Date());

  // GSAP entrance animation
  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(
        "(prefers-reduced-motion: no-preference)",
        () => {
          gsap.from(".header-item", {
            y: 18,
            opacity: 0,
            duration: 0.7,
            stagger: 0.12,
            ease: "power3.out",
            clearProps: "transform,opacity",
          });
        }
      );

      return () => mm.revert();
    },
    { scope: headerRef }
  );

  return (
    <section
      ref={headerRef}
      aria-labelledby="dashboard-welcome"
      className="
        relative isolate overflow-hidden
        rounded-2xl border border-[#087F9C]/10
        bg-linear-to-br
        from-white via-white to-[#E5F4F7]
        p-4 sm:p-6 lg:p-7
        shadow-[0_4px_20px_rgba(3,47,64,0.04)]
      "
    >
      {/* DECORATIVE BACKGROUND */}
      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute
          -top-24 -right-16 -z-10
          h-64 w-64 rounded-full
          bg-[#087F9C]/5 blur-3xl
        "
      />

      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute
          -right-10 -bottom-24 -z-10
          h-64 w-64 rounded-full
          border-30 border-[#087F9C]/5
        "
      />

      <div
        className="
          flex flex-col gap-4
          md:flex-row md:items-center
          md:justify-between
        "
      >
        {/* DYNAMIC WELCOME MESSAGE */}
        <div className="min-w-0">
          <h1
            id="dashboard-welcome"
            className="
              header-item wrap-break-word
              text-xl font-bold tracking-tight
              text-[#063D4E]
              sm:text-2xl lg:text-3xl
            "
          >
            Welcome Back,{" "}
            <span className="text-[#087F9C]">
              {displayName}
            </span>
          </h1>

          <p
            className="
              header-item mt-2
              text-xs leading-relaxed
              text-slate-500 sm:text-sm
            "
          >
            Here's what's happening with your website.
            Manage your content from one place.
          </p>
        </div>

        {/* CURRENT DATE */}
        <div
          className="
            header-item flex w-fit max-w-full shrink-0
            items-center gap-3 rounded-xl
            border border-[#087F9C]/10
            bg-white/80 px-3 py-2.5
            shadow-sm sm:px-4 sm:py-3
          "
        >
          <div
            className="
              flex h-9 w-9 shrink-0
              items-center justify-center
              rounded-xl bg-[#087F9C]/10
              text-[#07566B]
              sm:h-10 sm:w-10
            "
          >
            <CalendarDays
              size={20}
              aria-hidden="true"
            />
          </div>

          <div className="min-w-0">
            <p
              className="
                text-[10px] font-semibold
                uppercase tracking-wider
                text-slate-400
              "
            >
              Today's Date
            </p>

            <p
              className="
                mt-0.5 text-xs font-semibold
                text-[#063D4E] sm:text-sm
              "
            >
              {currentDate}
            </p>
          </div>
        </div>
      </div>

      {/* BOTTOM ACCENT */}
      <div
        aria-hidden="true"
        className="
          absolute inset-x-0 bottom-0 h-0.75
          bg-linear-to-r
          from-[#07566B]
          via-[#087F9C]
          to-[#B5A04C]
        "
      />
    </section>
  );
};

export default DashboardHeader;