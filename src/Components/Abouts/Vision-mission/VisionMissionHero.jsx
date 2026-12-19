import React, { useRef } from "react";
import { Link } from "react-router-dom";
import { Home, ChevronRight } from "lucide-react";

import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import heroImage from "../../../assets/About/VisionMission/vision-mission-hero.jpg";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const VisionMissionHero = () => {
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
                    scale: 1.18,
                    duration: 2.2,
                })

                    // Decorative accent animation

                    .from(
                        ".vm-accent",
                        {
                            scaleX: 0,
                            opacity: 0,
                            duration: 0.9,
                            transformOrigin: "center",
                        },
                        "-=1.8"
                    )

                    // Heading masked reveal

                    .from(
                        ".vm-title",
                        {
                            yPercent: 110,
                            duration: 1.1,
                            clearProps: "transform",
                        },
                        "-=0.7"
                    )

                    // Subtitle animation

                    .from(
                        ".vm-description",
                        {
                            y: 25,
                            opacity: 0,
                            duration: 0.9,
                            clearProps: "transform,opacity",
                        },
                        "-=0.7"
                    )

                    // Breadcrumb animation

                    .from(
                        ".vm-breadcrumb-item",
                        {
                            y: 15,
                            opacity: 0,
                            stagger: 0.12,
                            duration: 0.5,
                            clearProps: "transform,opacity",
                        },
                        "-=0.5"
                    );

                // Animated bottom gradient border

                gsap.to(borderRef.current, {
                    backgroundPosition: "300% 50%",
                    duration: 6,
                    repeat: -1,
                    ease: "none",
                });

                // Desktop-only animations

                if (desktop) {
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
                        x: 70,
                        y: -35,
                        scale: 1.2,
                        duration: 7,
                        repeat: -1,
                        yoyo: true,
                        ease: "sine.inOut",
                    });

                    // Decorative rings

                    gsap.to(".vm-ring", {
                        rotation: 15,
                        scale: 1.08,
                        duration: 8,
                        repeat: -1,
                        yoyo: true,
                        ease: "sine.inOut",
                        stagger: 0.4,
                    });
                }
            }
        );

        return () => mm.revert();

    }, { scope: heroRef });

    return (
        <section
            ref={heroRef}
            aria-labelledby="vision-mission-title"
            className="relative isolate overflow-hidden
                flex items-center justify-center
                min-h-[240px]
                sm:min-h-[280px]
                md:min-h-[310px]
                lg:min-h-[350px]
                bg-[#071c30]"
        >

            {/* =====================================
                BACKGROUND IMAGE
            ===================================== */}

            <img
                ref={imageRef}
                src={heroImage}
                alt=""
                aria-hidden="true"
                loading="eager"
                fetchPriority="high"
                className="absolute -top-[10%] left-0
                    w-full h-[120%]
                    object-cover object-center
                    -z-20"
            />

            {/* =====================================
                DARK NAVY OVERLAY
            ===================================== */}

            <div
                aria-hidden="true"
                className="absolute inset-0 -z-10
                    bg-linear-to-r
                    from-[#061827]/65
                    via-[#123453]/40
                    to-[#061827]/30"
            />

            <div
                aria-hidden="true"
                className="absolute inset-0 -z-10
                    bg-linear-to-t
                    from-[#071c30]/60
                    via-transparent
                    to-[#071c30]/10"
            />

            {/* =====================================
                ANIMATED AMBIENT GLOW
            ===================================== */}

            <div
                ref={glowRef}
                aria-hidden="true"
                className="hidden lg:block absolute
                    -top-40 -right-24
                    w-[450px] h-[450px]
                    rounded-full bg-blue-500/20
                    blur-[120px]
                    pointer-events-none -z-10"
            />

            {/* =====================================
                DECORATIVE RINGS
            ===================================== */}

            <div
                aria-hidden="true"
                className="vm-ring hidden lg:block
                    absolute -right-40 -bottom-72
                    w-[600px] h-[600px]
                    rounded-full border border-white/10
                    pointer-events-none"
            />

            <div
                aria-hidden="true"
                className="vm-ring hidden lg:block
                    absolute -right-28 -bottom-60
                    w-[500px] h-[500px]
                    rounded-full border border-cyan-300/20
                    pointer-events-none"
            />

            <div
                aria-hidden="true"
                className="vm-ring hidden lg:block
                    absolute -left-52 -top-72
                    w-[500px] h-[500px]
                    rounded-full border border-white/10
                    pointer-events-none"
            />

            {/* =====================================
                MAIN HERO CONTENT
            ===================================== */}

            <div
                className="relative z-10
                    w-full max-w-[1440px]
                    mx-auto px-5 sm:px-8 lg:px-16
                    py-10 sm:py-12
                    text-center"
            >

                {/* Animated Accent Line */}

                <div
                    aria-hidden="true"
                    className="vm-accent
                        mx-auto mb-4 sm:mb-5
                        h-[3px] w-14 sm:w-20
                        rounded-full
                        bg-linear-to-r
                        from-blue-500
                        via-cyan-300
                        to-blue-500"
                />

                {/* Main SEO Heading */}

                <div className="overflow-hidden">

                    <h1
                        id="vision-mission-title"
                        className="vm-title
                            text-3xl sm:text-4xl
                            md:text-5xl lg:text-6xl
                            font-bold tracking-tight
                            leading-tight text-white
                            drop-shadow-lg"
                    >
                        Vision &amp; Mission
                    </h1>

                </div>

                {/* Hero Description */}

                <p
                    className="vm-description
                        max-w-2xl mx-auto
                        mt-4 sm:mt-5
                        text-sm sm:text-base md:text-lg
                        font-medium leading-relaxed
                        text-slate-100"
                >
                    Driven by purpose, guided by excellence
                    and committed to engineering a better tomorrow.
                </p>

                {/* =====================================
                    BREADCRUMB NAVIGATION
                ===================================== */}

                <nav
                    aria-label="Breadcrumb"
                    className="mt-6 sm:mt-8"
                >

                    <ol
                        className="inline-flex flex-wrap
                            items-center justify-center
                            gap-x-2 gap-y-2 sm:gap-x-3
                            text-xs sm:text-sm md:text-base"
                    >

                        {/* Home */}

                        <li className="vm-breadcrumb-item">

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
                                        left-0 w-full h-px
                                        bg-cyan-300
                                        scale-x-0 origin-left
                                        group-hover:scale-x-100
                                        transition-transform duration-300
                                        motion-reduce:transition-none"
                                />

                            </Link>

                        </li>

                        {/* Separator */}

                        <li
                            aria-hidden="true"
                            className="vm-breadcrumb-item"
                        >

                            <ChevronRight
                                size={16}
                                className="text-white/60"
                            />

                        </li>

                        {/* About Us */}

                        <li className="vm-breadcrumb-item">

                            <Link
                                to="/about"
                                className="group relative
                                    font-medium text-white
                                    hover:text-cyan-300
                                    transition-colors duration-300
                                    focus-visible:outline-2
                                    focus-visible:outline-cyan-300
                                    focus-visible:outline-offset-4"
                            >

                                About Us

                                <span
                                    aria-hidden="true"
                                    className="absolute -bottom-1
                                        left-0 w-full h-px
                                        bg-cyan-300
                                        scale-x-0 origin-left
                                        group-hover:scale-x-100
                                        transition-transform duration-300
                                        motion-reduce:transition-none"
                                />

                            </Link>

                        </li>

                        {/* Separator */}

                        <li
                            aria-hidden="true"
                            className="vm-breadcrumb-item"
                        >

                            <ChevronRight
                                size={16}
                                className="text-white/60"
                            />

                        </li>

                        {/* Current Page */}

                        <li
                            aria-current="page"
                            className="vm-breadcrumb-item
                                font-semibold text-cyan-300"
                        >
                            Vision &amp; Mission
                        </li>

                    </ol>

                </nav>

            </div>

            {/* =====================================
                ANIMATED BOTTOM GRADIENT BORDER
            ===================================== */}

            <div
                ref={borderRef}
                aria-hidden="true"
                className="absolute bottom-0 left-0
                    w-full h-1
                    bg-[linear-gradient(90deg,#123453,#2563eb,#38bdf8,#93c5fd,#123453)]
                    bg-size-[300%_100%]
                    bg-position-[0%_50%]"
            />

        </section>
    );
};

export default VisionMissionHero;