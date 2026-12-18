import React, { useRef, useState, useEffect, useCallback } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ChevronDown, Pause, Play } from "lucide-react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { TypeAnimation } from "react-type-animation";

import heroVideo from "../../assets/home-videos/osics-home.mp4";
import heroImage from "../../assets/home-images/checking-reinforcement.jpg";
import slide2 from "../../assets/home-images/drawing-reviewing-bg.jpg";
// import slide3 from "../../assets/home-images/....jpg";

gsap.registerPlugin(useGSAP);

const SLIDE_DURATION = 7000;

const slides = [
  {
    type: "video",
    src: heroVideo,
    poster: heroImage,
    tag: "Welcome to OSICS Group",
    line1: "Engineering Today.",
    typed: [
      "Building Tomorrow.",
      "Shaping Infrastructure.",
      "Designing the Future.",
    ],
    desc: "Integrated infrastructure consultancy delivering design, supervision and project management across India.",
  },
  {
    type: "image",
    src: slide2, // replace with slide2
    tag: "Highways & Roads",
    line1: "Connecting Cities.",
    typed: ["Powering Growth."],
    desc: "Planning and quality supervision for roads, expressways and urban mobility projects.",
  },
  {
    type: "image",
    src: heroImage, // replace with slide3
    tag: "Bridges & Structures",
    line1: "Precision in Design.",
    typed: ["Strength in Execution."],
    desc: "Structural engineering and on-site quality assurance built to last generations.",
  },
];

const stats = [
  { value: "250+", label: "Projects" },
  { value: "5+", label: "Years" },
  { value: "200+", label: "Experts" },
];

