import React, { useRef } from "react";
import { Link } from "react-router-dom";
import {
  ArrowUpRight,
  Compass,
  HardHat,
  ShieldCheck,
  Route,
  Landmark,
  Building2,
  ClipboardCheck,
  MapPin,
} from "lucide-react";

import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import PrimaryButton from "../UI/PrimaryButton";

import homeAbout1 from "../../assets/home-images/home-about1.jpg";
import homeAbout2 from "../../assets/home-images/home-about2.jpg";
import homeAbout3 from "../../assets/home-images/home-about3.jpg";
import homeAbout4 from "../../assets/home-images/home-about4.jpg";
import homeAbout5 from "../../assets/home-images/home-about5.jpg";
import homeAbout6 from "../../assets/home-images/home-about6.jpg";

gsap.registerPlugin(ScrollTrigger, useGSAP);

// Masonry gallery columns (unchanged)
const imageColumns = [
  [
    { src: homeAbout1, height: "h-[210px] md:h-[260px]" },
    { src: homeAbout2, height: "h-[140px] md:h-[170px]" },
  ],
  [
    { src: homeAbout3, height: "h-[140px] md:h-[170px]" },
    { src: homeAbout4, height: "h-[210px] md:h-[260px]" },
  ],
  [
    { src: homeAbout5, height: "h-[190px] md:h-[230px]" },
    { src: homeAbout6, height: "h-[160px] md:h-[200px]" },
  ],
];

// What the company actually does
const capabilities = [
  { icon: Route, label: "Highways & Roads" },
  { icon: Landmark, label: "Bridges & Structures" },
  { icon: Building2, label: "Urban Infrastructure" },
  { icon: ClipboardCheck, label: "Project Management" },
];

// How the company works
const approach = [
  {
    icon: Compass,
    title: "Plan & Design",
    text: "Surveys, investigations and detailed engineering designs.",
  },
  {
    icon: HardHat,
    title: "Supervise on Site",
    text: "Engineers on the ground through every stage of construction.",
  },
  {
    icon: ShieldCheck,
    title: "Assure Quality",
    text: "Material testing and checks against specification.",
  },
];


