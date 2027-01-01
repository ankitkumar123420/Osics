import { useRef } from "react";

import {
  Mail,
  MailPlus,
  PhoneCall,
  Clock3,
  CircleCheckBig,
  ChartNoAxesCombined,
} from "lucide-react";

import gsap from "gsap";
import { useGSAP } from "@gsap/react";

import { ENQUIRY_STATUS } from "../../../Data/enquiryWorkflow";

gsap.registerPlugin(useGSAP);

const statItems = [
  {
    title: "Total Enquiries",
    key: "total",
    icon: Mail,
    description: "All enquiries received",
    color: "text-[#087F9C]",
    background: "bg-[#087F9C]/10",
    accent: "bg-[#087F9C]",
  },
  {
    title: "New",
    key: ENQUIRY_STATUS.NEW,
    icon: MailPlus,
    description: "Awaiting response",
    color: "text-blue-600",
    background: "bg-blue-50",
    accent: "bg-blue-500",
  },
  {
    title: "Contacted",
    key: ENQUIRY_STATUS.CONTACTED,
    icon: PhoneCall,
    description: "Customer contacted",
    color: "text-amber-600",
    background: "bg-amber-50",
    accent: "bg-amber-500",
  },
  {
    title: "Follow Up",
    key: ENQUIRY_STATUS.FOLLOW_UP,
    icon: Clock3,
    description: "Further action required",
    color: "text-purple-600",
    background: "bg-purple-50",
    accent: "bg-purple-500",
  },
  {
    title: "Closed",
    key: ENQUIRY_STATUS.CLOSED,
    icon: CircleCheckBig,
    description: "Enquiries completed",
    color: "text-emerald-600",
    background: "bg-emerald-50",
    accent: "bg-emerald-500",
  },
];

const EnquiryStats = ({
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

          timeline.from(".enquiry-stats-heading", {
            opacity: 0,
            y: 10,
            duration: 0.4,
            clearProps: "opacity,transform",
          });

          timeline.from(
            ".enquiry-stat-card",
            {
              opacity: 0,
              y: 15,
              scale: 0.97,
              duration: 0.5,
              stagger: 0.07,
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
      aria-labelledby="enquiry-stats-heading"
      aria-busy={loading}
      className="@container min-w-0"
    >
      {/* SECTION HEADING */}
      <div
        className="
          enquiry-stats-heading
          mb-3 flex items-center
          justify-between gap-3
          @min-[800px]:mb-4
        "
      >
        <div className="flex items-center gap-2.5">
          <div
            className="
              flex h-8 w-8 shrink-0
              items-center justify-center
              rounded-lg bg-[#087F9C]/10
              text-[#07566B]
              @min-[800px]:h-10
              @min-[800px]:w-10
              @min-[800px]:rounded-xl
            "
          >
            <ChartNoAxesCombined
              aria-hidden="true"
              className="
                h-4 w-4
                @min-[800px]:h-5
                @min-[800px]:w-5
              "
            />
          </div>

          <div>
            <h2
              id="enquiry-stats-heading"
              className="
                text-sm font-bold
                tracking-tight text-[#032F40]
                @min-[800px]:text-lg
              "
            >
              Enquiry Overview
            </h2>

            <p
              className="
                mt-0.5 hidden text-xs
                text-slate-500
                @min-[800px]:block
              "
            >
              Track customer enquiries and follow-ups
            </p>
          </div>
        </div>

        {/* DESKTOP BADGE */}
        <span
          className="
            hidden items-center gap-1.5
            rounded-full border border-[#087F9C]/15
            bg-[#087F9C]/5 px-3 py-1.5
            text-[11px] font-semibold
            text-[#07566B]
            @min-[800px]:inline-flex
          "
        >
          <span
            aria-hidden="true"
            className="
              h-1.5 w-1.5 rounded-full
              bg-[#087F9C]
            "
          />

          Customer Enquiries
        </span>
      </div>

      {/* RESPONSIVE STATISTICS GRID */}
      <div
        className="
          grid grid-cols-2 gap-2.5
          @min-[550px]:gap-3
          @min-[750px]:grid-cols-5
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
                enquiry-stat-card group
                relative min-w-0 overflow-hidden
                rounded-xl border border-slate-200/80
                bg-white p-3 shadow-sm

                transition-[border-color,box-shadow,translate]
                duration-300

                hover:border-[#087F9C]/25
                hover:shadow-[0_8px_25px_rgba(3,47,64,0.08)]

                motion-safe:hover:-translate-y-1
                motion-reduce:transition-none

                @min-[1000px]:rounded-2xl
                @min-[1000px]:p-4

                ${
                  isTotal
                    ? "col-span-2 @min-[750px]:col-span-1"
                    : ""
                }
              `}
            >
              {/* ANIMATED TOP BORDER */}
              <div
                aria-hidden="true"
                className={`
                  absolute inset-x-0 top-0
                  h-[2px] origin-left
                  scale-x-100

                  @min-[1000px]:h-[3px]
                  @min-[1000px]:scale-x-0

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
                  @min-[1000px]:items-start

                  ${
                    isTotal
                      ? "flex-row-reverse @min-[750px]:flex-row"
                      : ""
                  }
                `}
              >
                {/* STATISTICS TEXT */}
                <div
                  className={`
                    min-w-0 flex-1

                    ${
                      isTotal
                        ? `
                          flex items-center
                          justify-between gap-2
                          @min-[750px]:block
                        `
                        : ""
                    }
                  `}
                >
                  <h3
                    className={`
                      font-semibold text-slate-600

                      ${
                        isTotal
                          ? "text-sm"
                          : "text-[11px] @min-[450px]:text-xs"
                      }

                      @min-[1000px]:text-sm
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

                        @min-[1000px]:h-9
                        @min-[1000px]:w-16

                        ${
                          isTotal
                            ? "@min-[750px]:mt-2"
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
                            ? `
                              text-2xl
                              @min-[750px]:mt-1
                            `
                            : "mt-0.5 text-xl"
                        }

                        @min-[1000px]:mt-2
                        @min-[1000px]:text-3xl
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

                    @min-[1000px]:h-11
                    @min-[1000px]:w-11
                    @min-[1000px]:rounded-xl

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
                      @min-[1000px]:h-[22px]
                      @min-[1000px]:w-[22px]
                    "
                  />
                </div>
              </div>

              {/* DESKTOP DESCRIPTION */}
              <div
                className="
                  mt-4 hidden border-t
                  border-slate-100 pt-3
                  @min-[1000px]:block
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

export default EnquiryStats;