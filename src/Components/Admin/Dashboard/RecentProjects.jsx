import { useRef } from "react";
import { Link } from "react-router-dom";

import {
  FolderKanban,
  FolderOpen,
  ArrowRight,
  Pencil,
  Plus,
  Clock3,
  CircleCheck,
  FileText,
} from "lucide-react";

import gsap from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

const statusStyles = {
  ongoing: {
    label: "Ongoing",
    icon: Clock3,
    className: "bg-blue-50 text-blue-700",
  },
  completed: {
    label: "Completed",
    icon: CircleCheck,
    className: "bg-emerald-50 text-emerald-700",
  },
  draft: {
    label: "Draft",
    icon: FileText,
    className: "bg-amber-50 text-amber-700",
  },
};

const formatDate = (date) => {
  if (!date) return "—";

  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) return "—";

  return new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "Asia/Kolkata",
  }).format(parsedDate);
};

const ProjectStatus = ({ status }) => {
  const theme = statusStyles[status?.toLowerCase()] || {
    label: "Unknown",
    icon: FileText,
    className: "bg-slate-100 text-slate-600",
  };

  const Icon = theme.icon;

  return (
    <span
      className={`
        inline-flex items-center gap-1.5
        whitespace-nowrap rounded-full
        px-2.5 py-1 text-xs font-semibold
        ${theme.className}
      `}
    >
      <Icon size={13} aria-hidden="true" />
      {theme.label}
    </span>
  );
};

