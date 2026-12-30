import { useRef } from "react";
import { Link } from "react-router-dom";

import {
  FolderKanban,
  Plus,
  ArrowUpRight,
} from "lucide-react";

import gsap from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

const ProjectsHeader = () => {
  const headerRef = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(
        "(prefers-reduced-motion: no-preference)",
        () => {
          gsap.from(".project-header-item", {
            y: 18,
            opacity: 0,
            duration: 0.6,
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
      aria-labelledby="manage-projects-title"
      className="
        relative isolate overflow-hidden
        rounded-2xl border border-[#087F9C]/10
        bg-linear-to-br
        from-white via-white to-[#E5F4F7]
        p-5 sm:p-6 lg:p-7
        shadow-[0_4px_20px_rgba(3,47,64,0.04)]
      "
    >
      {/* Decorative background */}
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
          flex flex-col gap-5
          sm:flex-row sm:items-center
          sm:justify-between
        "
      >
        {/* Page information */}
        <div className="min-w-0">
          <div
            className="
              project-header-item mb-2
              inline-flex items-center gap-1.5
              rounded-full bg-[#087F9C]/10
              px-3 py-1 text-xs font-semibold
              text-[#07566B]
            "
          >
            <FolderKanban
              size={14}
              aria-hidden="true"
            />

            Project Management
          </div>

          <h1
            id="manage-projects-title"
            className="
              project-header-item
              text-2xl font-bold tracking-tight
              text-[#063D4E] sm:text-3xl
            "
          >
            Manage Projects
          </h1>

          <p
            className="
              project-header-item mt-2
              max-w-xl text-sm leading-relaxed
              text-slate-500
            "
          >
            Add, update and manage infrastructure
            projects displayed on your website.
          </p>
        </div>

        {/* Add Project button */}
        <Link
          to="/admin/projects/add"
          className="
            project-header-item group relative isolate
            inline-flex w-full shrink-0
            items-center justify-center gap-2
            overflow-hidden rounded-xl
            bg-linear-to-r
            from-[#07566B] to-[#087F9C]
            px-5 py-3
            text-sm font-semibold text-white
            shadow-[0_5px_20px_rgba(8,127,156,0.20)]
            transition-all duration-300
            hover:shadow-[0_8px_25px_rgba(8,127,156,0.35)]
            motion-safe:hover:-translate-y-0.5
            motion-safe:active:scale-[0.98]
            motion-reduce:transition-none
            focus-visible:outline-2
            focus-visible:outline-offset-4
            focus-visible:outline-[#087F9C]
            sm:w-auto
          "
        >
          {/* Hover gradient */}
          <span
            aria-hidden="true"
            className="
              pointer-events-none absolute
              inset-0 -z-10 translate-y-full
              bg-linear-to-r
              from-[#043D4E] to-[#07566B]
              transition-transform duration-500
              group-hover:translate-y-0
              motion-reduce:hidden
            "
          />

          {/* Shine animation */}
          <span
            aria-hidden="true"
            className="
              pointer-events-none absolute
              inset-y-0 -left-full -z-10
              w-1/2 -skew-x-25
              bg-linear-to-r
              from-transparent via-white/30
              to-transparent
              transition-all duration-700
              group-hover:left-[150%]
              motion-reduce:hidden
            "
          />

          <Plus
            size={19}
            aria-hidden="true"
          />

          Add Project

          <ArrowUpRight
            size={16}
            aria-hidden="true"
            className="
              transition-transform duration-300
              motion-safe:group-hover:translate-x-0.5
              motion-safe:group-hover:-translate-y-0.5
            "
          />
        </Link>
      </div>

      {/* Bottom accent line */}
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

export default ProjectsHeader;