import React, { useRef } from "react";
import { Link } from "react-router-dom";
import { Home, ChevronRight } from "lucide-react";

import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import aboutHeroImage from "../../assets/About/abouthero.jpg";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const AboutHero = () => {
    const heroRef = useRef(null);
    const imageRef = useRef(null);
    const gridRef = useRef(null);
    const circleRef = useRef(null);
    const lineRef = useRef(null);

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
                const { desktop, reducedMotion } = context.conditions;

                if (reducedMotion) return;

                const tl = gsap.timeline();

                // Background image animation
                tl.from(imageRef.current, {
                    scale: 1.15,
                    duration: 2,
                    ease: "power3.out",
                })

                    // Heading animation
                    .from(
                        ".about-title",
                        {
                            y: 20,
                            opacity: 0,
                            duration: 0.8,
                            ease: "power3.out",
                            clearProps: "transform,opacity",
                        },
                        "-=1.7"
                    )

                    // Paragraph animation
                    .from(
                        ".about-description",
                        {
                            y: 30,
                            opacity: 0,
                            duration: 0.9,
                            ease: "power3.out",
                            clearProps: "transform,opacity",
                        },
                        "-=0.5"
                    )

                    // Breadcrumb animation
                    .from(
                        ".about-breadcrumb",
                        {
                            x: -25,
                            opacity: 0,
                            duration: 0.7,
                            ease: "power3.out",
                            clearProps: "transform,opacity",
                        },
                        "-=0.4"
                    );

                // Animated bottom gradient line
                gsap.to(lineRef.current, {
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
                            scrub: true,
                        },
                    });

                    // Moving engineering grid
                    gsap.to(gridRef.current, {
                        backgroundPosition: "40px 40px",
                        duration: 12,
                        repeat: -1,
                        ease: "none",
                    });

                    // Rotating decorative circle
                    gsap.to(circleRef.current, {
                        rotation: 360,
                        duration: 50,
                        repeat: -1,
                        ease: "none",
                    });
                }
            }
        );

        return () => mm.revert();

    }, { scope: heroRef });

    return (
        <section
            ref={heroRef}
            aria-label="About Us"
            className="relative isolate overflow-hidden
                min-h-[240px]
                sm:min-h-[270px]
                md:min-h-[300px]
                lg:min-h-[340px]
                flex items-center
                bg-[#123453]"
        >

            {/* =====================================
                BACKGROUND IMAGE
            ===================================== */}

            <img
                ref={imageRef}
                src={aboutHeroImage}
                alt=""
                aria-hidden="true"
                fetchPriority="high"
                className="absolute
                    -top-[10%] left-0
                    w-full h-[120%]
                    object-cover object-center
                    -z-20"
            />

            {/* =====================================
                DARKER GRADIENT OVERLAY
            ===================================== */}

            <div
                aria-hidden="true"
                className="absolute inset-0 -z-10
                    bg-linear-to-r
                    from-[#061827]/80
                    via-[#123453]/55
                    to-[#123453]/35"
            />

            {/* Additional mobile overlay */}

            <div
                aria-hidden="true"
                className="absolute inset-0 -z-10
                    bg-black/20 lg:bg-transparent"
            />

            {/* =====================================
                ENGINEERING GRID
            ===================================== */}

            <div
                ref={gridRef}
                aria-hidden="true"
                className="absolute inset-0 -z-10
                    opacity-10
                    pointer-events-none
                    bg-[linear-gradient(to_right,#ffffff30_1px,transparent_1px),linear-gradient(to_bottom,#ffffff30_1px,transparent_1px)]
                    bg-size-[40px_40px]"
            />

            {/* =====================================
                DECORATIVE CIRCLES
            ===================================== */}

            <div
                aria-hidden="true"
                className="hidden lg:block absolute
                    -right-32 -bottom-64
                    w-[550px] h-[550px]
                    rounded-full
                    border border-white/15
                    pointer-events-none"
            />

            <div
                ref={circleRef}
                aria-hidden="true"
                className="hidden lg:block absolute
                    -right-16 -bottom-48
                    w-[420px] h-[420px]
                    rounded-full
                    border border-dashed border-cyan-300/30
                    pointer-events-none"
            />

            {/* =====================================
                MAIN CONTENT
            ===================================== */}

            <div
                className="relative z-10
                    w-full max-w-[1440px]
                    mx-auto
                    px-5 sm:px-8
                    md:px-12 lg:px-16
                    2xl:px-24
                    py-8 sm:py-10 text-center"
            >

                <h1 className="about-title text-3xl sm:text-4xl lg:text-5xl
                    font-bold text-white tracking-tight drop-shadow-lg mb-4">
                    About Us
                </h1>

                {/* Paragraph */}

                <p
                    className="about-description
                        max-w-2xl mx-auto
                        text-sm sm:text-lg
                        md:text-xl lg:text-xl
                        font-bold
                        text-white
                        leading-relaxed
                        drop-shadow-lg"
                >
                    Shaping the future of infrastructure through
                    multidisciplinary engineering expertise,
                    innovation and professional consultancy.
                </p>

                {/* =====================================
                    BREADCRUMB NAVIGATION
                ===================================== */}

                <nav
                    aria-label="Breadcrumb"
                    className="about-breadcrumb
                        flex flex-wrap items-center justify-center
                        gap-3 mt-5 sm:mt-6
                        text-sm sm:text-base"
                >

                    <Link
                        to="/"
                        className="group flex items-center gap-2
                            text-white font-medium
                            hover:text-cyan-300
                            transition-colors duration-300
                            focus-visible:outline-2
                            focus-visible:outline-cyan-300"
                    >
                        <Home
                            size={18}
                            className="text-cyan-300
                                transition-transform duration-300
                                group-hover:-translate-y-0.5
                                motion-reduce:transform-none"
                        />

                        Home
                    </Link>

                    <ChevronRight
                        size={17}
                        className="text-white/70"
                    />

                    <span
                        aria-current="page"
                        className="text-cyan-300 font-semibold"
                    >
                        About Us
                    </span>

                </nav>

            </div>

            {/* =====================================
                ANIMATED BOTTOM LINE
            ===================================== */}

            <div
                ref={lineRef}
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

export default AboutHero;