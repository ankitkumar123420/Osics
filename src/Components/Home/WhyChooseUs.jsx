import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  DraftingCompass,
  ShieldCheck,
  Layers3,
  Leaf,
  ArrowUpRight,
  CheckCircle2,
} from "lucide-react";

import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import engineeringImage from "../../assets/home-images/why-choose-us.jpg";

gsap.registerPlugin(ScrollTrigger);

const features = [
  {
    id: "01",
    icon: DraftingCompass,
    title: "Engineering Excellence",
    description:
      "Multidisciplinary technical expertise delivering precise and effective engineering solutions.",
    highlights: [
      "Technical expertise",
      "Precision-driven design",
      "Multidisciplinary engineering",
    ],
  },
  {
    id: "02",
    icon: ShieldCheck,
    title: "Quality & Reliability",
    description:
      "Commitment to quality surveillance, technical inspection and reliable project execution.",
    highlights: [
      "Quality assurance",
      "Construction supervision",
      "Third-party inspection",
    ],
  },
  {
    id: "03",
    icon: Layers3,
    title: "Integrated Solutions",
    description:
      "Comprehensive infrastructure consultancy covering planning, design and project management.",
    highlights: [
      "Project planning",
      "Detailed engineering",
      "Project management",
    ],
  },
  {
    id: "04",
    icon: Leaf,
    title: "Sustainable Infrastructure",
    description:
      "Forward-thinking engineering solutions focused on responsible infrastructure development.",
    highlights: [
      "Environmental assessment",
      "Responsible planning",
      "Long-term infrastructure value",
    ],
  },
];

