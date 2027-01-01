import { useRef } from "react";

import {
  UsersRound,
  UserRoundCheck,
  UserRoundX,
  ChartNoAxesCombined,
} from "lucide-react";

import gsap from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

const statItems = [
  {
    title: "Total Admins",
    key: "total",
    icon: UsersRound,
    description: "All administrator accounts",
    color: "text-[#087F9C]",
    background: "bg-[#087F9C]/10",
    accent: "bg-[#087F9C]",
  },
  {
    title: "Active Admins",
    key: "active",
    icon: UserRoundCheck,
    description: "Accounts with active access",
    color: "text-emerald-600",
    background: "bg-emerald-50",
    accent: "bg-emerald-500",
  },
  {
    title: "Inactive Admins",
    key: "inactive",
    icon: UserRoundX,
    description: "Deactivated administrator accounts",
    color: "text-red-600",
    background: "bg-red-50",
    accent: "bg-red-500",
  },
];

const AdminManagementStats = ({
  stats = {},
  loading = false,
}) => {
  const sectionRef = useRef(null);

  // GSAP entrance animation
  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(
        "(prefers-reduced-motion: no-preference)",
        () => {
          const timeline = gsap.timeline({
            defaults: {
              ease: "power3.out",
            },
          });

          timeline.from(".admin-stat-heading", {
            opacity: 0,
            y: 10,
            duration: 0.4,
            clearProps: "opacity,transform",
          });

          timeline.from(
            ".admin-stat-card",
            {
              opacity: 0,
              y: 15,
              scale: 0.97,
              duration: 0.5,
              stagger: 0.08,
              clearProps: "opacity,transform",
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
      aria-labelledby="admin-stats-heading"
      aria-busy={loading}
      className="@container min-w-0"
    >
      {/* SECTION HEADING */}
      <div
        className="
          admin-stat-heading
          mb-3 flex items-center gap-2.5
          @min-[650px]:mb-4
        "
      >
        <div
          className="
            flex h-8 w-8 shrink-0
            items-center justify-center
            rounded-lg bg-[#087F9C]/10
            text-[#07566B]

            @min-[650px]:h-10
            @min-[650px]:w-10
            @min-[650px]:rounded-xl
          "
        >
          <ChartNoAxesCombined
            aria-hidden="true"
            className="
              h-4 w-4
              @min-[650px]:h-5
              @min-[650px]:w-5
            "
          />
        </div>

        <h2
          id="admin-stats-heading"
          className="
            text-sm font-bold tracking-tight
            text-[#032F40]
            @min-[650px]:text-lg
          "
        >
          Administrator Overview
        </h2>
      </div>

      {/* RESPONSIVE STATISTICS GRID */}
      <div
        className="
          grid grid-cols-2 gap-2.5

          @min-[550px]:gap-3
          @min-[650px]:grid-cols-3
          @min-[1000px]:gap-4
        "
      >
        {statItems.map((item) => {
          const Icon = item.icon;
          const value = stats?.[item.key] ?? null;
          const isTotal = item.key === "total";

          return (
            <article
              key={item.key}
              className={`
                admin-stat-card group
                relative min-w-0 overflow-hidden

                rounded-xl border border-slate-200/80
                bg-white p-3 shadow-sm

                transition-[border-color,box-shadow,translate]
                duration-300

                hover:border-[#087F9C]/25
                hover:shadow-[0_8px_25px_rgba(3,47,64,0.08)]

                motion-safe:hover:-translate-y-1
                motion-reduce:transition-none

                @min-[850px]:rounded-2xl
                @min-[850px]:p-5

                ${
                  isTotal
                    ? "col-span-2 @min-[650px]:col-span-1"
                    : ""
                }
              `}
            >
              {/* ANIMATED TOP BORDER */}
              <div
                aria-hidden="true"
                className={`
                  absolute inset-x-0 top-0

                  h-[2px] origin-left scale-x-100

                  @min-[850px]:h-[3px]
                  @min-[850px]:scale-x-0

                  transition-transform duration-500
                  group-hover:scale-x-100
                  motion-reduce:transition-none

                  ${item.accent}
                `}
              />

              {/* CARD CONTENT */}
              <div
                className={`
                  flex min-w-0 items-center
                  justify-between gap-2
                  @min-[850px]:items-start

                  ${
                    isTotal
                      ? "flex-row-reverse @min-[650px]:flex-row"
                      : ""
                  }
                `}
              >
                {/* STATISTICS INFORMATION */}
                <div
                  className={`
                    min-w-0 flex-1

                    ${
                      isTotal
                        ? `
                          flex items-center
                          justify-between gap-2
                          @min-[650px]:block
                        `
                        : ""
                    }
                  `}
                >
                  {/* CARD TITLE */}
                  <h3
                    className={`
                      font-semibold text-slate-600
                      [overflow-wrap:anywhere]

                      ${
                        isTotal
                          ? "text-sm"
                          : "text-[11px] @min-[450px]:text-xs"
                      }

                      @min-[850px]:text-sm
                    `}
                  >
                    {item.title}
                  </h3>

                  {/* LOADING SKELETON */}
                  {loading ? (
                    <div
                      className={`
                        h-6 w-10 rounded-md
                        bg-slate-100

                        motion-safe:animate-pulse

                        @min-[850px]:h-9
                        @min-[850px]:w-16

                        ${
                          isTotal
                            ? "@min-[650px]:mt-2"
                            : "mt-1"
                        }
                      `}
                    >
                      <span className="sr-only">
                        Loading statistics
                      </span>
                    </div>
                  ) : (
                    <p
                      className={`
                        font-bold tracking-tight
                        tabular-nums text-[#032F40]
                        [overflow-wrap:anywhere]

                        ${
                          isTotal
                            ? "text-2xl @min-[650px]:mt-1"
                            : "mt-0.5 text-xl"
                        }

                        @min-[850px]:mt-2
                        @min-[850px]:text-3xl
                      `}
                    >
                      {value === null ? (
                        <>
                          <span aria-hidden="true">
                            —
                          </span>

                          <span className="sr-only">
                            Data unavailable
                          </span>
                        </>
                      ) : (
                        value.toLocaleString("en-IN")
                      )}
                    </p>
                  )}
                </div>

                {/* STATISTICS ICON */}
                <div
                  className={`
                    flex h-8 w-8 shrink-0
                    items-center justify-center
                    rounded-lg

                    @min-[450px]:h-9
                    @min-[450px]:w-9

                    @min-[850px]:h-12
                    @min-[850px]:w-12
                    @min-[850px]:rounded-xl

                    transition-transform duration-300

                    motion-safe:group-hover:scale-110
                    motion-safe:group-hover:rotate-6
                    motion-reduce:transition-none

                    ${item.background}
                    ${item.color}
                  `}
                >
                  <Icon
                    strokeWidth={1.8}
                    aria-hidden="true"
                    className="
                      h-[17px] w-[17px]

                      @min-[450px]:h-[19px]
                      @min-[450px]:w-[19px]

                      @min-[850px]:h-[23px]
                      @min-[850px]:w-[23px]
                    "
                  />
                </div>
              </div>

              {/* DESKTOP DESCRIPTION */}
              <div
                className="
                  mt-4 hidden border-t
                  border-slate-100 pt-3

                  @min-[850px]:block
                "
              >
                <p
                  className="
                    text-xs leading-relaxed
                    text-slate-500
                  "
                >
                  {item.description}
                </p>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
};

export default AdminManagementStats;