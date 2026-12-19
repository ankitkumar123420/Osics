import React, { useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import SectorCard from "../Sectors/SectorCard";
import { sectorsData } from "../../Data/sectorsData";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const SectorsSection = () => {
  const sectionRef = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(
        "(prefers-reduced-motion: no-preference)",
        () => {
          // Section heading animation
          gsap.fromTo(
            ".sector-heading",
            {
              y: 25,
              opacity: 0.5,
            },
            {
              y: 0,
              opacity: 1,
              duration: 0.8,
              stagger: 0.12,
              ease: "power3.out",
              scrollTrigger: {
                trigger: ".sector-header",
                start: "top 85%",
                once: true,
              },
            }
          );

          // Animated golden line
          gsap.from(".sector-line", {
            scaleX: 0,
            transformOrigin: "left",
            duration: 1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: ".sector-header",
              start: "top 85%",
              once: true,
            },
          });

          // Sector cards staggered reveal
          ScrollTrigger.batch(".sector-card", {
            start: "top 90%",
            once: true,

            onEnter: (batch) => {
              gsap.fromTo(
                batch,
                {
                  y: 35,
                  opacity: 0.4,
                },
                {
                  y: 0,
                  opacity: 1,
                  duration: 0.8,
                  stagger: 0.12,
                  ease: "power3.out",
                  overwrite: "auto",
                }
              );
            },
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
      id="sectors"
      aria-labelledby="sectors-heading"
      className="relative overflow-hidden bg-[#f4f7fa] py-16 lg:py-24"
    >
      {/* Subtle Engineering Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage:
            "linear-gradient(#15334c 1px, transparent 1px), linear-gradient(90deg, #15334c 1px, transparent 1px)",
          backgroundSize: "50px 50px",
        }}
      />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-10">

        {/* SECTION HEADER */}
        <header className="sector-header mb-10 flex flex-col justify-between gap-6 md:mb-12 md:flex-row md:items-end">

          <div className="max-w-2xl">

            {/* Small Label */}
            <div className="sector-heading mb-4 flex items-center gap-3">
              <span
                aria-hidden="true"
                className="h-[2px] w-10 bg-yellow-500"
              />

              <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#98731b]">
                Areas of Expertise
              </span>
            </div>

            {/* SEO-Friendly Section Heading */}
            <h2
              id="sectors-heading"
              className="sector-heading text-4xl font-bold tracking-tight text-[#15334c] md:text-5xl lg:text-[54px]"
            >
              Our{" "}
              <span className="text-[#0788bd]">
                Sectors
              </span>
            </h2>

            {/* Animated Underline */}
            <div
              aria-hidden="true"
              className="sector-line mt-4 h-[3px] w-16 bg-yellow-500"
            />

            {/* Section Description */}
            <p className="sector-heading mt-5 max-w-xl text-[15px] leading-relaxed text-slate-600 md:text-base">
              Delivering engineering consultancy across diverse
              infrastructure sectors, from highways and bridges
              to railways, tunnels, buildings and airports.
            </p>
          </div>

          {/* View All Sectors Button */}
          <div className="sector-heading">
            <Link
              to="/sectors"
              className="group relative inline-flex items-center gap-6 overflow-hidden border border-[#15334c] px-6 py-3.5 text-sm font-semibold text-[#15334c] transition-colors duration-300 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600"
            >
              <span
                aria-hidden="true"
                className="absolute inset-0 origin-left scale-x-0 bg-[#15334c] transition-transform duration-500 group-hover:scale-x-100 motion-reduce:transition-none"
              />

              <span className="relative z-10">
                Explore All Sectors
              </span>

              <ArrowUpRight
                size={19}
                aria-hidden="true"
                className="relative z-10 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 motion-reduce:transition-none"
              />
            </Link>
          </div>

        </header>

        {/* SIX SECTOR CARDS */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {sectorsData.map((sector) => (
            <SectorCard
              key={sector.id}
              sector={sector}
            />
          ))}
        </div>

        {/* Bottom Section Caption */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-slate-300 pt-5">

          <div className="flex items-center gap-3">
            <span
              aria-hidden="true"
              className="h-2 w-2 bg-[#0788bd]"
            />

            <p className="text-xs font-medium uppercase tracking-[0.15em] text-slate-600">
              Engineering Across Infrastructure
            </p>
          </div>

          <span className="text-xs font-semibold tracking-widest text-slate-500">
            09 / INFRASTRUCTURE SECTORS
          </span>

        </div>

      </div>
    </section>
  );
};

export default SectorsSection;