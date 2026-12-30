import { useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, FolderPlus } from "lucide-react";

import gsap from "gsap";
import { useGSAP } from "@gsap/react";

import ProjectForm from "../../Components/Admin/Projects/ProjectForm";

gsap.registerPlugin(useGSAP);

const AddProject = () => {
  const pageRef = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(
        "(prefers-reduced-motion: no-preference)",
        () => {
          gsap.from(".add-project-item", {
            y: 20,
            opacity: 0,
            duration: 0.65,
            stagger: 0.12,
            ease: "power3.out",
            clearProps: "transform,opacity",
          });
        }
      );

      return () => mm.revert();
    },
    { scope: pageRef }
  );

  return (
    <div ref={pageRef} className="min-w-0 space-y-6">
      {/* Page header */}
      <section
        aria-labelledby="add-project-title"
        className="
          add-project-item relative isolate overflow-hidden
          rounded-2xl border border-[#087F9C]/10
          bg-linear-to-br
          from-white via-white to-[#E5F4F7]
          p-5 sm:p-6 lg:p-7
          shadow-[0_4px_20px_rgba(3,47,64,0.04)]
        "
      >
        <Link
          to="/admin/projects"
          className="
            group mb-4 inline-flex items-center gap-2
            text-xs font-semibold text-[#07566B]
            hover:text-[#087F9C]
            focus-visible:outline-2
            focus-visible:outline-[#087F9C]
          "
        >
          <ArrowLeft
            size={16}
            aria-hidden="true"
            className="
              transition-transform
              motion-safe:group-hover:-translate-x-1
            "
          />

          Back to Projects
        </Link>

        <div className="flex items-center gap-4">
          <div
            className="
              flex h-13 w-13 shrink-0
              items-center justify-center
              rounded-2xl bg-[#087F9C]/10
              text-[#087F9C]
            "
          >
            <FolderPlus size={26} aria-hidden="true" />
          </div>

          <div>
            <h1
              id="add-project-title"
              className="
                text-2xl font-bold tracking-tight
                text-[#063D4E] sm:text-3xl
              "
            >
              Add New Project
            </h1>

            <p className="mt-1 text-sm text-slate-500">
              Create a new project for your website portfolio.
            </p>
          </div>
        </div>

        <div
          aria-hidden="true"
          className="
            absolute inset-x-0 bottom-0 h-0.75
            bg-linear-to-r
            from-[#07566B] via-[#087F9C] to-[#B5A04C]
          "
        />
      </section>

      {/* Project form */}
      <div className="add-project-item">
        <ProjectForm mode="add" />
      </div>
    </div>
  );
};

export default AddProject;