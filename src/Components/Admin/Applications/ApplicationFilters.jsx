import { useRef, useState } from "react";

import {
  Search,
  X,
  Filter,
  RotateCcw,
  SlidersHorizontal,
  Check,
} from "lucide-react";

import gsap from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

const experienceOptions = [
  "Fresher",
  "Less than 1 year",
  "1–3 years",
  "3–5 years",
  "5–10 years",
  "10–15 years",
  "15+ years",
];

const statusOptions = [
  { label: "New", value: "new" },
  { label: "Shortlisted", value: "shortlisted" },
  { label: "Rejected", value: "rejected" },
  { label: "Hired", value: "hired" },
];

const initialFilters = {
  search: "",
  position: "",
  experience: "",
  status: "",
};

const inputClass = `
  h-11 w-full min-w-0
  rounded-xl border border-slate-200
  bg-slate-50 px-3

  text-base text-slate-700
  @min-[900px]:text-sm

  outline-none transition-colors duration-300

  placeholder:text-slate-400
  hover:border-[#087F9C]/30

  focus:border-[#087F9C]
  focus:bg-white
  focus:ring-2
  focus:ring-[#087F9C]/10

  motion-reduce:transition-none
`;

const labelClass = `
  mb-1.5 block text-[11px]
  font-semibold text-slate-600
  @min-[900px]:mb-2
  @min-[900px]:text-xs
`;

