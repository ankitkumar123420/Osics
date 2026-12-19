import React, { useRef } from "react";
import { Link } from "react-router-dom";
import { Home, ChevronRight } from "lucide-react";

import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import companyHeroImage from "../../../assets/About/CompanyProfile/CompanyProfile-hero.jpg";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const CompanyProfileHero = () => {
    const heroRef = useRef(null);
    const imageRef = useRef(null);
    const lineRef = useRef(null);
    const glowRef = useRef(null);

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

                // Cinematic background image reveal

                tl.from(imageRef.current, {
                    scale: 1.15,
                    duration: 2,
                })

                    // Animated accent line

                    .from(
                        ".profile-accent",
                        {
                            scaleX: 0,
                            opacity: 0,
                            duration: 0.8,
                            transformOrigin: "center",
                        },
                        "-=1.6"
                    )

                    // Masked heading reveal

                    .from(
                        ".profile-title",
                        {
                            yPercent: 110,
                            duration: 1,
                            clearProps: "transform",
                        },
                        "-=0.6"
                    )

                    // Description reveal

                    .from(
                        ".profile-description",
                        {
                            y: 25,
                            opacity: 0,
                            duration: 0.8,
                            clearProps: "transform,opacity",
                        },
                        "-=0.6"
                    )

                    // Breadcrumb staggered animation

                    .from(
                        ".profile-breadcrumb-item",
                        {
                            y: 15,
                            opacity: 0,
                            duration: 0.5,
                            stagger: 0.1,
                            clearProps: "transform,opacity",
                        },
                        "-=0.4"
                    );

                // Animated bottom gradient border

                gsap.to(lineRef.current, {
                    backgroundPosition: "300% 50%",
                    duration: 6,
                    repeat: -1,
                    ease: "none",
                });

                // Desktop-only animations

                if (desktop) {
                    // Background parallax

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

                    // Floating ambient glow

                    gsap.to(glowRef.current, {
                        x: 80,
                        y: -30,
                        scale: 1.15,
                        duration: 6,
                        repeat: -1,
                        yoyo: true,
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
            aria-labelledby="company-profile-title"
            className="relative isolate overflow-hidden
                flex items-center justify-center
                min-h-[260px]
                sm:min-h-[290px]
                md:min-h-[320px]
                lg:min-h-[350px]
                bg-[#071c30]"
        >

            {/* =====================================
                BACKGROUND IMAGE
            ===================================== */}

            <img
                ref={imageRef}
                src={companyHeroImage}
                alt=""
                aria-hidden="true"
                fetchPriority="high"
                loading="eager"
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

            {/* Additional vertical overlay */}

            <div
                aria-hidden="true"
                className="absolute inset-0 -z-10
                    bg-linear-to-t
                    from-[#071c30]/50
                    via-transparent
                    to-[#071c30]/10"
            />

            {/* =====================================
                AMBIENT BACKGROUND GLOW
            ===================================== */}

            <div
                ref={glowRef}
                aria-hidden="true"
                className="hidden lg:block
                    absolute -top-32 -right-24
                    w-[450px] h-[450px]
                    rounded-full bg-blue-500/15
                    blur-[120px]
                    pointer-events-none -z-10"
            />

            {/* =====================================
                DECORATIVE CIRCLES
            ===================================== */}

            <div
                aria-hidden="true"
                className="hidden lg:block absolute
                    -right-40 -bottom-72
                    w-[600px] h-[600px]
                    rounded-full border border-white/10
                    pointer-events-none"
            />

            <div
                aria-hidden="true"
                className="hidden lg:block absolute
                    -right-28 -bottom-60
                    w-[500px] h-[500px]
                    rounded-full border border-cyan-300/15
                    pointer-events-none"
            />

            {/* =====================================
                MAIN HERO CONTENT
            ===================================== */}

            <div
                className="relative z-10
                    w-full max-w-[1440px]
                    mx-auto
                    px-5 sm:px-8 lg:px-16
                    py-10 sm:py-12
                    text-center"
            >

                {/* Animated accent line */}

                <div
                    aria-hidden="true"
                    className="profile-accent
                        mx-auto mb-4 sm:mb-5
                        h-[3px] w-14 sm:w-20
                        rounded-full
                        bg-linear-to-r
                        from-blue-500 via-cyan-300 to-blue-500"
                />

                {/* Main SEO heading */}

                <div className="overflow-hidden">

                    <h1
                        id="company-profile-title"
                        className="profile-title
                            text-3xl sm:text-4xl
                            md:text-5xl lg:text-6xl
                            font-bold tracking-tight
                            leading-tight text-white
                            drop-shadow-lg"
                    >
                        Company Profile
                    </h1>

                </div>

                {/* Description */}

                <p
                    className="profile-description
                        max-w-2xl mx-auto
                        mt-4 sm:mt-5
                        text-sm sm:text-base md:text-lg
                        font-medium
                        leading-relaxed
                        text-slate-100"
                >
                    Discover our journey, engineering expertise
                    and commitment to shaping sustainable
                    infrastructure.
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

                        <li className="profile-breadcrumb-item">

                            <Link
                                to="/"
                                className="group relative
                                    inline-flex items-center gap-2
                                    text-white font-medium
                                    hover:text-cyan-300
                                    focus-visible:outline-2
                                    focus-visible:outline-cyan-300
                                    transition-colors duration-300"
                            >

                                <Home
                                    size={17}
                                    aria-hidden="true"
                                    className="text-cyan-300
                                        group-hover:-translate-y-0.5
                                        transition-transform duration-300
                                        motion-reduce:transform-none"
                                />

                                Home

                                <span
                                    aria-hidden="true"
                                    className="absolute -bottom-1
                                        left-0 w-full h-px
                                        bg-cyan-300
                                        scale-x-0 origin-left
                                        group-hover:scale-x-100
                                        transition-transform duration-300"
                                />

                            </Link>

                        </li>

                        {/* Separator */}

                        <li
                            aria-hidden="true"
                            className="profile-breadcrumb-item"
                        >
                            <ChevronRight
                                size={16}
                                className="text-white/60"
                            />
                        </li>

                        {/* About Us */}

                        <li className="profile-breadcrumb-item">

                            <Link
                                to="/about"
                                className="group relative
                                    font-medium text-white
                                    hover:text-cyan-300
                                    focus-visible:outline-2
                                    focus-visible:outline-cyan-300
                                    transition-colors duration-300"
                            >

                                About Us

                                <span
                                    aria-hidden="true"
                                    className="absolute -bottom-1
                                        left-0 h-px w-full
                                        bg-cyan-300
                                        scale-x-0 origin-left
                                        group-hover:scale-x-100
                                        transition-transform duration-300"
                                />

                            </Link>

                        </li>

                        {/* Separator */}

                        <li
                            aria-hidden="true"
                            className="profile-breadcrumb-item"
                        >
                            <ChevronRight
                                size={16}
                                className="text-white/60"
                            />
                        </li>

                        {/* Current Page */}

                        <li
                            aria-current="page"
                            className="profile-breadcrumb-item
                                font-semibold text-cyan-300"
                        >
                            Company Profile
                        </li>

                    </ol>

                </nav>

            </div>

            {/* =====================================
                ANIMATED BOTTOM GRADIENT LINE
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

export default CompanyProfileHero;