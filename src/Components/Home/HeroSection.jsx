import React, { useRef, useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";

import gsap from "gsap";
import { useGSAP } from "@gsap/react";

import heroVideo from "../../assets/home-videos/osics-home.mp4";
import heroImage from "../../assets/home-images/checking-reinforcement.jpg";
import slide2 from "../../assets/home-images/drawing-reviewing-bg.jpg";

gsap.registerPlugin(useGSAP);

const SLIDE_DURATION = 7000;

const slides = [
  {
    src: heroImage,
    tag: "Welcome to OSICS Group",
    line1: "Engineering Today.",
    line2: "Building Tomorrow.",
    desc: "Integrated infrastructure consultancy delivering design, supervision and project management across India.",
  },
  {
    src: slide2,
    tag: "Highways & Roads",
    line1: "Connecting Cities.",
    line2: "Powering Growth.",
    desc: "Planning and quality supervision for roads, expressways and urban mobility projects.",
  },
  {
    src: heroImage,
    tag: "Bridges & Structures",
    line1: "Precision in Design.",
    line2: "Strength in Execution.",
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
  const [interacting, setInteracting] = useState(false);
  const [videoReady, setVideoReady] = useState(false);
  const [loadVideo, setLoadVideo] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [pageVisible, setPageVisible] = useState(true);
  const [preferencesReady, setPreferencesReady] = useState(false);

  const [loadedSlides, setLoadedSlides] = useState([0]);

  const slide = slides[current];

  const isPaused =
    interacting || reducedMotion || !pageVisible || !preferencesReady;

  // Detect motion preferences and page visibility
  useEffect(() => {
    const media = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    const handleMotion = () => {
      setReducedMotion(media.matches);
    };

    const handleVisibility = () => {
      setPageVisible(!document.hidden);
    };

    handleMotion();
    handleVisibility();
    setPreferencesReady(true);

    media.addEventListener("change", handleMotion);

    document.addEventListener(
      "visibilitychange",
      handleVisibility
    );

    return () => {
      media.removeEventListener("change", handleMotion);

      document.removeEventListener(
        "visibilitychange",
        handleVisibility
      );
    };
  }, []);

  // Enable video on all screen sizes, respecting reduced motion.
  useEffect(() => {
    setLoadVideo(preferencesReady && !reducedMotion);
  }, [preferencesReady, reducedMotion]);

  // Load upcoming slide before it becomes visible
  useEffect(() => {
    if (isPaused) return;

    const next = (current + 1) % slides.length;

    const timer = setTimeout(() => {
      setLoadedSlides((prev) =>
        prev.includes(next) ? prev : [...prev, next]
      );
    }, 3500);

    return () => clearTimeout(timer);
  }, [current, isPaused]);

  // Change slides automatically
  useEffect(() => {
    if (isPaused) return;

    const timer = setTimeout(() => {
      const next = (current + 1) % slides.length;

      setLoadedSlides((prev) =>
        prev.includes(next) ? prev : [...prev, next]
      );

      setCurrent(next);
    }, SLIDE_DURATION);

    return () => clearTimeout(timer);
  }, [current, isPaused]);

  // Retry playback when the video becomes ready or the user interacts.
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (current !== 0 || reducedMotion || !pageVisible || !loadVideo) {
      video.pause();
      return;
    }
    let active = true;
    const attempt = () => {
      video.muted = true;
      video.defaultMuted = true;
      video.play().catch(() => {
        if (active && video.paused) setVideoReady(false);
      });
    };
    attempt();
    video.addEventListener("canplay", attempt);
    window.addEventListener("pointerdown", attempt);
    window.addEventListener("keydown", attempt);
    return () => {
      active = false;
      video.removeEventListener("canplay", attempt);
      window.removeEventListener("pointerdown", attempt);
      window.removeEventListener("keydown", attempt);
    };
  }, [current, reducedMotion, pageVisible, loadVideo]);

  // Animate subsequent slides only.
  // Initial heading remains visible for faster rendering.
  useGSAP(
    () => {
      if (current === 0 || reducedMotion) return;

      gsap.fromTo(
        ".hero-animated",
        {
          opacity: 0.4,
          y: 18,
        },
        {
          opacity: 1,
          y: 0,
          duration: 0.65,
          stagger: 0.08,
          ease: "power2.out",
        }
      );
    },
    {
      scope: heroRef,
      dependencies: [current, reducedMotion],
      revertOnUpdate: true,
    }
  );

  const goTo = (index) => {
    index = (index + slides.length) % slides.length;
    setLoadedSlides((prev) =>
      prev.includes(index) ? prev : [...prev, index]
    );

    setCurrent(index);
  };

  return (
    <section
      ref={heroRef}
      onFocusCapture={() => setInteracting(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setInteracting(false);
      }}
      aria-labelledby="home-hero-heading"
      className="relative flex min-h-[85svh] w-full items-end overflow-hidden bg-[#07111f]"
    >
      {/* Optimized background images */}
      <div
        aria-hidden="true"
        className="absolute inset-0"
      >
        {slides.map((item, index) => {
          if (!loadedSlides.includes(index)) return null;

          return (
            <div
              key={index}
              className={`absolute inset-0 overflow-hidden transition-opacity duration-[1400ms] ease-in-out motion-reduce:transition-none ${
                index === current
                  ? "opacity-100"
                  : "opacity-0"
              }`}
            >
              <img
                src={item.src}
                alt=""
                loading="eager"
                fetchPriority={
                  index === 0 ? "high" : "low"
                }
                decoding="async"
                className={`absolute inset-0 h-full w-full object-cover ${
                  index !== 0 && index === current && !reducedMotion
                    ? "hero-cinematic-zoom"
                    : "scale-100"
                }`}
                style={{ animationPlayState: isPaused ? "paused" : "running" }}
              />

              {/* Responsive background video */}
              {index === 0 &&
                loadVideo &&
                !reducedMotion && (
                  <video
                    ref={videoRef}
                    src={heroVideo}
                    muted
                    autoPlay={current === 0 && pageVisible}
                    loop
                    playsInline
                    preload="auto"
                    poster={heroImage}
                    tabIndex={-1}
                    disablePictureInPicture
                    onPlaying={() => setVideoReady(true)}
                    onError={() => setVideoReady(false)}
                    onWaiting={() => setVideoReady(false)}
                    onPause={() => setVideoReady(false)}
                    className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${
                      videoReady
                        ? "opacity-100"
                        : "opacity-0"
                    }`}
                  />
                )}
            </div>
          );
        })}
      </div>

      {/* Background overlays */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-linear-to-r from-[#030b18]/80 via-[#081c36]/40 to-black/10"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-linear-to-t from-black/85 via-black/10 to-transparent"
      />

      {/* Engineering blueprint grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.08]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(96,165,250,.6) 1px, transparent 1px), linear-gradient(90deg, rgba(96,165,250,.6) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
          maskImage:
            "linear-gradient(to right, black, transparent 70%)",
        }}
      />

      {/* Main hero content */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1600px] flex-col gap-8 px-14 pb-16 pt-24 sm:px-20 sm:pb-20 md:px-24 lg:px-28 xl:flex-row xl:items-end xl:justify-between 2xl:px-32">

        <div className="relative min-w-0 max-w-2xl">

          {/* Decorative corner borders */}
          <span
            aria-hidden="true"
            className="absolute -left-5 -top-4 hidden h-6 w-6 border-l-2 border-t-2 border-yellow-400/80 md:block"
          />

          <span
            aria-hidden="true"
            className="absolute -bottom-4 -left-5 hidden h-6 w-6 border-b-2 border-l-2 border-blue-400/80 md:block"
          />

          {/* Slide label */}
          <div className="hero-animated mb-4 flex items-center gap-3">

            <span
              aria-hidden="true"
              className="h-0.5 w-9 bg-yellow-400"
            />

            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-yellow-400 sm:text-sm">
              {slide.tag}
            </span>

          </div>

          {/* Permanent SEO-friendly H1 */}
          <h1
            id="home-hero-heading"
            className="text-sm font-medium leading-relaxed text-sky-200 sm:text-base"
          >
            OSICS Group — Infrastructure & Civil Engineering
            Consultancy
          </h1>

          {/* Animated marketing heading */}
          <div className="hero-animated mt-3 text-2xl font-semibold leading-[1.2] tracking-tight text-white sm:text-4xl lg:text-[44px]">

            {slide.line1}

            <span className="mt-1 block text-[28px] text-sky-300 sm:text-[42px] lg:text-[48px]">
              {slide.line2}
            </span>

          </div>

          {/* Descriptive content */}
          <p className="hero-animated mt-5 min-h-[72px] max-w-xl text-sm leading-relaxed text-white/90 sm:min-h-[52px] sm:text-base">
            {slide.desc}
          </p>

          {/* SEO-friendly internal links */}
          <div className="mt-7 flex flex-wrap items-center gap-4">

            <Link
              to="/services"
              aria-label="Explore OSICS engineering consultancy services"
              className="group inline-flex items-center gap-2 rounded-md bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              Our Services

              <ArrowRight
                size={17}
                aria-hidden="true"
                className="transition-transform group-hover:translate-x-1 motion-reduce:transition-none"
              />

            </Link>

            <Link
              to="/projects"
              aria-label="View OSICS infrastructure projects"
              className="inline-flex items-center gap-2 rounded-md border border-white/40 bg-white/10 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              View Projects
            </Link>

          </div>
        </div>

        {/* Company statistics */}
        <dl className="hidden items-stretch overflow-hidden rounded-lg border border-white/20 bg-slate-950/50 md:flex md:self-start xl:mb-2 xl:shrink-0 xl:self-end">

          {stats.map((item) => (
            <div
              key={item.label}
              className="flex flex-col border-r border-white/10 px-6 py-4 text-center last:border-r-0"
            >
              <dt className="order-2 mt-1 text-[11px] uppercase tracking-[0.15em] text-blue-200">
                {item.label}
              </dt>

              <dd className="order-1 text-2xl font-bold text-white">
                {item.value}
              </dd>
            </div>
          ))}

        </dl>
      </div>

      {/* Manual slide navigation */}
      <div
        role="group"
        aria-label="Hero slideshow controls"
        className="pointer-events-none absolute inset-x-0 top-1/2 z-20 flex -translate-y-1/2 items-center justify-between px-1 sm:px-3 md:px-5 lg:px-6"
      >
        <button
          type="button"
          onClick={() => goTo((current - 1 + slides.length) % slides.length)}
          aria-label="Previous slide"
          className="pointer-events-auto group flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full text-white focus-visible:outline-2 focus-visible:outline-white sm:h-12 sm:w-12 lg:h-14 lg:w-14"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/30 bg-black/30 backdrop-blur-sm transition-colors duration-300 group-hover:border-sky-400 group-hover:bg-blue-600 sm:h-11 sm:w-11 lg:h-14 lg:w-14 motion-reduce:transition-none">
            <ChevronLeft aria-hidden="true" className="h-5 w-5 sm:h-6 sm:w-6 lg:h-7 lg:w-7" />
          </span>
        </button>
        <button
          type="button"
          onClick={() => goTo((current + 1) % slides.length)}
          aria-label="Next slide"
          className="pointer-events-auto group flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full text-white focus-visible:outline-2 focus-visible:outline-white sm:h-12 sm:w-12 lg:h-14 lg:w-14"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/30 bg-black/30 backdrop-blur-sm transition-colors duration-300 group-hover:border-sky-400 group-hover:bg-blue-600 sm:h-11 sm:w-11 lg:h-14 lg:w-14 motion-reduce:transition-none">
            <ChevronRight aria-hidden="true" className="h-5 w-5 sm:h-6 sm:w-6 lg:h-7 lg:w-7" />
          </span>
        </button>
      </div>

      {/* Brand colour border */}
      <div
        aria-hidden="true"
        className="absolute bottom-0 left-0 h-1 w-full bg-linear-to-r from-blue-700 via-blue-500 to-yellow-400"
      />

      <style>
        {`
          @keyframes heroCinematicZoom {
            from { transform: scale(1); }
            to { transform: scale(1.1); }
          }
          .hero-cinematic-zoom {
            animation: heroCinematicZoom 9000ms ease-out both;
          }
          @media (prefers-reduced-motion: reduce) {
            .hero-cinematic-zoom { animation: none; }
          }
        `}
      </style>
    </section>
  );
};

export default HeroSection;