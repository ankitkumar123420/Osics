import { useRef } from "react";

import {
  FolderKanban,
  HardHat,
  CircleCheck,
  Award,
  UsersRound,
  Mail,
} from "lucide-react";

import gsap from "gsap";
import { useGSAP } from "@gsap/react";

import StatCard from "./StatCard";

gsap.registerPlugin(useGSAP);

const DashboardStats = ({ stats = {}, loading = false }) => {
  const sectionRef = useRef(null);

  const statistics = [
    {
      id: "total-projects",
      title: "Total Projects",
      value: stats.totalProjects ?? null,
      icon: FolderKanban,
      description: "All infrastructure projects",
      color: "teal",
      to: "/admin/projects",
    },
    {
      id: "ongoing-projects",
      title: "Ongoing Projects",
      value: stats.ongoingProjects ?? null,
      icon: HardHat,
      description: "Projects currently in progress",
      color: "blue",
      to: "/admin/projects",
    },
    {
      id: "completed-projects",
      title: "Completed Projects",
      value: stats.completedProjects ?? null,
      icon: CircleCheck,
      description: "Successfully completed projects",
      color: "green",
      to: "/admin/projects",
    },
    {
      id: "certifications",
      title: "Certifications",
      value: stats.totalCertifications ?? null,
      icon: Award,
      description: "Company certifications",
      color: "gold",
      to: "/admin/certifications",
    },
    {
      id: "job-applications",
      title: "Job Applications",
      value: stats.totalApplications ?? null,
      icon: UsersRound,
      description: "Applications received",
      color: "purple",
      to: "/admin/applications",
    },
    {
      id: "enquiries",
      title: "Contact Enquiries",
      value: stats.totalEnquiries ?? null,
      icon: Mail,
      description: "Business and general enquiries",
      color: "orange",
      to: "/admin/enquiries",
    },
  ];

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(
        "(prefers-reduced-motion: no-preference)",
        () => {
          const tl = gsap.timeline({
            defaults: {
              ease: "power3.out",
            },
          });

          tl.from(".stats-heading", {
            y: 12,
            opacity: 0,
            duration: 0.5,
            clearProps: "transform,opacity",
          });

          tl.from(
            ".dashboard-stat",
            {
              y: 25,
              opacity: 0,
              scale: 0.97,
              duration: 0.6,
              stagger: 0.09,
              clearProps: "transform,opacity",
            },
            "-=0.2"
          );
        }
      );

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      aria-labelledby="dashboard-stats-title"
      aria-busy={loading}
      className="min-w-0"
    >
      {/* Section heading */}
      <div className="stats-heading mb-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2
            id="dashboard-stats-title"
            className="text-lg font-bold tracking-tight text-[#063D4E] sm:text-xl"
          >
            Website Overview
          </h2>

          <p className="mt-1 text-xs text-slate-500 sm:text-sm">
            Monitor and manage your website content.
          </p>
        </div>

        {/* Overview badge */}
        <span
          className="
            inline-flex items-center gap-1.5
            rounded-full border border-[#087F9C]/10
            bg-[#087F9C]/5 px-3 py-1.5
            text-[11px] font-semibold text-[#07566B]
          "
        >
          <span
            aria-hidden="true"
            className="h-1.5 w-1.5 rounded-full bg-[#087F9C]"
          />

          Content Overview
        </span>
      </div>

      {/* Responsive statistics grid */}
      <div
        className="
          grid grid-cols-1 gap-4
          min-[480px]:grid-cols-2
          xl:grid-cols-3
          2xl:gap-5
        "
      >
        {statistics.map(({ id, ...stat }) => (
          <StatCard
            key={id}
            {...stat}
            loading={loading}
          />
        ))}
      </div>
    </section>
  );
};

export default DashboardStats;