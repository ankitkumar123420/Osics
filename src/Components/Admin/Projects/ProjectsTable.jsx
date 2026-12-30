import { Link } from "react-router-dom";

import {
  FolderKanban,
  FolderOpen,
  Pencil,
  Trash2,
  ChevronLeft,
  ChevronRight,
  Plus,
  SearchX,
  Clock3,
  CircleCheck,
  FileText,
} from "lucide-react";

const statusStyles = {
  ongoing: {
    label: "Ongoing",
    icon: Clock3,
    style: "bg-blue-50 text-blue-700",
  },
  completed: {
    label: "Completed",
    icon: CircleCheck,
    style: "bg-emerald-50 text-emerald-700",
  },
  draft: {
    label: "Draft",
    icon: FileText,
    style: "bg-amber-50 text-amber-700",
  },
};

const StatusBadge = ({ status }) => {
  const theme = statusStyles[status?.toLowerCase()] || {
    label: "Unknown",
    icon: FileText,
    style: "bg-slate-100 text-slate-600",
  };

  const Icon = theme.icon;

  return (
    <span
      className={`
        inline-flex items-center gap-1.5
        whitespace-nowrap rounded-full
        px-2.5 py-1 text-xs font-semibold
        ${theme.style}
      `}
    >
      <Icon size={13} aria-hidden="true" />
      {theme.label}
    </span>
  );
};

