import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

const colorVariants = {
  teal: {
    icon: "bg-[#087F9C]/10 text-[#087F9C]",
    accent: "bg-[#087F9C]",
    hover: "hover:border-[#087F9C]/30",
  },

  blue: {
    icon: "bg-blue-50 text-blue-600",
    accent: "bg-blue-500",
    hover: "hover:border-blue-200",
  },

  green: {
    icon: "bg-emerald-50 text-emerald-600",
    accent: "bg-emerald-500",
    hover: "hover:border-emerald-200",
  },

  gold: {
    icon: "bg-amber-50 text-amber-600",
    accent: "bg-amber-500",
    hover: "hover:border-amber-200",
  },

  purple: {
    icon: "bg-violet-50 text-violet-600",
    accent: "bg-violet-500",
    hover: "hover:border-violet-200",
  },

  orange: {
    icon: "bg-orange-50 text-orange-600",
    accent: "bg-orange-500",
    hover: "hover:border-orange-200",
  },
};

const StatCard = ({
  title,
  value = null,
  icon: Icon,
  description,
  color = "teal",
  to,
  loading = false,
}) => {
  const theme = colorVariants[color] || colorVariants.teal;

  const cardClasses = `
    dashboard-stat group relative isolate
    block h-full min-w-0 overflow-hidden
    rounded-2xl border border-slate-200/80
    bg-white p-5
    shadow-[0_4px_16px_rgba(3,47,64,0.035)]
    transition-all duration-300
    hover:shadow-[0_10px_30px_rgba(3,47,64,0.08)]
    motion-safe:hover:-translate-y-1
    motion-reduce:transition-none
    focus-visible:outline-2
    focus-visible:outline-[#087F9C]
    ${theme.hover}
  `;

  const content = (
    <>
      {/* Animated accent line */}
      <span
        aria-hidden="true"
        className={`
          absolute inset-x-0 top-0 h-0.75
          origin-left scale-x-0
          transition-transform duration-500
          group-hover:scale-x-100
          motion-reduce:transition-none
          ${theme.accent}
        `}
      />

      {/* Card header */}
      <div className="flex items-center justify-between gap-3">
        {/* Icon */}
        {Icon && (
          <div
            className={`
              flex h-11 w-11 shrink-0
              items-center justify-center
              rounded-xl
              transition-transform duration-300
              motion-safe:group-hover:scale-110
              ${theme.icon}
            `}
          >
            <Icon
              size={22}
              strokeWidth={1.8}
              aria-hidden="true"
            />
          </div>
        )}

        {/* Navigation arrow */}
        {to && (
          <ArrowUpRight
            size={18}
            aria-hidden="true"
            className="
              text-slate-400
              transition-all duration-300
              group-hover:text-[#087F9C]
              motion-safe:group-hover:-translate-y-0.5
              motion-safe:group-hover:translate-x-0.5
            "
          />
        )}
      </div>

      {/* Statistic title */}
      <h3 className="mt-4 text-sm font-medium text-slate-500">
        {title}
      </h3>

      {/* Statistic value */}
      {loading ? (
        <div
          role="status"
          className="
            mt-2 h-8 w-20 rounded-lg
            bg-slate-100 motion-safe:animate-pulse
          "
        >
          <span className="sr-only">
            Loading {title}
          </span>
        </div>
      ) : (
        <p
          className="
            mt-1 text-3xl font-bold
            tracking-tight text-[#063D4E]
            tabular-nums
          "
        >
          {value === null ? (
            <span aria-label="Data unavailable">—</span>
          ) : (
            value.toLocaleString("en-IN")
          )}
        </p>
      )}

      {/* Description */}
      {description && (
        <p className="mt-2 text-xs leading-relaxed text-slate-400">
          {description}
        </p>
      )}
    </>
  );

  // Clickable card
  if (to) {
    return (
      <Link to={to} className={cardClasses}>
        {content}
      </Link>
    );
  }

  // Non-clickable card
  return (
    <article className={cardClasses}>
      {content}
    </article>
  );
};

export default StatCard;