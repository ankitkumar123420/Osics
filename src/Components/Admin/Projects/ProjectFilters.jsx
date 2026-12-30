import {
  Search,
  SlidersHorizontal,
  RotateCcw,
  ChevronDown,
  X,
} from "lucide-react";

const sectors = [
  "Expressways & Highways",
  "Tunnels",
  "Bridges & Structures",
  "Building and Architecture",
  "Railways",
  "Airports",
  "Water Resources",
  "Environment",
  "Geotechnical",
];

const statuses = [
  { label: "Ongoing", value: "ongoing" },
  { label: "Completed", value: "completed" },
  { label: "Draft", value: "draft" },
];

const ProjectFilters = ({ filters, setFilters }) => {
  const handleChange = (name, value) => {
    setFilters((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const resetFilters = () => {
    setFilters({
      search: "",
      sector: "",
      status: "",
    });
  };

  const hasActiveFilters = Boolean(
    filters.search || filters.sector || filters.status
  );

  const selectClasses = `
    w-full min-h-11 appearance-none
    cursor-pointer rounded-xl
    border border-slate-200
    bg-slate-50/80
    py-2.5 pl-3.5 pr-10
    text-sm font-medium text-slate-700
    outline-none transition-all duration-300
    hover:border-[#087F9C]/30
    focus:border-[#087F9C]
    focus:bg-white
    focus:ring-4 focus:ring-[#087F9C]/10
  `;

  return (
    <section
      aria-labelledby="project-filters-title"
      className="
        min-w-0 rounded-2xl
        border border-slate-200/80
        bg-white p-4 sm:p-5
        shadow-[0_4px_20px_rgba(3,47,64,0.04)]
      "
    >
      {/* Filter heading */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div
            className="
              flex h-9 w-9 shrink-0
              items-center justify-center
              rounded-lg bg-[#087F9C]/10
              text-[#087F9C]
            "
          >
            <SlidersHorizontal
              size={18}
              aria-hidden="true"
            />
          </div>

          <h2
            id="project-filters-title"
            className="text-base font-bold text-[#063D4E]"
          >
            Search & Filters
          </h2>
        </div>

        {/* Active filters indicator */}
        {hasActiveFilters && (
          <span
            role="status"
            className="
              inline-flex items-center gap-1.5
              rounded-full bg-[#087F9C]/10
              px-3 py-1 text-xs font-semibold
              text-[#07566B]
            "
          >
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full bg-[#087F9C]"
            />

            Filters Active
          </span>
        )}
      </div>

      {/* Filter controls */}
      <div
        className="
          grid grid-cols-1 items-end gap-3
          sm:grid-cols-2
          xl:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)_minmax(0,0.8fr)_auto]
        "
      >
        {/* Search projects */}
        <div className="min-w-0">
          <label
            htmlFor="project-search"
            className="mb-1.5 block text-xs font-semibold text-slate-600"
          >
            Search Projects
          </label>

          <div className="group relative">
            <Search
              size={18}
              aria-hidden="true"
              className="
                pointer-events-none absolute
                top-1/2 left-3.5 -translate-y-1/2
                text-slate-400
                group-focus-within:text-[#087F9C]
              "
            />

            <input
              id="project-search"
              type="search"
              value={filters.search}
              onChange={(e) =>
                handleChange("search", e.target.value)
              }
              placeholder="Search by name or location..."
              className="
                w-full min-h-11 rounded-xl
                border border-slate-200
                bg-slate-50/80
                py-2.5 pr-10 pl-10
                text-sm text-[#063D4E]
                outline-none transition-all duration-300
                placeholder:text-slate-400
                hover:border-[#087F9C]/30
                focus:border-[#087F9C]
                focus:bg-white
                focus:ring-4 focus:ring-[#087F9C]/10
                [&::-webkit-search-cancel-button]:hidden
              "
            />

            {/* Clear search */}
            {filters.search && (
              <button
                type="button"
                onClick={() => handleChange("search", "")}
                aria-label="Clear project search"
                className="
                  absolute inset-y-0 right-1
                  flex w-9 cursor-pointer
                  items-center justify-center
                  rounded-lg text-slate-400
                  hover:text-[#087F9C]
                  focus-visible:outline-2
                  focus-visible:outline-[#087F9C]
                "
              >
                <X size={16} aria-hidden="true" />
              </button>
            )}
          </div>
        </div>

        {/* Sector filter */}
        <div className="min-w-0">
          <label
            htmlFor="project-sector"
            className="mb-1.5 block text-xs font-semibold text-slate-600"
          >
            Sector
          </label>

          <div className="relative">
            <select
              id="project-sector"
              value={filters.sector}
              onChange={(e) =>
                handleChange("sector", e.target.value)
              }
              className={selectClasses}
            >
              <option value="">All Sectors</option>

              {sectors.map((sector) => (
                <option key={sector} value={sector}>
                  {sector}
                </option>
              ))}
            </select>

            <ChevronDown
              size={17}
              aria-hidden="true"
              className="
                pointer-events-none absolute
                top-1/2 right-3.5 -translate-y-1/2
                text-slate-400
              "
            />
          </div>
        </div>

        {/* Status filter */}
        <div className="min-w-0">
          <label
            htmlFor="project-status"
            className="mb-1.5 block text-xs font-semibold text-slate-600"
          >
            Project Status
          </label>

          <div className="relative">
            <select
              id="project-status"
              value={filters.status}
              onChange={(e) =>
                handleChange("status", e.target.value)
              }
              className={selectClasses}
            >
              <option value="">All Statuses</option>

              {statuses.map((status) => (
                <option
                  key={status.value}
                  value={status.value}
                >
                  {status.label}
                </option>
              ))}
            </select>

            <ChevronDown
              size={17}
              aria-hidden="true"
              className="
                pointer-events-none absolute
                top-1/2 right-3.5 -translate-y-1/2
                text-slate-400
              "
            />
          </div>
        </div>

        {/* Reset filters */}
        <button
          type="button"
          onClick={resetFilters}
          disabled={!hasActiveFilters}
          className="
            group inline-flex min-h-11
            items-center justify-center gap-2
            rounded-xl border border-slate-200
            bg-white px-4 py-2.5
            text-sm font-semibold text-[#07566B]
            transition-all duration-300
            enabled:cursor-pointer
            enabled:hover:border-[#087F9C]/30
            enabled:hover:bg-[#087F9C]/5
            disabled:cursor-not-allowed
            disabled:opacity-50
            focus-visible:outline-2
            focus-visible:outline-[#087F9C]
          "
        >
          <RotateCcw
            size={16}
            aria-hidden="true"
            className="
              transition-transform duration-500
              motion-safe:group-enabled:group-hover:-rotate-180
            "
          />

          Reset
        </button>
      </div>
    </section>
  );
};

export default ProjectFilters;