import React from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, ArrowRight } from "lucide-react";

const SectorCard = ({ sector }) => {
  return (
    <article className="sector-card min-w-0">
      <Link
        to={`/sectors/${sector.slug}`}
        aria-labelledby={`sector-title-${sector.id}`}
        className="group relative isolate block h-[340px] overflow-hidden bg-[#102c43] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600 sm:h-[370px]"
      >
        {/* Sector Background Image */}
        <img
          src={sector.image}
          alt={sector.alt}
          loading="lazy"
          decoding="async"
          fetchPriority="low"
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-110 group-focus-visible:scale-110 motion-reduce:transition-none motion-reduce:transform-none"
        />

        {/* Permanent Dark Overlay */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-linear-to-t from-[#061524]/95 via-[#061524]/30 to-black/10"
        />

        {/* Additional Hover Overlay */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[#071e33]/30 opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100 motion-reduce:transition-none"
        />

        {/* Sector Number */}
        <div className="absolute left-5 top-5 flex items-center gap-3">
          <span className="text-sm font-medium tracking-widest text-white">
            {String(sector.id).padStart(2, "0")}
          </span>

          <span
            aria-hidden="true"
            className="h-px w-7 bg-yellow-400 transition-all duration-500 group-hover:w-12"
          />
        </div>

        {/* Top Right Arrow */}
        <div
          aria-hidden="true"
          className="absolute right-5 top-5 flex h-11 w-11 items-center justify-center border border-white/50 bg-black/10 text-white transition-all duration-500 group-hover:border-yellow-400 group-hover:bg-blue-500 group-hover:text-white group-focus-visible:bg-yellow-400 group-focus-visible:text-[#102c43]"
        >
          <ArrowUpRight
            size={22}
            strokeWidth={1.7}
            className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transition-none"
          />
        </div>

        {/* Card Content */}
        <div className="absolute inset-x-0 bottom-0 p-6">

          {/* Sector Category */}
          <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-yellow-400">
            {sector.category}
          </p>

          {/* Sector Heading */}
          <h3
            id={`sector-title-${sector.id}`}
            className="text-2xl font-semibold leading-tight tracking-tight text-white"
          >
            {sector.title}
          </h3>

          {/* Description Reveal */}
          <div
            className="grid grid-rows-[1fr] transition-all duration-500 ease-out motion-reduce:transition-none
            [@media(hover:hover)]:grid-rows-[0fr]
            [@media(hover:hover)]:group-hover:grid-rows-[1fr]
            [@media(hover:hover)]:group-focus-visible:grid-rows-[1fr]"
          >
            <div className="overflow-hidden">
              <p className="mt-3 text-sm leading-relaxed text-slate-200">
                {sector.description}
              </p>

              <div className="mt-5 flex items-center gap-3 border-t border-white/20 pt-4 text-sm font-semibold text-yellow-400">
                Explore Sector

                <ArrowRight
                  size={17}
                  aria-hidden="true"
                  className="transition-transform duration-300 group-hover:translate-x-2 motion-reduce:transition-none"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Animated Bottom Border */}
        <div
          aria-hidden="true"
          className="absolute bottom-0 left-0 h-[3px] w-full origin-left scale-x-0 bg-yellow-400 transition-transform duration-500 group-hover:scale-x-100 group-focus-visible:scale-x-100 motion-reduce:transition-none"
        />
      </Link>
    </article>
  );
};

export default SectorCard;