const RecentProjects = ({
  projects = [],
  loading = false,
  connected = false,
  error = "",
}) => {
  const sectionRef = useRef(null);

  const recentProjects = [...projects]
    .sort(
      (a, b) =>
        (Date.parse(b.updatedAt || b.createdAt) || 0) -
        (Date.parse(a.updatedAt || a.createdAt) || 0)
    )
    .slice(0, 5);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(
        "(prefers-reduced-motion: no-preference)",
        () => {
          gsap.from(".recent-project-item", {
            y: 15,
            opacity: 0,
            duration: 0.6,
            stagger: 0.08,
            ease: "power3.out",
            clearProps: "transform,opacity",
          });
        }
      );

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      aria-labelledby="recent-projects-title"
      aria-busy={loading}
      className="
        min-w-0 overflow-hidden rounded-2xl
        border border-slate-200/80 bg-white
        shadow-[0_4px_20px_rgba(3,47,64,0.04)]
      "
    >
      {/* Section header */}
      <div
        className="
          recent-project-item flex flex-wrap
          items-center justify-between gap-4
          border-b border-slate-100
          p-4 sm:p-5 lg:p-6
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
              id="recent-projects-title"
              className="
                text-lg font-bold tracking-tight
                text-[#063D4E] sm:text-xl
              "
            >
              Recent Projects
            </h2>

            <p className="mt-0.5 text-xs text-slate-500 sm:text-sm">
              Recently added or updated projects.
            </p>
          </div>
        </div>

        {/* View all projects */}
        <Link
          to="/admin/projects"
          className="
            group inline-flex items-center gap-2
            rounded-lg border border-[#087F9C]/15
            bg-[#087F9C]/5 px-3.5 py-2
            text-xs font-semibold text-[#07566B]
            transition-colors duration-300
            hover:border-[#087F9C]/30
            hover:bg-[#087F9C]/10
            focus-visible:outline-2
            focus-visible:outline-[#087F9C]
            sm:text-sm
          "
        >
          View All Projects

          <ArrowRight
            size={16}
            aria-hidden="true"
            className="
              transition-transform duration-300
              motion-safe:group-hover:translate-x-1
            "
          />
        </Link>
      </div>

      {/* Loading state */}
      {loading ? (
        <div role="status" className="space-y-4 p-6">
          <span className="sr-only">Loading recent projects</span>

          {[1, 2, 3].map((item) => (
            <div
              key={item}
              className="
                h-12 rounded-lg bg-slate-100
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
      ) : recentProjects.length === 0 ? (
        /* Empty state */
        <div
          className="
            recent-project-item flex flex-col
            items-center justify-center
            px-5 py-10 text-center sm:py-12
          "
        >
          <div
            className="
              mb-4 flex h-16 w-16
              items-center justify-center
              rounded-2xl border border-[#087F9C]/10
              bg-[#087F9C]/5 text-[#087F9C]
            "
          >
            <FolderOpen
              size={30}
              strokeWidth={1.5}
              aria-hidden="true"
            />
          </div>

          <h3 className="text-base font-semibold text-[#063D4E]">
            {connected
              ? "No Projects Yet"
              : "Project Data Unavailable"}
          </h3>

          <p className="mt-2 max-w-sm text-sm leading-relaxed text-slate-500">
            {connected
              ? "Add your first project to start managing your website portfolio."
              : "Recent projects will appear here once the backend is connected."}
          </p>

          <Link
            to="/admin/projects/add"
            className="
              mt-5 inline-flex items-center
              justify-center gap-2 rounded-xl
              bg-linear-to-r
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
        </div>
      ) : (
        /* Projects table */
        <div
          className="overflow-x-auto"
          tabIndex={0}
          role="region"
          aria-label="Recent projects table"
        >
          <table className="w-full min-w-[700px] text-left">
            <caption className="sr-only">
              Five most recently updated infrastructure projects
            </caption>

            <thead className="border-b border-slate-100 bg-slate-50/80">
              <tr>
                {[
                  "Project Name",
                  "Sector",
                  "Status",
                  "Last Updated",
                  "Action",
                ].map((heading) => (
                  <th
                    key={heading}
                    scope="col"
                    className="
                      whitespace-nowrap px-5 py-3.5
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
              {recentProjects.map((project) => (
                <tr
                  key={project.id}
                  className="
                    recent-project-item
                    transition-colors duration-200
                    hover:bg-[#087F9C]/[0.025]
                  "
                >
                  {/* Project name */}
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <div
                        className="
                          flex h-10 w-10 shrink-0
                          items-center justify-center
                          overflow-hidden rounded-lg
                          bg-[#087F9C]/10 text-[#087F9C]
                        "
                      >
                        {project.image ? (
                          <img
                            src={project.image}
                            alt=""
                            width={40}
                            height={40}
                            loading="lazy"
                            decoding="async"
                            className="h-full w-full object-cover"
                          />
                        ) : (
                          <FolderKanban
                            size={19}
                            aria-hidden="true"
                          />
                        )}
                      </div>

                      <span className="max-w-[240px] text-sm font-semibold text-[#063D4E]">
                        {project.title || "Untitled Project"}
                      </span>
                    </div>
                  </td>

                  {/* Sector */}
                  <td className="px-5 py-4 text-sm text-slate-600">
                    {project.sector || "—"}
                  </td>

                  {/* Status */}
                  <td className="px-5 py-4">
                    <ProjectStatus status={project.status} />
                  </td>

                  {/* Updated date */}
                  <td className="whitespace-nowrap px-5 py-4 text-sm text-slate-500">
                    {formatDate(
                      project.updatedAt || project.createdAt
                    )}
                  </td>

                  {/* Edit action */}
                  <td className="px-5 py-4">
                    <Link
                      to={`/admin/projects/edit/${encodeURIComponent(project.id)}`}
                      aria-label={`Edit ${project.title || "project"}`}
                      className="
                        inline-flex items-center gap-1.5
                        rounded-lg border border-slate-200
                        px-3 py-2 text-xs font-semibold
                        text-[#07566B]
                        transition-colors duration-300
                        hover:border-[#087F9C]/30
                        hover:bg-[#087F9C]/5
                        focus-visible:outline-2
                        focus-visible:outline-[#087F9C]
                      "
                    >
                      <Pencil size={14} aria-hidden="true" />
                      Edit
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
};

export default RecentProjects;