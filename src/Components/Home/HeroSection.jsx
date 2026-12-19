import React, { useRef, useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Pause, Play } from "lucide-react";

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
  const [paused, setPaused] = useState(false);
  const [videoReady, setVideoReady] = useState(false);
  const [loadVideo, setLoadVideo] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [pageVisible, setPageVisible] = useState(true);
  const [preferencesReady, setPreferencesReady] = useState(false);

  const [loadedSlides, setLoadedSlides] = useState([0]);

  const slide = slides[current];

  const isPaused =
    paused || reducedMotion || !pageVisible || !preferencesReady;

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

  // Defer video loading until initial page loading finishes
  useEffect(() => {
    if (!preferencesReady || reducedMotion) return;

    const desktop = window.matchMedia(
      "(min-width: 768px)"
    ).matches;

    const connection = navigator.connection;

    // Avoid heavy video on mobile and slow networks
    if (
      !desktop ||
      connection?.saveData ||
      ["slow-2g", "2g", "3g"].includes(
        connection?.effectiveType
      )
    ) {
      return;
    }

    let timer;

    const scheduleVideo = () => {
      timer = window.setTimeout(() => {
        setLoadVideo(true);
      }, 1500);
    };

    if (document.readyState === "complete") {
      scheduleVideo();
    } else {
      window.addEventListener("load", scheduleVideo, {
        once: true,
      });
    }

    return () => {
      clearTimeout(timer);
      window.removeEventListener("load", scheduleVideo);
    };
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

  // Video playback management
  useEffect(() => {
    const video = videoRef.current;

    if (!video) return;

    if (current === 0 && !isPaused && loadVideo) {
      video.play().catch(() => {
        setVideoReady(false);
      });
    } else {
      video.pause();
    }
  }, [current, isPaused, loadVideo]);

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
    setLoadedSlides((prev) =>
      prev.includes(index) ? prev : [...prev, index]
    );

    setCurrent(index);
  };

  return (
    <section
      ref={heroRef}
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

              {/* Deferred desktop video */}
              {index === 0 &&
                loadVideo &&
                !reducedMotion && (
                  <video
                    ref={videoRef}
                    src={heroVideo}
                    muted
                    loop
                    playsInline
                    preload="none"
                    tabIndex={-1}
                    disablePictureInPicture
                    onPlaying={() => setVideoReady(true)}
                    onError={() => setVideoReady(false)}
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
      <div className="relative z-10 mx-auto flex w-full max-w-[1600px] flex-col gap-10 px-6 pb-28 pt-24 sm:px-10 md:pb-24 lg:flex-row lg:items-end lg:justify-between lg:px-16">

        <div className="relative max-w-2xl">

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
          <div className="hero-animated mt-3 text-3xl font-semibold leading-[1.2] tracking-tight text-white sm:text-4xl lg:text-[44px]">

            {slide.line1}

            <span className="mt-1 block text-sky-300 sm:text-[42px] lg:text-[48px]">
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
        <dl className="hidden items-stretch overflow-hidden rounded-lg border border-white/20 bg-slate-950/50 md:flex lg:mb-2">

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

      {/* Accessible slider controls */}
      <div className="absolute bottom-5 left-6 z-20 flex items-center gap-3 sm:left-10 lg:left-16">

        <span
          aria-hidden="true"
          className="text-sm font-semibold tabular-nums text-white/90"
        >
          {String(current + 1).padStart(2, "0")}

          <span className="text-white/50">
            {" / "}
            {String(slides.length).padStart(2, "0")}
          </span>
        </span>

        <div
          role="group"
          aria-label="Hero slideshow controls"
          className="flex items-center gap-2"
        >

          {slides.map((item, index) => (
            <button
              key={index}
              type="button"
              onClick={() => goTo(index)}
              aria-label={`Show slide: ${item.tag}`}
              aria-current={
                current === index ? "true" : undefined
              }
              className="flex h-11 w-10 cursor-pointer items-center focus-visible:outline-2 focus-visible:outline-white sm:w-14"
            >

              <span className="relative h-1 w-full overflow-hidden rounded-full bg-white/30">

                {index === current && (
                  <span
                    key={`${current}-${isPaused}`}
                    className="absolute inset-y-0 left-0 rounded-full bg-yellow-400"
                    style={{
                      width: isPaused ? "100%" : "0%",
                      animation: isPaused
                        ? "none"
                        : `heroProgress ${SLIDE_DURATION}ms linear forwards`,
                    }}
                  />
                )}

                {index < current && (
                  <span className="absolute inset-0 bg-yellow-400/70" />
                )}

              </span>
            </button>
          ))}

        </div>

        {/* Pause/play control */}
        {!reducedMotion && (
          <button
            type="button"
            onClick={() => setPaused((prev) => !prev)}
            aria-label={
              paused ? "Play slideshow" : "Pause slideshow"
            }
            className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full text-white transition-colors hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-white"
          >
            {paused ? (
              <Play size={17} aria-hidden="true" />
            ) : (
              <Pause size={17} aria-hidden="true" />
            )}
          </button>
        )}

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
          @keyframes heroProgress {
            from { width: 0%; }
            to { width: 100%; }
          }
        `}
      </style>
    </section>
  );
};

export default HeroSection;