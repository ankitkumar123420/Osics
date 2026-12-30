import { useRef, useState } from "react";
import { Link, useParams } from "react-router-dom";

import {
  ArrowLeft,
  FolderPen,
  FolderOpen,
  AlertCircle,
} from "lucide-react";

import gsap from "gsap";
import { useGSAP } from "@gsap/react";

import ProjectForm from "../../Components/Admin/Projects/ProjectForm";

gsap.registerPlugin(useGSAP);

const EditProject = () => {
  const { id } = useParams();
  const pageRef = useRef(null);

  // These states will be connected to FastAPI later.
  const [project] = useState(null);
  const [loading] = useState(false);
  const [error] = useState("");
  const [connected] = useState(false);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(
        "(prefers-reduced-motion: no-preference)",
        () => {
          gsap.from(".edit-project-item", {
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
      {/* =====================================
          PAGE HEADER
      ===================================== */}

      <section
        aria-labelledby="edit-project-title"
        className="
          edit-project-item relative isolate
          overflow-hidden rounded-2xl
          border border-[#087F9C]/10
          bg-linear-to-br
          from-white via-white to-[#E5F4F7]
          p-5 sm:p-6 lg:p-7
          shadow-[0_4px_20px_rgba(3,47,64,0.04)]
        "
      >
        {/* Back button */}
        <Link
          to="/admin/projects"
          className="
            group mb-4 inline-flex items-center gap-2
            text-xs font-semibold text-[#07566B]
            transition-colors hover:text-[#087F9C]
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

        {/* Page title */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex min-w-0 items-center gap-4">
            <div
              className="
                flex h-13 w-13 shrink-0
                items-center justify-center
                rounded-2xl bg-[#087F9C]/10
                text-[#087F9C]
              "
            >
              <FolderPen size={26} aria-hidden="true" />
            </div>

            <div className="min-w-0">
              <h1
                id="edit-project-title"
                className="
                  text-2xl font-bold tracking-tight
                  text-[#063D4E] sm:text-3xl
                "
              >
                Edit Project
              </h1>

              <p className="mt-1 text-sm text-slate-500">
                Update project information and photographs.
              </p>
            </div>
          </div>

          {/* Project ID */}
          <span
            className="
              max-w-full break-all rounded-lg
              border border-[#087F9C]/10
              bg-[#087F9C]/5 px-3 py-2
              text-xs font-semibold text-[#07566B]
            "
          >
            Project ID: {id}
          </span>
        </div>

        {/* Accent line */}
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

      {/* =====================================
          LOADING STATE
      ===================================== */}

      {loading ? (
        <div
          role="status"
          aria-busy="true"
          className="
            grid grid-cols-1 gap-5
            xl:grid-cols-[1.5fr_1fr]
          "
        >
          <span className="sr-only">
            Loading project details
          </span>

          <div
            className="
              space-y-5 rounded-2xl
              border border-slate-200 bg-white p-6
            "
          >
            <div
              className="
                h-8 w-40 rounded-lg bg-slate-100
                motion-safe:animate-pulse
              "
            />

            {Array.from({ length: 5 }, (_, index) => (
              <div
                key={index}
                className="
                  h-12 rounded-xl bg-slate-100
                  motion-safe:animate-pulse
                "
              />
            ))}

            <div
              className="
                h-32 rounded-xl bg-slate-100
                motion-safe:animate-pulse
              "
            />
          </div>

          <div
            className="
              h-80 rounded-2xl
              border border-slate-200
              bg-white p-6
            "
          >
            <div
              className="
                h-full rounded-xl bg-slate-100
                motion-safe:animate-pulse
              "
            />
          </div>
        </div>
      ) : error ? (
        /* =====================================
            ERROR STATE
        ===================================== */

        <div
          role="alert"
          className="
            flex items-start gap-3 rounded-2xl
            border border-red-200 bg-red-50 p-5
            text-red-700
          "
        >
          <AlertCircle
            size={22}
            className="shrink-0"
            aria-hidden="true"
          />

          <div>
            <h2 className="text-sm font-semibold">
              Unable to Load Project
            </h2>

            <p className="mt-1 text-sm">{error}</p>
          </div>
        </div>
      ) : !project ? (
        /* =====================================
            PROJECT UNAVAILABLE STATE
        ===================================== */

        <section
          className="
            edit-project-item flex flex-col
            items-center justify-center
            rounded-2xl border border-slate-200
            bg-white px-5 py-14 text-center
            shadow-[0_4px_20px_rgba(3,47,64,0.04)]
          "
        >
          <div
            className="
              mb-5 flex h-18 w-18
              items-center justify-center
              rounded-2xl bg-[#087F9C]/5
              text-[#087F9C]
            "
          >
            <FolderOpen
              size={34}
              strokeWidth={1.5}
              aria-hidden="true"
            />
          </div>

          <h2 className="text-lg font-bold text-[#063D4E]">
            {connected
              ? "Project Not Found"
              : "Project Data Unavailable"}
          </h2>

          <p className="mt-2 max-w-md text-sm leading-relaxed text-slate-500">
            {connected
              ? "The requested project could not be found."
              : "Project details will be available for editing once the backend is connected."}
          </p>

          <Link
            to="/admin/projects"
            className="
              mt-6 inline-flex items-center gap-2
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
            <ArrowLeft size={17} aria-hidden="true" />
            Back to Projects
          </Link>
        </section>
      ) : (
        /* =====================================
            REUSABLE PROJECT FORM
        ===================================== */

        <div className="edit-project-item">
          <ProjectForm
            key={id}
            mode="edit"
            initialData={project}
          />
        </div>
      )}
    </div>
  );
};

export default EditProject;