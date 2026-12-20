import React, { useRef } from "react";
import { Link } from "react-router-dom";

import {
    ArrowUpRight,
    ChevronRight,
    BriefcaseBusiness,
    Home,
} from "lucide-react";

import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import careersHero from "../../assets/Careers/careers-hero.webp";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const CareersHero = () => {
    const sectionRef = useRef(null);
    const imageRef = useRef(null);

    // ==========================================
    // GSAP ANIMATIONS
    // ==========================================

    useGSAP(() => {
        const mm = gsap.matchMedia();

        mm.add(
            {
                desktop: "(min-width: 1024px)",
                mobile: "(max-width: 1023px)",
                reducedMotion:
                    "(prefers-reduced-motion: reduce)",
            },
            (context) => {
                const { desktop, reducedMotion } =
                    context.conditions;

                if (reducedMotion) return;

                const select =
                    gsap.utils.selector(sectionRef);

                const tl = gsap.timeline({
                    defaults: {
                        ease: "power3.out",
                    },
                });

                // Background image entrance

                tl.from(imageRef.current, {
                    scale: 1.08,
                    duration: 1.6,
                    ease: "power2.out",
                    clearProps: "transform",
                }, 0);

                // Breadcrumb

                tl.from(
                    select(".careers-breadcrumb"),
                    {
                        y: -15,
                        opacity: 0,
                        duration: 0.6,
                        clearProps: "transform,opacity",
                    },
                    0.1
                );

                // Heading and content

                tl.from(
                    select(".careers-hero-item"),
                    {
                        y: desktop ? 35 : 20,
                        opacity: 0,
                        duration: 0.8,
                        stagger: 0.13,
                        clearProps: "transform,opacity",
                    },
                    0.2
                );

                // Decorative lines

                tl.from(
                    select(".careers-accent"),
                    {
                        scaleX: 0,
                        duration: 0.8,
                        clearProps: "transform",
                    },
                    0.4
                );

                // Desktop background parallax

                if (desktop) {
                    gsap.to(imageRef.current, {
                        yPercent: 10,
                        ease: "none",

                        scrollTrigger: {
                            trigger: sectionRef.current,
                            start: "top top",
                            end: "bottom top",
                            scrub: 1,
                        },
                    });
                }
            }
        );

        return () => mm.revert();

    }, { scope: sectionRef });

    // ==========================================
    // SCROLL TO APPLICATION FORM
    // ==========================================

    const handleApplyClick = (event) => {
        const formSection = document.getElementById(
            "career-application"
        );

        if (!formSection) return;

        event.preventDefault();

        const reducedMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches;

        formSection.focus({
            preventScroll: true,
        });

        formSection.scrollIntoView({
            behavior: reducedMotion ? "instant" : "smooth",
            block: "start",
        });
    };

    return (
        <section
            ref={sectionRef}
            aria-labelledby="careers-hero-title"
            className="relative isolate flex
                min-h-[380px]
                sm:min-h-[420px]
                lg:min-h-[460px]
                xl:min-h-[500px]
                items-center overflow-hidden
                bg-[#071c30]"
        >

            {/* ======================================
                BACKGROUND IMAGE
            ====================================== */}

            <img
                ref={imageRef}
                src={careersHero}
                alt=""
                aria-hidden="true"
                loading="eager"
                fetchPriority="high"
                decoding="async"
                className="absolute -top-[10%] left-0
                    -z-20 h-[120%] w-full
                    object-cover object-center"
            />

            {/* Main Gradient Overlay */}

            <div
                aria-hidden="true"
                className="absolute inset-0 -z-10
                    bg-linear-to-r
                    from-[#061827]/90
                    via-[#071c30]/65
                    to-[#123453]/25"
            />

            {/* Mobile Overlay */}

            <div
                aria-hidden="true"
                className="absolute inset-0 -z-10
                    bg-[#071c30]/20 lg:hidden"
            />

            {/* Bottom Gradient */}

            <div
                aria-hidden="true"
                className="absolute inset-0 -z-10
                    bg-linear-to-t
                    from-[#071c30]/55
                    via-transparent to-transparent"
            />

            {/* ======================================
                DECORATIVE BLUEPRINT PATTERN
            ====================================== */}

            <div
                aria-hidden="true"
                className="absolute inset-0 -z-10
                    hidden lg:block opacity-10
                    pointer-events-none
                    bg-[linear-gradient(to_right,#ffffff25_1px,transparent_1px),linear-gradient(to_bottom,#ffffff25_1px,transparent_1px)]
                    bg-size-[55px_55px]
                    mask-[linear-gradient(to_right,black,transparent)]"
            />

            {/* Decorative Circles */}

            <div
                aria-hidden="true"
                className="absolute -right-40 -top-48
                    hidden lg:block h-[500px] w-[500px]
                    rounded-full border border-white/15
                    pointer-events-none"
            />

            <div
                aria-hidden="true"
                className="absolute -right-48 -top-56
                    hidden lg:block h-[600px] w-[600px]
                    rounded-full border border-white/10
                    pointer-events-none"
            />

            {/* ======================================
                MAIN CONTENT
            ====================================== */}

            <div
                className="relative mx-auto w-full
                    max-w-[1440px]
                    px-4 sm:px-6 lg:px-12 xl:px-16
                    py-12 sm:py-14 lg:py-16"
            >

                <div
                    className="mx-auto max-w-[850px]
                        text-center lg:mx-0 lg:text-left"
                >

                    {/* Career Label */}

                    <div
                        className="careers-hero-item
                            inline-flex items-center gap-2
                            rounded-full
                            border border-sky-300/30
                            bg-white/10 px-4 py-2
                            text-[11px] sm:text-xs
                            font-semibold uppercase
                            tracking-[0.16em]
                            text-sky-200 backdrop-blur-md"
                    >

                        <BriefcaseBusiness
                            size={17}
                            aria-hidden="true"
                        />

                        Careers at OSICS

                    </div>

                    {/* Main Heading */}

                    <h1
                        id="careers-hero-title"
                        className="careers-hero-item
                            mt-5 sm:mt-6
                            text-[30px] sm:text-[42px]
                            md:text-[48px] lg:text-[54px]
                            xl:text-[60px]
                            font-bold leading-[1.15]
                            tracking-tight text-white
                            drop-shadow-lg"
                    >

                        Build Your Future.

                        <span
                            className="block mt-1
                                bg-linear-to-r
                                from-sky-200 via-sky-300
                                to-blue-400
                                bg-clip-text text-transparent"
                        >
                            Build Tomorrow.
                        </span>

                    </h1>

                    {/* Accent Line */}

                    <div
                        aria-hidden="true"
                        className="careers-accent
                            mx-auto mt-5 h-1 w-24
                            origin-center rounded-full
                            bg-linear-to-r
                            from-blue-600 via-sky-400
                            to-sky-200
                            lg:mx-0 lg:origin-left"
                    />

                    {/* Description */}

                    <p
                        className="careers-hero-item
                            mx-auto mt-5 max-w-[650px]
                            text-sm sm:text-base
                            lg:mx-0 lg:text-lg
                            leading-relaxed
                            text-slate-200"
                    >
                        Explore opportunities to grow
                        professionally and contribute to
                        meaningful infrastructure and
                        engineering projects with OSICS.
                    </p>

                    {/* ==================================
                        APPLY NOW BUTTON
                    ================================== */}

                    <div
                        className="careers-hero-item
                            mt-7 sm:mt-8
                            flex justify-center
                            lg:justify-start"
                    >

                        <a
                            href="#career-application"
                            onClick={handleApplyClick}
                            className="group relative isolate
                                inline-flex items-center
                                justify-center gap-3
                                overflow-hidden rounded-lg
                                border border-sky-300/30
                                bg-linear-to-r
                                from-blue-700 to-blue-500
                                px-6 py-3.5
                                text-sm sm:text-base
                                font-semibold text-white
                                shadow-[0_5px_25px_rgba(37,99,235,0.35)]
                                hover:shadow-[0_8px_35px_rgba(37,99,235,0.6)]
                                motion-safe:hover:-translate-y-1
                                transition-all duration-300
                                focus-visible:outline-2
                                focus-visible:outline-offset-4
                                focus-visible:outline-white
                                motion-reduce:transition-none"
                        >

                            {/* Hover Background */}

                            <span
                                aria-hidden="true"
                                className="absolute inset-0
                                    -z-10 translate-y-full
                                    bg-linear-to-r
                                    from-[#123453] to-blue-700
                                    group-hover:translate-y-0
                                    transition-transform
                                    duration-500
                                    motion-reduce:transition-none"
                            />

                            {/* Shine Effect */}

                            <span
                                aria-hidden="true"
                                className="absolute -left-full
                                    top-0 h-full w-[60%]
                                    -skew-x-25
                                    bg-linear-to-r
                                    from-transparent
                                    via-white/35
                                    to-transparent
                                    motion-safe:group-hover:left-[150%]
                                    transition-all duration-700"
                            />

                            Apply Now

                            <ArrowUpRight
                                size={20}
                                aria-hidden="true"
                                className="motion-safe:group-hover:translate-x-1
                                    motion-safe:group-hover:-translate-y-1
                                    transition-transform duration-300
                                    motion-reduce:transition-none"
                            />

                        </a>

                    </div>

                    {/* ==================================
                        BREADCRUMB
                    ================================== */}

                    <nav
                        aria-label="Breadcrumb"
                        className="careers-breadcrumb
                            mt-7 sm:mt-8"
                    >

                        <ol
                            className="flex flex-wrap
                                items-center justify-center
                                gap-2 text-xs sm:text-sm
                                text-slate-300
                                lg:justify-start"
                        >

                            <li>
                                <Link
                                    to="/"
                                    className="inline-flex
                                        items-center gap-1.5
                                        hover:text-sky-300
                                        transition-colors
                                        duration-300
                                        focus-visible:outline-2
                                        focus-visible:outline-white"
                                >

                                    <Home
                                        size={15}
                                        aria-hidden="true"
                                    />

                                    Home

                                </Link>
                            </li>

                            <li aria-hidden="true">
                                <ChevronRight size={15} />
                            </li>

                            <li
                                aria-current="page"
                                className="font-semibold
                                    text-sky-200"
                            >
                                Careers
                            </li>

                        </ol>

                    </nav>

                </div>

            </div>

            {/* Bottom Accent Border */}

            <div
                aria-hidden="true"
                className="absolute bottom-0 left-0
                    h-[3px] w-full
                    bg-linear-to-r
                    from-[#123453]
                    via-sky-400 to-blue-700"
            />

        </section>
    );
};

export default CareersHero;