const WhyChooseUs = () => {
  const sectionRef = useRef(null);
  const [active, setActive] = useState(0);

  const currentFeature = features[active];
  const ActiveIcon = currentFeature.icon;

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(
        "(prefers-reduced-motion: no-preference)",
        () => {
          gsap.from(".why-heading", {
            y: 25,
            opacity: 0,
            duration: 0.8,
            stagger: 0.1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 85%",
              once: true,
            },
          });

          gsap.from(".why-visual", {
            x: -30,
            opacity: 0,
            duration: 0.9,
            ease: "power3.out",
            scrollTrigger: {
              trigger: ".why-layout",
              start: "top 85%",
              once: true,
            },
          });

          gsap.from(".why-feature", {
            y: 25,
            opacity: 0,
            duration: 0.7,
            stagger: 0.1,
            ease: "power3.out",
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: ".why-features",
              start: "top 85%",
              once: true,
            },
          });

          gsap.to(".engineering-ring", {
            rotation: 360,
            duration: 35,
            repeat: -1,
            ease: "none",
            scrollTrigger: {
              trigger: ".why-visual",
              start: "top bottom",
              end: "bottom top",
              toggleActions: "play pause resume pause",
            },
          });

          gsap.fromTo(
            ".scan-line",
            {
              top: "0%",
              opacity: 0,
            },
            {
              top: "100%",
              opacity: 0.35,
              duration: 4,
              repeat: -1,
              repeatDelay: 3,
              ease: "none",
              scrollTrigger: {
                trigger: ".why-visual",
                start: "top bottom",
                end: "bottom top",
                toggleActions: "play pause resume pause",
              },
            }
          );
        }
      );

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  useGSAP(
    () => {
      if (
        window.matchMedia(
          "(prefers-reduced-motion: reduce)"
        ).matches
      ) {
        return;
      }

      gsap.fromTo(
        ".active-feature-content",
        {
          opacity: 0,
          y: 8,
        },
        {
          opacity: 1,
          y: 0,
          duration: 0.35,
          ease: "power2.out",
        }
      );
    },
    {
      scope: sectionRef,
      dependencies: [active],
      revertOnUpdate: true,
    }
  );

  return (
    <section
      ref={sectionRef}
      id="why-choose-osics"
      aria-labelledby="why-choose-heading"
      className="relative isolate overflow-hidden
      border-y border-blue-100/70
      bg-linear-to-b from-white via-[#f3f8fd] to-white
      py-8 sm:py-10 lg:py-15"
    >
      {/* Subtle blueprint background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0
        -z-10 opacity-[0.035]
        bg-[linear-gradient(to_right,#0284c7_1px,transparent_1px),linear-gradient(to_bottom,#0284c7_1px,transparent_1px)]
        bg-size-[45px_45px]"
      />

      {/* Soft background glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute
        -left-32 top-0 -z-10 h-80 w-80
        rounded-full bg-blue-200/30 blur-[100px]"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute
        -right-32 bottom-0 -z-10 h-80 w-80
        rounded-full bg-cyan-200/30 blur-[100px]"
      />

      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">

        {/* Section heading */}
        <header className="mx-auto max-w-3xl text-center">
          <div className="why-heading flex items-center justify-center gap-3">
            <span aria-hidden="true" className="h-px w-8 bg-linear-to-r from-transparent to-blue-500 sm:w-12" />
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-700 sm:text-sm">
              The OSICS Advantage
            </p>
            <span aria-hidden="true" className="h-px w-8 bg-linear-to-l from-transparent to-blue-500 sm:w-12" />
          </div>

          <h2
            id="why-choose-heading"
            className="why-heading mt-3 text-4xl font-extrabold leading-tight tracking-tight text-[#15334c] sm:text-5xl lg:text-[56px]"
          >
            Why Choose{" "}
            <span className="bg-linear-to-r from-blue-700 to-sky-700 bg-clip-text text-transparent">
              Us?
            </span>
          </h2>

          <div
            aria-hidden="true"
            className="why-heading mx-auto mt-3 h-1 w-24 rounded-full bg-linear-to-r from-blue-600 via-cyan-400 to-yellow-400"
          />

          <p className="why-heading mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
            Engineering excellence, technical expertise and dependable
            infrastructure consultancy solutions.
          </p>
        </header>

        {/* Main content */}
        <div className="why-layout mt-8 grid gap-5 sm:mt-10 lg:grid-cols-[1.05fr_1fr] lg:items-stretch lg:gap-7">

          {/* Left engineering visual */}
          <div className="why-visual group relative flex flex-col overflow-hidden rounded-2xl border border-blue-100 bg-white shadow-[0_8px_35px_#15334c0a]">

            {/* Image area */}
            <div className="relative isolate h-[220px] overflow-hidden sm:h-[280px] lg:h-[290px]">

              <img
                src={engineeringImage}
                alt="Modern bridge and civil engineering infrastructure"
                width={1200}
                height={900}
                loading="lazy"
                decoding="async"
                className="absolute inset-0 -z-20
                h-full w-full object-cover object-center
                transition-transform duration-700
                group-hover:scale-105
                motion-reduce:transform-none"
              />

              <div
                aria-hidden="true"
                className="absolute inset-0 -z-10
                bg-linear-to-t from-[#15334c]/30 to-transparent"
              />

              {/* Scanning light */}
              <div
                aria-hidden="true"
                className="scan-line pointer-events-none
                absolute inset-x-0 top-0 h-px
                bg-cyan-200 opacity-0
                shadow-[0_0_15px_2px_#22d3ee]
                motion-reduce:hidden"
              />

              {/* Engineering corner accents */}
              <div
                aria-hidden="true"
                className="absolute left-4 top-4 h-7 w-7
                border-l-2 border-t-2 border-white/80"
              />

              <div
                aria-hidden="true"
                className="absolute bottom-4 right-4 h-7 w-7
                border-b-2 border-r-2 border-white/80"
              />

              {/* Rotating technical ring */}
              <div
                aria-hidden="true"
                className="absolute right-5 top-5 flex
                h-20 w-20 items-center justify-center
                rounded-full bg-white/15 backdrop-blur-sm"
              >
                <div className="engineering-ring absolute inset-0 rounded-full border border-dashed border-white/90" />

                <div className="absolute inset-2 rounded-full border border-white/40" />

                <DraftingCompass
                  size={28}
                  className="text-white"
                />
              </div>

              <span className="absolute bottom-5 left-5 rounded-md bg-white/90 px-3 py-2 text-[10px] font-semibold uppercase tracking-widest text-[#15334c]">
                OSICS / Engineering
              </span>
            </div>

            {/* Interactive details */}
            <div
              id="why-feature-details"
              aria-live="polite"
              className="active-feature-content flex-1 p-5 sm:p-7"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-blue-100 bg-blue-50">
                  <ActiveIcon
                    size={25}
                    className="text-blue-700"
                    aria-hidden="true"
                  />
                </div>

                <div>
                  <p className="text-[10px] font-semibold tracking-widest text-blue-600">
                    EXPERTISE / {currentFeature.id}
                  </p>

                  <h3 className="mt-1 text-xl font-bold text-[#15334c] sm:text-2xl">
                    {currentFeature.title}
                  </h3>
                </div>
              </div>

              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                {currentFeature.description}
              </p>

              <ul className="mt-4 grid gap-2">
                {currentFeature.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2 text-sm font-medium text-[#15334c]"
                  >
                    <CheckCircle2
                      size={17}
                      className="shrink-0 text-sky-600"
                      aria-hidden="true"
                    />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right expertise cards */}
          <div className="why-features grid grid-cols-1 gap-3 sm:grid-cols-2 lg:gap-4">

            {features.map((feature, index) => {
              const Icon = feature.icon;
              const isActive = active === index;

              return (
                <button
                  key={feature.id}
                  type="button"
                  onClick={() => setActive(index)}
                  aria-pressed={isActive}
                  aria-controls="why-feature-details"
                  className={`why-feature group relative
                    isolate flex min-h-[175px] flex-col
                    items-start overflow-hidden rounded-2xl
                    border p-5 text-left
                    transition-[background-color,border-color,box-shadow]
                    duration-300 sm:p-6
                    focus-visible:outline-2
                    focus-visible:outline-offset-4
                    focus-visible:outline-blue-600
                    motion-reduce:transition-none
                    ${
                      isActive
                        ? "border-sky-400 bg-linear-to-br from-blue-50 to-cyan-50 shadow-[0_8px_25px_#0284c710]"
                        : "border-slate-200 bg-white shadow-sm hover:border-sky-300 hover:bg-blue-50/50 hover:shadow-lg hover:shadow-blue-900/5"
                    }`}
                >

                  {/* Large decorative number */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute
                    -right-1 -top-5 -z-10 text-[105px]
                    font-black text-blue-900/[0.035]"
                  >
                    {feature.id}
                  </span>

                  <div className="flex w-full items-center justify-between">

                    <span
                      className={`flex h-12 w-12 items-center
                      justify-center rounded-xl border
                      transition-colors duration-300
                      ${
                        isActive
                          ? "border-blue-200 bg-blue-600 text-white"
                          : "border-blue-100 bg-blue-50 text-blue-700 group-hover:bg-blue-600 group-hover:text-white"
                      }`}
                    >
                      <Icon
                        size={25}
                        aria-hidden="true"
                      />
                    </span>

                    <ArrowUpRight
                      size={21}
                      aria-hidden="true"
                      className={`transition-transform
                        duration-300 group-hover:-translate-y-1
                        group-hover:translate-x-1
                        motion-reduce:transform-none
                        ${
                          isActive
                            ? "text-blue-700"
                            : "text-slate-400 group-hover:text-blue-700"
                        }`}
                    />
                  </div>

                  <h3 className="mt-4 text-lg font-bold leading-snug text-[#15334c]">
                    {feature.title}
                  </h3>

                  <p className="mt-2 text-[13px] leading-relaxed text-slate-600 sm:text-sm">
                    {feature.description}
                  </p>

                  {/* Animated bottom accent */}
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-0 bottom-0
                      h-[3px] origin-left bg-linear-to-r
                      from-blue-600 via-cyan-400 to-yellow-400
                      transition-transform duration-500
                      motion-reduce:transition-none
                      ${
                        isActive
                          ? "scale-x-100"
                          : "scale-x-0 group-hover:scale-x-100"
                      }`}
                  />
                </button>
              );
            })}
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="mt-7 flex flex-col items-center justify-between gap-4 border-t border-blue-100 pt-6 text-center sm:flex-row sm:text-left">

          <div>
            <p className="text-lg font-bold text-[#15334c]">
              Engineering today. Building tomorrow.
            </p>

            <p className="mt-1 text-sm text-slate-600">
              Explore our comprehensive engineering
              consultancy services.
            </p>
          </div>

          <Link
            to="/services"
            className="group inline-flex shrink-0 items-center
            justify-center gap-3 rounded-lg
            bg-linear-to-r from-[#15334c] to-blue-700
            px-6 py-3.5 text-sm font-semibold text-white
            shadow-md transition-shadow duration-300
            hover:shadow-lg hover:shadow-blue-900/20
            focus-visible:outline-2
            focus-visible:outline-offset-4
            focus-visible:outline-blue-600"
          >
            Discover Our Expertise

            <ArrowUpRight
              size={18}
              aria-hidden="true"
              className="transition-transform duration-300
              group-hover:-translate-y-0.5
              group-hover:translate-x-0.5
              motion-reduce:transform-none"
            />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;