export const HeroSection = () => {
  const heroRef = useRef(null);
  const videoRef = useRef(null);

  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const handleChange = (e) => setReducedMotion(e.matches);
    media.addEventListener("change", handleChange);
    return () => media.removeEventListener("change", handleChange);
  }, []);

  // Auto advance
  useEffect(() => {
    if (paused || reducedMotion) return;
    const t = setTimeout(
      () => setCurrent((c) => (c + 1) % slides.length),
      SLIDE_DURATION,
    );
    return () => clearTimeout(t);
  }, [current, paused, reducedMotion]);

  // Play/pause the video along with slider state
  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    if (current === 0 && !paused && !reducedMotion) {
      v.play().catch(() => {});
    } else {
      v.pause();
    }
  }, [current, paused, reducedMotion]);

  // Re-run entrance animation on each slide
  useGSAP(
    () => {
      if (reducedMotion) return;
      gsap.fromTo(
        ".hero-content",
        { opacity: 0, y: 35 },
        { opacity: 1, y: 0, duration: 0.9, stagger: 0.15, ease: "power3.out" },
      );
    },
    { scope: heroRef, dependencies: [current, reducedMotion] },
  );

  const goTo = useCallback((i) => setCurrent(i), []);
  const slide = slides[current];

  return (
    <section
      ref={heroRef}
      className="relative w-full min-h-[85svh] flex items-end overflow-hidden bg-[#07111f]"
    >
      {/* Background slides (crossfade + slow zoom) */}
      {slides.map((s, i) => (
        <div
          key={i}
          className={`absolute inset-0 transition-opacity duration-[1400ms] ease-in-out ${
            i === current ? "opacity-100" : "opacity-0"
          }`}
          aria-hidden="true"
        >
          {s.type === "video" ? (
            <>
              <img
                src={s.poster}
                alt=""
                className="absolute inset-0 w-full h-full object-cover"
              />
              {!reducedMotion && (
                <video
                  ref={videoRef}
                  muted
                  loop
                  playsInline
                  preload="metadata"
                  poster={s.poster}
                  className="absolute inset-0 w-full h-full object-cover"
                  onLoadedMetadata={(e) =>
                    (e.currentTarget.playbackRate = 0.75)
                  }
                >
                  <source src={s.src} type="video/mp4" />
                </video>
              )}
            </>
          ) : (
            <img
              src={s.src}
              alt=""
              className={`absolute inset-0 w-full h-full object-cover ${
                i === current && !reducedMotion ? "scale-110" : "scale-100"
              } transition-transform duration-[9000ms] ease-out`}
            />
          )}
        </div>
      ))}

      {/* Overlays */}
      <div className="absolute inset-0 bg-linear-to-r from-[#030b18]/70 via-[#081c36]/30 to-black/10" />
      <div className="absolute inset-0 bg-linear-to-t from-black/85 via-black/10 to-transparent" />

      {/* Blueprint grid */}
      <div
        className="absolute inset-0 opacity-[0.12] pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(rgba(96,165,250,.6) 1px, transparent 1px), linear-gradient(90deg, rgba(96,165,250,.6) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
          maskImage: "linear-gradient(to right, black, transparent 70%)",
          WebkitMaskImage: "linear-gradient(to right, black, transparent 70%)",
        }}
      />

      {/* Main content */}
      <div className="relative z-10 w-full px-6 sm:px-10 lg:px-16 pt-24 pb-28 md:pb-24 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-10">
        <div className="max-w-2xl relative">
          {/* Corner brackets */}
          <span className="hidden md:block absolute -top-4 -left-5 w-6 h-6 border-t-2 border-l-2 border-yellow-400/80" />
          <span className="hidden md:block absolute -bottom-4 -left-5 w-6 h-6 border-b-2 border-l-2 border-blue-400/80" />

          <div className="hero-content flex items-center gap-3 mb-4">
            <span className="w-9 h-0.5 bg-yellow-400" />
            <span className="text-yellow-400 text-xs sm:text-sm font-semibold uppercase tracking-[0.2em]">
              {slide.tag}
            </span>
          </div>

          <h1 className="hero-content text-2xl sm:text-3xl lg:text-[40px] font-semibold leading-[1.2] tracking-tight text-white drop-shadow-lg">
            {slide.line1}
            <span
              className="block mt-1 min-h-[1.2em] text-3xl sm:text-4xl lg:text-[48px] text-sky-300"
              aria-hidden="true"
            >
              {reducedMotion ? (
                slide.typed[0]
              ) : (
                <TypeAnimation
                  key={current}
                  sequence={
                    current === 0
                      ? slide.typed.flatMap((t) => [t, 2200])
                      : [slide.typed[0], 1000, "", 300]
                  }
                  wrapper="span"
                  speed={45}
                  deletionSpeed={65}
                  repeat={Infinity}
                  cursor
                />
              )}
            </span>
            <span className="sr-only">{slide.typed[0]}</span>
          </h1>

          <p className="hero-content mt-5 max-w-xl text-sm sm:text-base text-white/80 leading-relaxed">
            {slide.desc}
          </p>

          {/* CTAs */}
          <div className="hero-content flex flex-wrap items-center gap-4 mt-8">
            <Link
              to="/services"
              className="group inline-flex items-center gap-2 px-6 py-3 rounded-md bg-blue-600 text-white  text-sm font-semibold hover:bg-yellow-300 transition-colors"
            >
              Our Services
              <ArrowRight
                size={16}
                className="transition-transform group-hover:translate-x-1"
              />
            </Link>
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-md border border-white/40 bg-white/10 backdrop-blur-md text-white text-sm font-semibold hover:bg-white/20 transition-colors"
            >
              View Projects
            </Link>
          </div>
        </div>

        {/* Glass stats panel */}
        <div className="hero-content hidden md:flex items-stretch gap-px rounded-xl overflow-hidden border border-white/20 bg-white/10 backdrop-blur-xl self-start lg:self-end lg:mb-2">
          {stats.map((s) => (
            <div key={s.label} className="px-6 py-4 text-center bg-black/20">
              <div className="text-2xl font-bold text-white">{s.value}</div>
              <div className="text-[11px] uppercase tracking-[0.15em] text-blue-200">
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Slide progress (bottom left) */}
      <div className="absolute bottom-6 left-6 sm:left-10 lg:left-16 z-20 flex items-center gap-4">
        <span className="text-white/90 text-sm font-semibold tabular-nums">
          {String(current + 1).padStart(2, "0")}
          <span className="text-white/40">
            {" "}
            / {String(slides.length).padStart(2, "0")}
          </span>
        </span>
        <div className="flex items-center gap-2">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => goTo(i)}
              aria-label={`Go to slide ${i + 1}`}
              className="relative h-1 w-10 sm:w-14 rounded-full bg-white/25 overflow-hidden"
            >
              {i === current && (
                <span
                  key={`${current}-${paused}`}
                  className="absolute inset-y-0 left-0 bg-yellow-400 rounded-full"
                  style={{
                    width: paused || reducedMotion ? "100%" : undefined,
                    animation:
                      paused || reducedMotion
                        ? "none"
                        : `heroProgress ${SLIDE_DURATION}ms linear forwards`,
                  }}
                />
              )}
              {i < current && (
                <span className="absolute inset-0 bg-yellow-400/70" />
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <button
        onClick={() =>
          document.getElementById("about-preview")?.scrollIntoView({
            behavior: reducedMotion ? "instant" : "smooth",
          })
        }
        aria-label="Scroll to next section"
        className="absolute bottom-5 left-1/2 -translate-x-1/2 z-20 hidden sm:flex flex-col items-center gap-1 text-white/80 hover:text-yellow-400 transition-colors"
      >
        <span className="text-[10px] uppercase tracking-[0.2em]">
          Discover More
        </span>
        <ChevronDown size={22} className="motion-safe:animate-bounce" />
      </button>

      {/* Brand colour bottom border */}
      <div className="absolute bottom-0 left-0 w-full h-1 bg-linear-to-r from-blue-700 via-blue-500 to-yellow-400" />

      <style>{`@keyframes heroProgress { from { width: 0% } to { width: 100% } }`}</style>
    </section>
  );
};

export default HeroSection;