const AboutSection = () => {
  const sectionRef = useRef(null);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        return;
      }

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          once: true,
        },
      });

      tl.from(".about-image", {
        y: 45,
        opacity: 0,
        clipPath: "inset(100% 0 0 0)",
        duration: 0.9,
        stagger: 0.1,
        ease: "power3.out",
      })
        .from(
          ".about-reveal",
          { y: 25, opacity: 0, duration: 0.7, stagger: 0.1, ease: "power3.out" },
          "-=0.8"
        )
        .from(".gallery-caption", { opacity: 0, x: -20, duration: 0.6 }, "-=0.5")
        .from(
          ".about-badge",
          { scale: 0.85, opacity: 0, duration: 0.6, ease: "back.out(1.6)" },
          "-=0.6"
        );

      // Count-up for stats band
      gsap.utils.toArray(".stat-number").forEach((el) => {
        const end = Number(el.dataset.value);
        const counter = { val: 0 };
        gsap.to(counter, {
          val: end,
          duration: 1.8,
          ease: "power2.out",
          scrollTrigger: { trigger: ".stats-band", start: "top 90%", once: true },
          onUpdate: () => {
            el.textContent = Math.round(counter.val);
          },
        });
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="about-preview"
      ref={sectionRef}
      className="relative overflow-hidden bg-white pt-14 lg:pt-20"
    >
      {/* Faint blueprint grid, same language as the hero */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.045]"
        style={{
          backgroundImage:
            "linear-gradient(#15334c 1px, transparent 1px), linear-gradient(90deg, #15334c 1px, transparent 1px)",
          backgroundSize: "56px 56px",
          maskImage: "linear-gradient(to bottom, black, transparent 80%)",
          WebkitMaskImage: "linear-gradient(to bottom, black, transparent 80%)",
        }}
      />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-6 pb-16 lg:grid-cols-[1.1fr_1fr] lg:gap-16 lg:pb-20">
        {/* LEFT SIDE - MASONRY GALLERY */}
        <div className="relative">
          {/* Offset frame behind gallery */}
          <div
            aria-hidden="true"
            className="absolute -left-3 -top-3 hidden h-2/3 w-2/3 border-l-2 border-t-2 border-sky-400/70 md:block"
          />

          <div className="relative grid grid-cols-3 items-start gap-2 md:gap-3">
            {imageColumns.map((column, columnIndex) => (
              <div
                key={columnIndex}
                className={`flex flex-col gap-2 md:gap-3 ${
                  columnIndex === 1
                    ? "pt-8 md:pt-12"
                    : columnIndex === 2
                    ? "pt-3 md:pt-5"
                    : ""
                }`}
              >
                {column.map((image, imageIndex) => (
                  <div
                    key={imageIndex}
                    className={`about-image group relative overflow-hidden rounded-sm bg-slate-100 shadow-[0_18px_40px_-18px_rgba(7,17,31,0.45)] ${image.height}`}
                  >
                    <img
                      src={image.src}
                      alt={`Infrastructure project photograph ${
                        columnIndex * 2 + imageIndex + 1
                      }`}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-slate-950/10 transition-colors duration-500 group-hover:bg-transparent" />
                  </div>
                ))}
              </div>
            ))}

            {/* Floating location badge over the gallery */}
            <div className="about-badge absolute -bottom-6 left-3 z-10 flex items-center gap-3 rounded-lg border border-white/25 bg-blue-800 px-4 py-3 text-white shadow-xl backdrop-blur-md md:left-6">
              <span className="flex h-9 w-9 items-center justify-center rounded-md bg-sky-500 text-white">
                <MapPin size={18} />
              </span>
              <div className="leading-tight">
                <div className="text-sm font-semibold">Gurugram, Haryana</div>
                <div className="text-xs text-sky-100">Head office</div>
              </div>
            </div>
          </div>

          <div className="gallery-caption mt-12 flex items-center gap-3">
            <span className="h-[2px] w-8 bg-yellow-500" />
            <p className="text-[10px] font-medium uppercase tracking-[0.15em] text-slate-500 md:text-xs">
              Engineering. Infrastructure. Excellence.
            </p>
          </div>
        </div>

        {/* RIGHT SIDE - ABOUT CONTENT */}
        <div>
          <div className="about-reveal mb-4 flex items-center gap-3">
            <span className="h-[2px] w-10 bg-yellow-500" />
            <span className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-600">
              About OSICS
            </span>
          </div>

          <h2 className="about-reveal text-3xl font-bold leading-[1.2] tracking-tight text-[#15334c] md:text-4xl lg:text-[44px]">
            Engineering a
            <span className="block text-sky-500">Better Tomorrow.</span>
          </h2>

          <p className="about-reveal mt-5 text-[15px] leading-[1.9] text-slate-600">
            Open Solutions Infrastructure Consultancy Services Pvt. Ltd. (OSICS)
            is an engineering consultancy based in Gurugram, delivering reliable
            and sustainable infrastructure through technical expertise, precision
            and professional excellence.
          </p>

          {/* Capabilities */}
          <div className="about-reveal mt-6 grid grid-cols-1 gap-x-6 gap-y-3 sm:grid-cols-2">
            {capabilities.map(({ icon: Icon, label }) => (
              <div
                key={label}
                className="flex items-center gap-3 border-b border-slate-200 pb-3"
              >
                <Icon size={18} className="shrink-0 text-blue-600" />
                <span className="text-sm font-medium text-[#15334c]">{label}</span>
              </div>
            ))}
          </div>

          {/* Approach */}
          <ul className="mt-7 space-y-4">
            {approach.map(({ icon: Icon, title, text }) => (
              <li key={title} className="about-reveal flex items-start gap-4">
                <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-blue-800 text-white">
                  <Icon size={19} />
                </span>
                <div>
                  <h3 className="text-[15px] font-semibold text-[#15334c]">{title}</h3>
                  <p className="text-sm leading-relaxed text-slate-600">{text}</p>
                </div>
              </li>
            ))}
          </ul>

          <div className="about-reveal mt-8 flex flex-wrap items-center gap-4">
            <PrimaryButton text="Know More About Us" to="/about" />

            
          </div>
        </div>
      </div>

     
    </section>
  );
};

export default AboutSection;
