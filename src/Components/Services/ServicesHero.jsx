import React, { useRef } from "react";
import { Link } from "react-router-dom";

import {
    Home,
    ChevronRight,
    DraftingCompass,
} from "lucide-react";

import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import heroImage from "../../assets/Services/services-hero.jpg";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const ServicesHero = () => {

    const heroRef = useRef(null);
    const imageRef = useRef(null);
    const glowRef = useRef(null);
    const borderRef = useRef(null);

    // ==========================================
    // GSAP ANIMATIONS
    // ==========================================

    useGSAP(() => {

        const mm = gsap.matchMedia();

        mm.add(
            {
                desktop: "(min-width: 1024px)",
                mobile: "(max-width: 1023px)",
                reducedMotion: "(prefers-reduced-motion: reduce)",
            },

            (context) => {

                const { desktop, reducedMotion } =
                    context.conditions;

                if (reducedMotion) return;

                const tl = gsap.timeline({
                    defaults: {
                        ease: "power3.out",
                    },
                });

                // Cinematic background reveal

                tl.from(imageRef.current, {
                    scale: 1.15,
                    duration: 2,
                })

                    // Engineering badge

                    .from(
                        ".services-badge",
                        {
                            y: 20,
                            opacity: 0,
                            duration: 0.7,
                            clearProps: "transform,opacity",
                        },
                        "-=1.7"
                    )

                    // Accent line

                    .from(
                        ".services-accent",
                        {
                            scaleX: 0,
                            opacity: 0,
                            transformOrigin: "center",
                            duration: 0.8,
                        },
                        "-=1.4"
                    )

                    // Masked heading reveal

                    .from(
                        ".services-title",
                        {
                            yPercent: 110,
                            duration: 1,
                            clearProps: "transform",
                        },
                        "-=0.8"
                    )

                    // Description reveal

                    .from(
                        ".services-description",
                        {
                            y: 25,
                            opacity: 0,
                            duration: 0.8,
                            clearProps: "transform,opacity",
                        },
                        "-=0.6"
                    )

                    // Breadcrumb stagger

                    .from(
                        ".services-breadcrumb-item",
                        {
                            y: 15,
                            opacity: 0,
                            stagger: 0.12,
                            duration: 0.5,
                            clearProps: "transform,opacity",
                        },
                        "-=0.5"
                    );

                // Animated bottom gradient

                gsap.to(borderRef.current, {
                    backgroundPosition: "300% 50%",
                    duration: 6,
                    repeat: -1,
                    ease: "none",
                });

                // ==================================
                // DESKTOP ONLY ANIMATIONS
                // ==================================

                if (desktop) {

                    // Background parallax

                    gsap.to(imageRef.current, {
                        yPercent: 8,
                        ease: "none",

                        scrollTrigger: {
                            trigger: heroRef.current,
                            start: "top top",
                            end: "bottom top",
                            scrub: 1.2,
                        },
                    });

                    // Floating ambient glow

                    gsap.to(glowRef.current, {
                        x: 60,
                        y: -30,
                        scale: 1.15,
                        duration: 7,
                        repeat: -1,
                        yoyo: true,
                        ease: "sine.inOut",
                    });

                    // Decorative engineering rings

                    gsap.to(".services-ring", {
                        rotation: 20,
                        scale: 1.06,
                        duration: 9,
                        repeat: -1,
                        yoyo: true,
                        stagger: 0.3,
                        ease: "sine.inOut",
                    });
                }
            }
        );

        return () => mm.revert();

    }, { scope: heroRef });

    return (

        <section
            ref={heroRef}
            aria-labelledby="services-title"
            className="relative isolate overflow-hidden
                flex items-center justify-center
                min-h-[260px]
                sm:min-h-[290px]
                md:min-h-[320px]
                lg:min-h-[350px]
                bg-[#071c30]"
        >

            {/* ======================================
                BACKGROUND IMAGE
            ====================================== */}

            <img
                ref={imageRef}
                src={heroImage}
                alt=""
                aria-hidden="true"
                loading="eager"
                fetchPriority="high"
                className="absolute -top-[10%] left-0
                    h-[120%] w-full
                    object-cover object-center
                    -z-20"
            />

            {/* ======================================
                NAVY GRADIENT OVERLAY
            ====================================== */}

            <div
                aria-hidden="true"
                className="absolute inset-0 -z-10
                    bg-linear-to-r
                    from-[#061827]/65
                    via-[#123453]/50
                    to-[#061827]/35"
            />

            <div
                aria-hidden="true"
                className="absolute inset-0 -z-10
                    bg-linear-to-t
                    from-[#071c30]/40
                    via-transparent
                    to-[#071c30]/5"
            />

            {/* ======================================
                AMBIENT GLOW
            ====================================== */}

            <div
                ref={glowRef}
                aria-hidden="true"
                className="hidden lg:block absolute
                    -top-32 -right-24
                    h-[450px] w-[450px]
                    rounded-full bg-blue-500/20
                    blur-[120px]
                    pointer-events-none -z-10"
            />

            {/* ======================================
                DECORATIVE ENGINEERING PATTERNS
            ====================================== */}

            <div
                aria-hidden="true"
                className="services-ring hidden lg:block
                    absolute -right-40 -bottom-72
                    h-[600px] w-[600px]
                    rounded-full border border-white/15
                    pointer-events-none"
            />

            <div
                aria-hidden="true"
                className="services-ring hidden lg:block
                    absolute -right-28 -bottom-60
                    h-[500px] w-[500px]
                    rounded-full border border-cyan-300/20
                    pointer-events-none"
            />

            <div
                aria-hidden="true"
                className="services-ring hidden lg:block
                    absolute -left-40 -top-64
                    h-[500px] w-[500px]
                    rounded-full border border-white/10
                    pointer-events-none"
            />

            {/* ======================================
                MAIN HERO CONTENT
            ====================================== */}

            <div
                className="relative z-10
                    mx-auto w-full max-w-[1440px]
                    px-4 sm:px-8 lg:px-16
                    py-10 sm:py-12
                    text-center"
            >

                {/* Engineering Badge */}

                <div
                    className="services-badge group
                        inline-flex items-center justify-center
                        gap-2 rounded-full
                        border border-white/25
                        bg-white/10 backdrop-blur-sm
                        px-3 py-1.5 sm:px-4 sm:py-2
                        text-[10px] sm:text-xs
                        font-semibold uppercase
                        tracking-wider text-white
                        hover:bg-white/20
                        hover:border-cyan-300/60
                        transition-colors duration-300"
                >

                    <DraftingCompass
                        size={17}
                        aria-hidden="true"
                        className="shrink-0 text-cyan-300
                            motion-safe:group-hover:rotate-12
                            transition-transform duration-300
                            motion-reduce:transition-none"
                    />

                    Engineering &amp; Consultancy

                </div>

                {/* Animated Accent */}

                <div
                    aria-hidden="true"
                    className="services-accent
                        mx-auto mt-4 mb-3 sm:mb-4
                        h-[3px] w-16 sm:w-20
                        rounded-full
                        bg-linear-to-r
                        from-blue-500
                        via-cyan-300
                        to-blue-500"
                />

                {/* Main Heading */}

                <div className="overflow-hidden">

                    <h1
                        id="services-title"
                        className="services-title
                            text-3xl sm:text-4xl
                            md:text-5xl lg:text-6xl
                            font-bold tracking-tight
                            leading-tight text-white
                            drop-shadow-lg"
                    >
                        Our Services
                    </h1>

                </div>

                {/* Hero Description */}

                <p
                    className="services-description
                        mx-auto mt-4 max-w-3xl
                        text-sm sm:text-base md:text-lg
                        font-medium leading-relaxed
                        text-white drop-shadow-md"
                >

                    Comprehensive engineering and consultancy
                    solutions across the infrastructure lifecycle.

                </p>

                {/* ======================================
                    BREADCRUMB NAVIGATION
                ====================================== */}

                <nav
                    aria-label="Breadcrumb"
                    className="mt-6 sm:mt-7"
                >

                    <ol
                        className="flex flex-wrap
                            items-center justify-center
                            gap-x-2 gap-y-2 sm:gap-x-3
                            text-xs sm:text-sm md:text-base"
                    >

                        {/* Home */}

                        <li className="services-breadcrumb-item">

                            <Link
                                to="/"
                                className="group relative
                                    inline-flex items-center gap-2
                                    font-medium text-white
                                    hover:text-cyan-300
                                    transition-colors duration-300
                                    focus-visible:outline-2
                                    focus-visible:outline-cyan-300
                                    focus-visible:outline-offset-4"
                            >

                                <Home
                                    size={17}
                                    aria-hidden="true"
                                    className="text-cyan-300
                                        motion-safe:group-hover:-translate-y-1
                                        transition-transform duration-300"
                                />

                                Home

                                <span
                                    aria-hidden="true"
                                    className="absolute -bottom-1
                                        left-0 h-px w-full
                                        bg-cyan-300
                                        origin-left scale-x-0
                                        group-hover:scale-x-100
                                        transition-transform duration-300
                                        motion-reduce:transition-none"
                                />

                            </Link>

                        </li>

                        {/* Separator */}

                        <li
                            aria-hidden="true"
                            className="services-breadcrumb-item"
                        >

                            <ChevronRight
                                size={16}
                                className="text-white/60"
                            />

                        </li>

                        {/* Current Page */}

                        <li
                            aria-current="page"
                            className="services-breadcrumb-item
                                font-semibold text-cyan-300"
                        >
                            Services
                        </li>

                    </ol>

                </nav>

            </div>

            {/* ======================================
                ANIMATED BOTTOM GRADIENT
            ====================================== */}

            <div
                ref={borderRef}
                aria-hidden="true"
                className="absolute bottom-0 left-0
                    h-1 w-full
                    bg-[linear-gradient(90deg,#123453,#2563eb,#38bdf8,#93c5fd,#123453)]
                    bg-size-[300%_100%]
                    bg-position-[0%_50%]"
            />

        </section>
    );
};

export default ServicesHero;