const ProjectsTable = ({
  projects = [],
  loading = false,
  connected = false,
  error = "",
  page = 1,
  pageSize = 10,
  totalProjects = 0,
  onPageChange,
  onDelete,
  hasActiveFilters = false,
}) => {
  const totalPages = Math.max(
    1,
    Math.ceil(totalProjects / pageSize)
  );

  const startIndex =
    totalProjects === 0 ? 0 : (page - 1) * pageSize + 1;

  const endIndex = Math.min(
    page * pageSize,
    totalProjects
  );

  const paginationButtonClasses = `
    flex h-9 w-9 items-center justify-center
    rounded-lg border border-slate-200
    bg-white text-[#07566B]
    transition-colors duration-300
    enabled:cursor-pointer
    enabled:hover:bg-[#087F9C]/10
    disabled:cursor-not-allowed
    disabled:opacity-40
    focus-visible:outline-2
    focus-visible:outline-[#087F9C]
  `;

  return (
    <section
      aria-labelledby="projects-table-title"
      aria-busy={loading}
      className="
        min-w-0 overflow-hidden rounded-2xl
        border border-slate-200/80 bg-white
        shadow-[0_4px_20px_rgba(3,47,64,0.04)]
      "
    >
      {/* Table heading */}
      <div
        className="
          flex flex-wrap items-center
          justify-between gap-3
          border-b border-slate-100
          p-4 sm:p-5
        "
      >
        <div className="flex items-center gap-3">
          <div
            className="
              flex h-10 w-10 shrink-0
              items-center justify-center
              rounded-xl bg-[#087F9C]/10
              text-[#087F9C]
            "
          >
            <FolderKanban size={21} aria-hidden="true" />
          </div>

          <div>
            <h2
              id="projects-table-title"
              className="text-lg font-bold text-[#063D4E]"
            >
              All Projects
            </h2>

            <p className="mt-0.5 text-xs text-slate-500">
              View and manage your project portfolio.
            </p>
          </div>
        </div>

        <span
          className="
            rounded-full bg-[#087F9C]/10
            px-3 py-1.5 text-xs font-semibold
            text-[#07566B]
          "
        >
          {connected
            ? `${totalProjects} Projects`
            : "Data Unavailable"}
        </span>
      </div>

      {/* Loading state */}
      {loading ? (
        <div role="status" className="space-y-3 p-5">
          <span className="sr-only">
            Loading projects
          </span>

          {Array.from({ length: 5 }, (_, index) => (
            <div
              key={index}
              className="
                h-16 rounded-xl bg-slate-100
                motion-safe:animate-pulse
              "
            />
          ))}
        </div>
      ) : error ? (
        /* Error state */
        <div
          role="alert"
          className="p-8 text-center text-sm text-red-600"
        >
          {error}
        </div>
      ) : projects.length === 0 ? (
        /* Empty state */
        <div
          className="
            flex flex-col items-center
            justify-center px-5 py-12
            text-center sm:py-16
          "
        >
          <div
            className="
              mb-4 flex h-18 w-18
              items-center justify-center
              rounded-2xl bg-[#087F9C]/5
              text-[#087F9C]
            "
          >
            {connected && hasActiveFilters ? (
              <SearchX size={32} aria-hidden="true" />
            ) : (
              <FolderOpen size={32} aria-hidden="true" />
            )}
          </div>

          <h3 className="text-lg font-semibold text-[#063D4E]">
            {!connected
              ? "Project Data Unavailable"
              : hasActiveFilters
                ? "No Matching Projects"
                : "No Projects Yet"}
          </h3>

          <p className="mt-2 max-w-sm text-sm leading-relaxed text-slate-500">
            {!connected
              ? "Your projects will appear here once the backend is connected."
              : hasActiveFilters
                ? "Try changing your search or resetting the filters."
                : "Add your first infrastructure project to get started."}
          </p>

          {!hasActiveFilters && (
            <Link
              to="/admin/projects/add"
              className="
                mt-5 inline-flex items-center gap-2
                rounded-xl bg-linear-to-r
                from-[#07566B] to-[#087F9C]
                px-4 py-2.5
                text-sm font-semibold text-white
                shadow-sm transition-all duration-300
                hover:shadow-lg
                motion-safe:hover:-translate-y-0.5
                focus-visible:outline-2
                focus-visible:outline-offset-4
                focus-visible:outline-[#087F9C]
              "
            >
              <Plus size={17} aria-hidden="true" />
              Add Project
            </Link>
          )}
        </div>
      ) : (
        /* Projects table */
        <div
          role="region"
          aria-label="Projects management table"
          tabIndex={0}
          className="overflow-x-auto"
        >
          <table className="w-full min-w-[850px] text-left">
            <caption className="sr-only">
              Infrastructure projects and management actions
            </caption>

            <thead className="border-b border-slate-100 bg-slate-50">
              <tr>
                {[
                  "Project Name",
                  "Sector",
                  "Location",
                  "Status",
                  "Actions",
                ].map((heading) => (
                  <th
                    key={heading}
                    scope="col"
                    className="
                      whitespace-nowrap px-5 py-4
                      text-xs font-semibold uppercase
                      tracking-wide text-slate-500
                    "
                  >
                    {heading}
                  </th>
                ))}
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {projects.map((project) => (
                <tr
                  key={project.id}
                  className="
                    transition-colors duration-200
                    hover:bg-[#087F9C]/[0.025]
                  "
                >
                  {/* Project thumbnail and title */}
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <div
                        className="
                          flex h-12 w-12 shrink-0
                          items-center justify-center
                          overflow-hidden rounded-xl
                          bg-[#087F9C]/10
                          text-[#087F9C]
                        "
                      >
                        {project.image ? (
                          <img
                            src={project.image}
                            alt=""
                            width={48}
                            height={48}
                            loading="lazy"
                            decoding="async"
                            className="h-full w-full object-cover"
                          />
                        ) : (
                          <FolderKanban
                            size={21}
                            aria-hidden="true"
                          />
                        )}
                      </div>

                      <div className="min-w-0">
                        <p className="max-w-[260px] text-sm font-semibold text-[#063D4E]">
                          {project.title || "Untitled Project"}
                        </p>

                        <p className="mt-1 text-xs text-slate-400">
                          ID: {project.id}
                        </p>
                      </div>
                    </div>
                  </td>

                  {/* Sector */}
                  <td className="px-5 py-4 text-sm text-slate-600">
                    {project.sector || "—"}
                  </td>

                  {/* Location */}
                  <td className="px-5 py-4 text-sm text-slate-600">
                    {project.location || "—"}
                  </td>

                  {/* Status */}
                  <td className="px-5 py-4">
                    <StatusBadge status={project.status} />
                  </td>

                  {/* Actions */}
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-2">
                      <Link
                        to={`/admin/projects/edit/${encodeURIComponent(project.id)}`}
                        aria-label={`Edit ${project.title || "project"}`}
                        title="Edit Project"
                        className="
                          flex h-9 w-9 items-center
                          justify-center rounded-lg
                          border border-slate-200
                          text-[#087F9C]
                          transition-all duration-300
                          hover:border-[#087F9C]/30
                          hover:bg-[#087F9C]/10
                          focus-visible:outline-2
                          focus-visible:outline-[#087F9C]
                        "
                      >
                        <Pencil size={16} aria-hidden="true" />
                      </Link>

                      <button
                        type="button"
                        onClick={() => onDelete?.(project)}
                        disabled={!onDelete}
                        aria-label={`Delete ${project.title || "project"}`}
                        title="Delete Project"
                        className="
                          flex h-9 w-9 items-center
                          justify-center rounded-lg
                          border border-red-100
                          text-red-500
                          transition-all duration-300
                          enabled:cursor-pointer
                          enabled:hover:border-red-200
                          enabled:hover:bg-red-50
                          disabled:cursor-not-allowed
                          disabled:opacity-40
                          focus-visible:outline-2
                          focus-visible:outline-red-500
                        "
                      >
                        <Trash2 size={16} aria-hidden="true" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Pagination */}
      {connected && !loading && !error && totalProjects > 0 && (
        <div
          className="
            flex flex-wrap items-center
            justify-between gap-4
            border-t border-slate-100
            px-5 py-4
          "
        >
          <p
            aria-live="polite"
            className="text-xs text-slate-500 sm:text-sm"
          >
            Showing{" "}
            <span className="font-semibold text-[#063D4E]">
              {startIndex}–{endIndex}
            </span>{" "}
            of{" "}
            <span className="font-semibold text-[#063D4E]">
              {totalProjects}
            </span>{" "}
            projects
          </p>

          <nav
            aria-label="Project pagination"
            className="flex items-center gap-2"
          >
            <button
              type="button"
              aria-label="Previous page"
              disabled={page <= 1 || !onPageChange}
              onClick={() => onPageChange?.(page - 1)}
              className={paginationButtonClasses}
            >
              <ChevronLeft size={17} aria-hidden="true" />
            </button>

            <span
              aria-current="page"
              className="
                rounded-lg bg-[#087F9C]/10
                px-3 py-2 text-xs font-semibold
                text-[#07566B]
              "
            >
              {page} / {totalPages}
            </span>

            <button
              type="button"
              aria-label="Next page"
              disabled={page >= totalPages || !onPageChange}
              onClick={() => onPageChange?.(page + 1)}
              className={paginationButtonClasses}
            >
              <ChevronRight size={17} aria-hidden="true" />
            </button>
          </nav>
        </div>
      )}
    </section>
  );
};

export default ProjectsTable;