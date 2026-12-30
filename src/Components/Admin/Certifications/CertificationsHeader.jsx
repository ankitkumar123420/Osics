import { useRef } from "react";

import {
  Award,
  Plus,
  ArrowUpRight,
  ShieldCheck,
} from "lucide-react";

import gsap from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

const CertificationsHeader = ({ onAdd }) => {
  const headerRef = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(
        "(prefers-reduced-motion: no-preference)",
        () => {
          gsap.from(".certification-header-item", {
            opacity: 0,
            y: 18,
            duration: 0.65,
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
      aria-labelledby="certifications-heading"
      className="
        relative isolate overflow-hidden
        rounded-2xl border border-[#087F9C]/10
        bg-linear-to-br
        from-white via-white to-[#E5F4F7]
        p-5 sm:p-6 lg:p-7
        shadow-[0_4px_20px_rgba(3,47,64,0.04)]
      "
    >
      {/* Decorative elements */}
      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute
          -top-20 -right-16 -z-10
          h-64 w-64 rounded-full
          border border-[#087F9C]/10
        "
      />

      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute
          -top-10 -right-6 -z-10
          h-44 w-44 rounded-full
          border border-[#087F9C]/10
        "
      />

      <div
        className="
          flex flex-col gap-5
          sm:flex-row sm:items-center
          sm:justify-between
        "
      >
        {/* Header content */}
        <div className="min-w-0">
          <div
            className="
              certification-header-item
              mb-3 inline-flex items-center gap-2
              rounded-full border border-[#087F9C]/10
              bg-[#087F9C]/5 px-3 py-1.5
              text-[11px] font-semibold
              tracking-wide text-[#07566B]
            "
          >
            <ShieldCheck size={14} aria-hidden="true" />
            Certification Management
          </div>

          <div
            className="
              certification-header-item
              flex items-center gap-3
            "
          >
            <div
              className="
                flex h-12 w-12 shrink-0
                items-center justify-center
                rounded-xl bg-[#B5A04C]/15
                text-[#948035]
              "
            >
              <Award size={25} aria-hidden="true" />
            </div>

            <h1
              id="certifications-heading"
              className="
                text-2xl font-bold tracking-tight
                text-[#063D4E]
                sm:text-3xl
              "
            >
              Manage Certifications
            </h1>
          </div>

          <p
            className="
              certification-header-item
              mt-3 max-w-xl text-sm
              leading-relaxed text-slate-500
            "
          >
            Upload, update and manage company certifications
            displayed on your website.
          </p>
        </div>

        {/* Add certification button */}
        <button
          type="button"
          onClick={onAdd}
          disabled={!onAdd}
          className="
            certification-header-item
            group relative isolate
            inline-flex shrink-0 items-center
            justify-center gap-2 overflow-hidden
            rounded-xl bg-linear-to-r
            from-[#07566B] to-[#087F9C]
            px-5 py-3.5 text-sm font-semibold
            text-white
            shadow-[0_5px_20px_rgba(8,127,156,0.20)]
            transition-all duration-300
            enabled:cursor-pointer
            enabled:hover:shadow-lg
            disabled:cursor-not-allowed
            disabled:opacity-60
            focus-visible:outline-2
            focus-visible:outline-offset-4
            focus-visible:outline-[#087F9C]
          "
        >
          {/* Shine effect */}
          <span
            aria-hidden="true"
            className="
              pointer-events-none absolute inset-y-0
              -left-full -z-10 w-1/2 skew-x-[-20deg]
              bg-white/15 transition-all duration-700
              motion-safe:group-hover:left-[150%]
            "
          />

          <Plus size={19} aria-hidden="true" />

          Add Certification

          <ArrowUpRight
            size={16}
            aria-hidden="true"
            className="
              transition-transform duration-300
              motion-safe:group-hover:translate-x-0.5
              motion-safe:group-hover:-translate-y-0.5
            "
          />
        </button>
      </div>

      {/* Brand accent line */}
      <div
        aria-hidden="true"
        className="
          absolute inset-x-0 bottom-0 h-0.75
          bg-linear-to-r
          from-[#07566B] via-[#087F9C]
          to-[#B5A04C]
        "
      />
    </section>
  );
};

export default CertificationsHeader;