const ApplicationFilters = ({
  filters = initialFilters,
  setFilters,
  positions = [],
}) => {
  const sectionRef = useRef(null);
  const searchRef = useRef(null);
  const filterPanelRef = useRef(null);
  const filterButtonRef = useRef(null);

  const [filtersOpen, setFiltersOpen] = useState(false);

  // Count active dropdown filters
  const activeFilterCount = [
    filters.position,
    filters.experience,
    filters.status,
  ].filter(Boolean).length;

  const hasActiveFilters = Boolean(
    filters.search ||
    filters.position ||
    filters.experience ||
    filters.status
  );

  // Update filters
  const handleChange = (name, value) => {
    setFilters((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  // Reset all filters
  const handleReset = () => {
    setFilters({ ...initialFilters });
  };

  // Clear search
  const handleClearSearch = () => {
    handleChange("search", "");
    searchRef.current?.focus();
  };

  // Close mobile filters
  const handleCloseFilters = () => {
    setFiltersOpen(false);
    filterButtonRef.current?.focus();
  };

  // Entrance animation
  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(
        "(prefers-reduced-motion: no-preference)",
        () => {
          gsap.from(sectionRef.current, {
            opacity: 0,
            y: 15,
            duration: 0.5,
            ease: "power3.out",
            clearProps: "opacity,transform",
          });
        }
      );

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  // Mobile filter panel animation
  useGSAP(
    () => {
      if (!filtersOpen || !filterPanelRef.current) {
        return;
      }

      const mm = gsap.matchMedia();

      mm.add(
        "(prefers-reduced-motion: no-preference)",
        () => {
          gsap.from(
            filterPanelRef.current.querySelectorAll(
              ".application-filter-item"
            ),
            {
              opacity: 0,
              y: -8,
              duration: 0.3,
              stagger: 0.05,
              ease: "power2.out",
              clearProps: "opacity,transform",
            }
          );
        }
      );

      return () => mm.revert();
    },
    {
      scope: sectionRef,
      dependencies: [filtersOpen],
      revertOnUpdate: true,
    }
  );

  return (
    <section
      ref={sectionRef}
      aria-labelledby="application-filters-heading"
      className="
        @container min-w-0
        rounded-2xl border border-slate-200/80
        bg-white p-3 shadow-sm
        sm:p-4 xl:p-6
      "
    >
      {/* FILTER HEADER */}
      <div
        className="
          mb-5 hidden flex-wrap items-center
          justify-between gap-3
          @min-[900px]:flex
        "
      >
        <div className="flex items-center gap-3">
          <div
            className="
              flex h-10 w-10 shrink-0
              items-center justify-center
              rounded-xl bg-[#087F9C]/10
              text-[#07566B]
            "
          >
            <Filter size={20} aria-hidden="true" />
          </div>

          <p className="text-xs text-slate-500">
            Find relevant job applications
          </p>
        </div>

        {hasActiveFilters && (
          <span
            className="
              rounded-full bg-[#087F9C]/10
              px-3 py-1.5 text-xs
              font-semibold text-[#07566B]
            "
          >
            Filters Active
          </span>
        )}
      </div>

      <h2
        id="application-filters-heading"
        className="
          sr-only
          @min-[900px]:not-sr-only
          @min-[900px]:mb-4
          @min-[900px]:text-base
          @min-[900px]:font-bold
          @min-[900px]:text-[#032F40]
        "
      >
        Search & Filters
      </h2>

      {/* MAIN FILTER LAYOUT */}
      <div
        className="
          grid min-w-0 grid-cols-1

          @min-[900px]:grid-cols-[1.3fr_3fr]
          @min-[900px]:items-end
          @min-[900px]:gap-4
        "
      >
        {/* SEARCH AND MOBILE FILTER BUTTON */}
        <div className="flex min-w-0 items-end gap-2">

          {/* SEARCH FIELD */}
          <div className="min-w-0 flex-1">
            <label
              htmlFor="application-search"
              className="
                sr-only
                @min-[900px]:not-sr-only
                @min-[900px]:mb-2
                @min-[900px]:block
                @min-[900px]:text-xs
                @min-[900px]:font-semibold
                @min-[900px]:text-slate-600
              "
            >
              Search Applicant
            </label>

            <div className="relative">
              <Search
                size={17}
                aria-hidden="true"
                className="
                  pointer-events-none absolute
                  left-3 top-1/2
                  -translate-y-1/2 text-slate-400
                "
              />

              <input
                ref={searchRef}
                id="application-search"
                type="search"
                value={filters.search ?? ""}
                onChange={(event) =>
                  handleChange("search", event.target.value)
                }
                placeholder="Search applicants..."
                autoComplete="off"
                className={`
                  ${inputClass}
                  pl-9 pr-10
                  placeholder:text-xs
                  @min-[900px]:placeholder:text-sm
                  [&::-webkit-search-cancel-button]:appearance-none
                `}
              />

              {filters.search && (
                <button
                  type="button"
                  onClick={handleClearSearch}
                  aria-label="Clear applicant search"
                  className="
                    absolute right-1 top-1/2
                    flex h-9 w-9 -translate-y-1/2
                    cursor-pointer items-center
                    justify-center rounded-lg
                    text-slate-400
                    transition-colors
                    hover:bg-slate-200
                    hover:text-slate-700
                    focus-visible:outline-2
                    focus-visible:outline-[#087F9C]
                  "
                >
                  <X size={16} aria-hidden="true" />
                </button>
              )}
            </div>
          </div>

          {/* MOBILE FILTER TOGGLE */}
          <button
            ref={filterButtonRef}
            type="button"
            onClick={() =>
              setFiltersOpen((previous) => !previous)
            }
            aria-expanded={filtersOpen}
            aria-controls="application-filter-panel"
            aria-label={
              activeFilterCount
                ? `Filters, ${activeFilterCount} active`
                : "Toggle filters"
            }
            className={`
              relative inline-flex h-11
              shrink-0 cursor-pointer
              items-center justify-center gap-2
              rounded-xl border px-3

              text-xs font-semibold
              transition-all duration-300
              motion-safe:active:scale-95

              focus-visible:outline-2
              focus-visible:outline-offset-2
              focus-visible:outline-[#087F9C]

              @min-[900px]:hidden

              motion-reduce:transition-none

              ${
                filtersOpen || activeFilterCount > 0
                  ? `
                    border-[#087F9C]
                    bg-[#087F9C]
                    text-white
                  `
                  : `
                    border-[#087F9C]/20
                    bg-[#087F9C]/5
                    text-[#07566B]
                    hover:bg-[#087F9C]/10
                  `
              }
            `}
          >
            <SlidersHorizontal
              size={17}
              aria-hidden="true"
              className={`
                transition-transform duration-300
                motion-reduce:transition-none
                ${filtersOpen ? "rotate-90" : ""}
              `}
            />

            <span className="hidden @min-[300px]:inline">
              Filters
            </span>

            {/* ACTIVE FILTER COUNT */}
            {activeFilterCount > 0 && (
              <span
                className="
                  absolute -right-1.5 -top-1.5
                  flex h-5 min-w-5
                  items-center justify-center
                  rounded-full border-2 border-white
                  bg-[#C5A047] px-1
                  text-[10px] font-bold text-white
                "
              >
                {activeFilterCount}
              </span>
            )}
          </button>
        </div>

        {/* COLLAPSIBLE FILTER PANEL */}
        <div
          id="application-filter-panel"
          onKeyDown={(event) => {
            if (
              event.key === "Escape" &&
              filtersOpen &&
              filterButtonRef.current?.getClientRects().length
            ) {
              handleCloseFilters();
            }
          }}
          className={`
            grid min-w-0
            transition-[grid-template-rows]
            duration-300 ease-in-out
            motion-reduce:transition-none

            @min-[900px]:grid-rows-[1fr]

            ${
              filtersOpen
                ? "grid-rows-[1fr]"
                : "grid-rows-[0fr]"
            }
          `}
        >
          <div
            className={`
              min-h-0 min-w-0 overflow-hidden

              @min-[900px]:overflow-visible
              @min-[900px]:visible

              ${filtersOpen ? "visible" : "invisible"}
            `}
          >
            <div
              ref={filterPanelRef}
              className="
                mt-3 grid min-w-0
                grid-cols-2 gap-2.5
                border-t border-slate-100 pt-3

                @min-[900px]:mt-0
                @min-[900px]:grid-cols-[1fr_1fr_1fr_auto]
                @min-[900px]:items-end
                @min-[900px]:gap-3
                @min-[900px]:border-0
                @min-[900px]:pt-0
              "
            >
              {/* JOB POSITION */}
              <div
                className="
                  application-filter-item
                  col-span-2 min-w-0
                  @min-[900px]:col-span-1
                "
              >
                <label
                  htmlFor="application-position"
                  className={labelClass}
                >
                  Job Position
                </label>

                <select
                  id="application-position"
                  value={filters.position ?? ""}
                  onChange={(event) =>
                    handleChange(
                      "position",
                      event.target.value
                    )
                  }
                  className={`
                    ${inputClass}
                    cursor-pointer
                  `}
                >
                  <option value="">All Positions</option>

                  {positions.map((position) => (
                    <option
                      key={position}
                      value={position}
                    >
                      {position}
                    </option>
                  ))}
                </select>
              </div>

              {/* EXPERIENCE FILTER */}
              <div className="application-filter-item min-w-0">
                <label
                  htmlFor="application-experience"
                  className={labelClass}
                >
                  Experience
                </label>

                <select
                  id="application-experience"
                  value={filters.experience ?? ""}
                  onChange={(event) =>
                    handleChange(
                      "experience",
                      event.target.value
                    )
                  }
                  className={`
                    ${inputClass}
                    cursor-pointer px-2
                    @min-[900px]:px-3
                  `}
                >
                  <option value="">All Experience</option>

                  {experienceOptions.map((experience) => (
                    <option
                      key={experience}
                      value={experience}
                    >
                      {experience}
                    </option>
                  ))}
                </select>
              </div>

              {/* STATUS FILTER */}
              <div className="application-filter-item min-w-0">
                <label
                  htmlFor="application-status"
                  className={labelClass}
                >
                  Status
                </label>

                <select
                  id="application-status"
                  value={filters.status ?? ""}
                  onChange={(event) =>
                    handleChange(
                      "status",
                      event.target.value
                    )
                  }
                  className={`
                    ${inputClass}
                    cursor-pointer px-2
                    @min-[900px]:px-3
                  `}
                >
                  <option value="">All Statuses</option>

                  {statusOptions.map((status) => (
                    <option
                      key={status.value}
                      value={status.value}
                    >
                      {status.label}
                    </option>
                  ))}
                </select>
              </div>

              {/* RESET BUTTON */}
              <button
                type="button"
                onClick={handleReset}
                disabled={!hasActiveFilters}
                className="
                  application-filter-item group
                  inline-flex h-11 w-full
                  cursor-pointer items-center
                  justify-center gap-2
                  rounded-xl border border-slate-200
                  bg-white px-3 text-xs
                  font-semibold text-slate-600

                  transition-all duration-300

                  enabled:hover:border-[#087F9C]/30
                  enabled:hover:bg-[#087F9C]/5
                  enabled:hover:text-[#07566B]

                  disabled:cursor-not-allowed
                  disabled:opacity-50

                  focus-visible:outline-2
                  focus-visible:outline-[#087F9C]

                  @min-[900px]:px-4
                  @min-[900px]:text-sm

                  motion-reduce:transition-none
                "
              >
                <RotateCcw
                  size={16}
                  aria-hidden="true"
                  className="
                    transition-transform duration-500
                    motion-safe:group-hover:-rotate-180
                  "
                />

                Reset
              </button>

              {/* MOBILE DONE BUTTON */}
              <button
                type="button"
                onClick={handleCloseFilters}
                className="
                  application-filter-item
                  inline-flex h-11 w-full
                  cursor-pointer items-center
                  justify-center gap-2

                  rounded-xl bg-linear-to-r
                  from-[#087F9C] to-[#07566B]
                  px-3 text-xs font-semibold
                  text-white shadow-sm

                  transition-all duration-300
                  hover:shadow-md
                  motion-safe:active:scale-95

                  focus-visible:outline-2
                  focus-visible:outline-offset-2
                  focus-visible:outline-[#087F9C]

                  @min-[900px]:hidden
                  motion-reduce:transition-none
                "
              >
                <Check size={16} aria-hidden="true" />

                Done
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ApplicationFilters;