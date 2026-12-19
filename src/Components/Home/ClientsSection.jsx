
import { useRef, useState } from "react";
import { Handshake, Pause, Play } from "lucide-react";

import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { ClientsData } from "../../Data/ClientsData";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const ClientsSection = () => {
  const sectionRef = useRef(null);
  const [paused, setPaused] = useState(false);

  // Section entrance animation
  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          ".client-reveal",
          {
            y: 25,
          },
          {
            y: 0,
            duration: 0.8,
            stagger: 0.12,
            ease: "power3.out",
            clearProps: "transform",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 85%",
              once: true,
            },
          }
        );
      });

      return () => mm.revert();
    },
    {
      scope: sectionRef,
    }
  );

  return (
    <section
      ref={sectionRef}
      aria-labelledby="clients-heading"
      className="
        relative isolate overflow-hidden
        border-y border-blue-100
        bg-linear-to-b from-white via-slate-50 to-white
        py-12 sm:py-14 lg:py-16
      "
    >
      {/* Decorative Background Grid */}
      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute inset-0 -z-10
          opacity-[0.035]
        "
        style={{
          backgroundImage:
            "linear-gradient(#15334c 1px, transparent 1px), linear-gradient(90deg, #15334c 1px, transparent 1px)",
          backgroundSize: "45px 45px",
        }}
      />

      {/* Decorative Background Glow */}
      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute -left-32 top-0 -z-10
          h-72 w-72 rounded-full bg-blue-200/30 blur-3xl
        "
      />

      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute -right-32 bottom-0 -z-10
          h-72 w-72 rounded-full bg-cyan-200/30 blur-3xl
        "
      />

      {/* Section Heading */}
      <div className="relative mx-auto max-w-7xl px-5 text-center sm:px-8 lg:px-12">

        {/* Section Label */}
        <div className="client-reveal flex items-center justify-center gap-3">

          <span
            aria-hidden="true"
            className="
              h-[3px] w-9 rounded-full
              bg-linear-to-r from-blue-700 to-cyan-400
              sm:w-14
            "
          />

          <span className="
            text-[11px] font-bold uppercase
            tracking-[0.2em] text-blue-700
            sm:text-sm
          ">
            Trusted Partnerships
          </span>

          <span
            aria-hidden="true"
            className="
              h-[3px] w-9 rounded-full
              bg-linear-to-r from-cyan-400 to-blue-700
              sm:w-14
            "
          />

        </div>

        {/* Main Heading */}
        <h2
          id="clients-heading"
          className="
            client-reveal mt-2
            text-3xl font-bold tracking-tight
            text-[#15334c]
            sm:text-4xl lg:text-5xl
          "
        >
          Our Esteemed{" "}
          <span className="
            bg-linear-to-r from-blue-700 via-blue-600 to-cyan-500
            bg-clip-text text-transparent
          ">
            Clients
          </span>
        </h2>

        {/* Description */}
        <p className="
          client-reveal mx-auto mt-3 max-w-2xl
          text-sm leading-relaxed text-slate-600
          sm:text-base lg:text-lg
        ">
          Building lasting relationships through engineering
          excellence, technical expertise and a commitment
          to delivering quality infrastructure solutions.
        </p>

        {/* Brand Accent */}
        <div
          aria-hidden="true"
          className="
            client-reveal mx-auto mt-4
            h-1 w-20 rounded-full
            bg-linear-to-r from-blue-700 via-cyan-500 to-yellow-400
          "
        />

      </div>

      {/* Infinite Clients Carousel */}
      <div className="client-reveal relative mt-4">

        {/* Left Fade */}
        <div
          aria-hidden="true"
          className="
            pointer-events-none absolute inset-y-0 left-0 z-10
            w-2 bg-linear-to-r from-slate-50 to-transparent
            sm:w-5 lg:w-8
          "
        />

        {/* Right Fade */}
        <div
          aria-hidden="true"
          className="
            pointer-events-none absolute inset-y-0 right-0 z-10
            w-2 bg-linear-to-l from-slate-50 to-transparent
            sm:w-5 lg:w-8
          "
        />

        {/* Carousel Wrapper */}
        <div className="
          clients-carousel group/carousel
          overflow-hidden py-8
          motion-reduce:overflow-x-auto
        ">

          {/* Animated Track */}
          <div
            className="
              clients-track flex w-max
              motion-reduce:animate-none
            "
            style={{
              animationPlayState: paused ? "paused" : undefined,
            }}
          >

            {/* Duplicate group for seamless infinite scrolling */}
            {[0, 1].map((copy) => (
              <ul
                key={copy}
                aria-hidden={copy === 1 ? true : undefined}
                className={`
                  flex shrink-0 items-center
                  gap-4 pr-4
                  sm:gap-6 sm:pr-6
                  lg:gap-8 lg:pr-8
                  ${copy === 1 ? "motion-reduce:hidden" : ""}
                `}
              >

                {ClientsData.map((client) => (
                  <li
                    key={client.id}
                    className="
                      group relative flex shrink-0
                      h-[105px] w-[155px]
                      items-center justify-center
                      overflow-hidden rounded-xl
                      border border-slate-200
                      bg-white p-5
                      shadow-sm
                      transition-all duration-300
                      hover:-translate-y-2 hover:scale-[1.04]
                      hover:border-cyan-500 hover:bg-blue-50/40
                      hover:ring-2 hover:ring-cyan-400/30
                      hover:shadow-xl hover:shadow-blue-900/20
                      sm:h-[125px] sm:w-[190px]
                      sm:rounded-2xl sm:p-6
                      lg:h-[160px] lg:w-[250px]
                      2xl:h-[170px] 2xl:w-[270px]
                      lg:p-4
                      motion-reduce:transform-none
                      motion-reduce:transition-none
                    "
                  >

                    {/* Hover Accent Line */}
                    <span
                      aria-hidden="true"
                      className="
                        absolute inset-x-0 bottom-0
                        h-[3px] origin-center scale-x-0
                        bg-linear-to-r
                        from-blue-700 via-cyan-400 to-yellow-400
                        transition-transform duration-300
                        group-hover:scale-x-100
                        motion-reduce:transition-none
                      "
                    />

                    {/* Client Logo */}
                    <img
                      src={client.logo}
                      alt={`${client.name} logo`}
                      width={320}
                      height={180}
                      loading="lazy"
                      decoding="async"
                      draggable={false}
                      className="
                        h-full w-full select-none object-contain
                        opacity-100
                        transition-transform duration-500
                        group-hover:scale-110
                        motion-reduce:transform-none
                        motion-reduce:transition-none
                      "
                    />
                  </li>
                ))}

              </ul>
            ))}

          </div>
        </div>
      </div>

      {/* Partnership Footer */}
      <div className="
        client-reveal mx-auto mt-2
        flex max-w-7xl flex-col
        items-center justify-center gap-4
        px-5 text-center sm:mt-3
      ">

        <div className="flex items-center justify-center gap-3">

          <div className="
            flex h-11 w-11 shrink-0 items-center
            justify-center rounded-full
            border border-blue-100 bg-blue-50
            text-blue-700
          ">
            <Handshake size={23} aria-hidden="true" />
          </div>

          <p className="text-sm font-semibold text-[#15334c] sm:text-base">
            Strong Partnerships.{" "}
            <span className="text-blue-600">
              Shared Success.
            </span>
          </p>

        </div>

       

      </div>

      {/* Seamless Carousel Animation */}
      <style>
        {`
          @keyframes clientsMarquee {
            from {
              transform: translateX(0);
            }
            to {
              transform: translateX(-50%);
            }
          }

          .clients-track {
            animation: clientsMarquee 20s linear infinite;
            will-change: transform;
          }

          .clients-carousel:hover .clients-track,
          .clients-carousel:focus-within .clients-track {
            animation-play-state: paused;
          }

          @media (max-width: 640px) {
            .clients-track {
              animation-duration: 30s;
            }
          }

          @media (prefers-reduced-motion: reduce) {
            .clients-track {
              animation: none;
              transform: none;
              will-change: auto;
            }
          }
        `}
      </style>

    </section>
  );
};

export default ClientsSection;
