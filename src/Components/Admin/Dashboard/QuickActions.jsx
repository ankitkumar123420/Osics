import { useRef } from "react";
import { Link } from "react-router-dom";

import {
  FolderPlus,
  FolderKanban,
  Award,
  ArrowUpRight,
  Zap,
} from "lucide-react";

import gsap from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

const actions = [
  {
    id: "add-project",
    title: "Add Project",
    description: "Create and publish a new project.",
    icon: FolderPlus,
    to: "/admin/projects/add",
    iconStyle: "bg-[#087F9C]/10 text-[#087F9C]",
  },
  {
    id: "manage-projects",
    title: "Manage Projects",
    description: "View, edit and manage existing projects.",
    icon: FolderKanban,
    to: "/admin/projects",
    iconStyle: "bg-blue-50 text-blue-600",
  },
  {
    id: "manage-certifications",
    title: "Manage Certifications",
    description: "Upload and manage company certifications.",
    icon: Award,
    to: "/admin/certifications",
    iconStyle: "bg-amber-50 text-amber-600",
  },
];

const QuickActions = () => {
  const sectionRef = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(
        "(prefers-reduced-motion: no-preference)",
        () => {
          gsap.from(".quick-action-item", {
            y: 20,
            opacity: 0,
            duration: 0.6,
            delay: 0.2,
            stagger: 0.1,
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
      aria-labelledby="quick-actions-title"
      className="
        min-w-0 rounded-2xl
        border border-slate-200/80
        bg-white p-4 sm:p-5 lg:p-6
        shadow-[0_4px_20px_rgba(3,47,64,0.04)]
      "
    >
      {/* Section heading */}
      <div className="mb-5 flex items-center gap-3">
        <div
          className="
            flex h-10 w-10 shrink-0
            items-center justify-center
            rounded-xl bg-[#087F9C]/10
            text-[#087F9C]
          "
        >
          <Zap size={20} aria-hidden="true" />
        </div>

        <div>
          <h2
            id="quick-actions-title"
            className="
              text-lg font-bold tracking-tight
              text-[#063D4E] sm:text-xl
            "
          >
            Quick Actions
          </h2>

          <p className="mt-0.5 text-xs text-slate-500 sm:text-sm">
            Quickly access frequently used tools.
          </p>
        </div>
      </div>

      {/* Action cards */}
      <div
        className="
          grid grid-cols-1 gap-3
          md:grid-cols-2 xl:grid-cols-3
        "
      >
        {actions.map((action) => {
          const Icon = action.icon;

          return (
            <Link
              key={action.id}
              to={action.to}
              className="
                quick-action-item group relative
                flex min-w-0 items-center gap-3
                overflow-hidden rounded-xl
                border border-slate-200/80
                bg-[#F8FAFC] p-4
                transition-all duration-300
                hover:border-[#087F9C]/30
                hover:bg-[#F0F9FA]
                hover:shadow-md
                motion-safe:hover:-translate-y-0.5
                motion-reduce:transition-none
                focus-visible:outline-2
                focus-visible:outline-[#087F9C]
              "
            >
              {/* Icon */}
              <div
                className={`
                  flex h-11 w-11 shrink-0
                  items-center justify-center
                  rounded-xl
                  transition-transform duration-300
                  motion-safe:group-hover:scale-110
                  ${action.iconStyle}
                `}
              >
                <Icon
                  size={22}
                  strokeWidth={1.8}
                  aria-hidden="true"
                />
              </div>

              {/* Action information */}
              <div className="min-w-0 flex-1">
                <h3
                  className="
                    text-sm font-semibold text-[#063D4E]
                    transition-colors
                    group-hover:text-[#087F9C]
                  "
                >
                  {action.title}
                </h3>

                <p className="mt-1 text-xs leading-relaxed text-slate-500">
                  {action.description}
                </p>
              </div>

              {/* Arrow */}
              <ArrowUpRight
                size={17}
                aria-hidden="true"
                className="
                  shrink-0 text-slate-400
                  transition-all duration-300
                  group-hover:text-[#087F9C]
                  motion-safe:group-hover:translate-x-0.5
                  motion-safe:group-hover:-translate-y-0.5
                "
              />
            </Link>
          );
        })}
      </div>
    </section>
  );
};

export default QuickActions;