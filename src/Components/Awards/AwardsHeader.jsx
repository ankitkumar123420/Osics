import React, { useRef } from "react";
import { Link } from "react-router-dom";

import {
    Trophy,
    ChevronRight,
    Home,
    Sparkles,
} from "lucide-react";

import gsap from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

const AwardsHeader = () => {
    const sectionRef = useRef(null);

    // ==========================================
    // GSAP ANIMATIONS
    // ==========================================

    useGSAP(() => {
        const mm = gsap.matchMedia();

        mm.add(
            "(prefers-reduced-motion: no-preference)",
            () => {
                const select =
                    gsap.utils.selector(sectionRef);

                const tl = gsap.timeline({
                    defaults: {
                        ease: "power3.out",
                    },
                });

                tl.from(select(".award-breadcrumb"), {
                    y: -12,
                    opacity: 0,
                    duration: 0.5,
                });

                tl.from(
                    select(".award-icon"),
                    {
                        scale: 0.65,
                        rotation: -15,
                        opacity: 0,
                        duration: 0.7,
                    },
                    "-=0.2"
                );

                tl.from(
                    select(".award-heading-item"),
                    {
                        y: 22,
                        opacity: 0,
                        duration: 0.7,
                        stagger: 0.12,
                        clearProps: "transform,opacity",
                    },
                    "-=0.4"
                );

                tl.from(
                    select(".award-divider"),
                    {
                        scaleX: 0,
                        duration: 0.7,
                    },
                    "-=0.4"
                );
            }
        );

        return () => mm.revert();

    }, { scope: sectionRef });

    return (
        <section
            ref={sectionRef}
            aria-labelledby="awards-page-title"
            className="relative isolate overflow-hidden
                border-b border-slate-200
                bg-linear-to-b from-slate-50 to-white
                px-4 sm:px-6 lg:px-12 xl:px-16
                pt-5 sm:pt-6 lg:pt-8
                pb-8 sm:pb-10 lg:pb-12"
        >

            {/* ======================================
                DECORATIVE BACKGROUND
            ====================================== */}

            <div
                aria-hidden="true"
                className="absolute -top-48 -right-40
                    hidden lg:block -z-10
                    h-[450px] w-[450px]
                    rounded-full bg-blue-100/50
                    blur-[100px] pointer-events-none"
            />

            <div
                aria-hidden="true"
                className="absolute -bottom-48 -left-40
                    hidden lg:block -z-10
                    h-[400px] w-[400px]
                    rounded-full bg-amber-100/40
                    blur-[100px] pointer-events-none"
            />

            <div
                aria-hidden="true"
                className="absolute -top-24 -right-24
                    hidden md:block -z-10
                    h-72 w-72 rounded-full
                    border border-blue-100/70"
            />

            <div
                aria-hidden="true"
                className="absolute -top-32 -right-32
                    hidden md:block -z-10
                    h-96 w-96 rounded-full
                    border border-blue-100/60"
            />

            <div className="mx-auto max-w-[1440px]">

                {/* ==================================
                    BREADCRUMB
                ================================== */}

                <nav
                    aria-label="Breadcrumb"
                    className="award-breadcrumb"
                >
                    <ol
                        className="flex flex-wrap items-center
                            gap-2 text-xs sm:text-sm
                            font-medium text-slate-500"
                    >

                        <li>
                            <Link
                                to="/"
                                className="inline-flex items-center
                                    gap-1.5 hover:text-blue-600
                                    transition-colors duration-300
                                    focus-visible:outline-2
                                    focus-visible:outline-blue-600"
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
                            className="font-semibold text-[#123453]"
                        >
                            Awards & Recognition
                        </li>

                    </ol>
                </nav>

                {/* ==================================
                    MAIN HEADING
                ================================== */}

                <div
                    className="mx-auto mt-6 sm:mt-8
                        max-w-4xl text-center"
                >

                    {/* Trophy Icon */}

                    <div
                        className="award-icon group relative
                            mx-auto flex h-14 w-14
                            sm:h-16 sm:w-16
                            items-center justify-center
                            rounded-2xl
                            border border-amber-200
                            bg-linear-to-br
                            from-amber-50 to-amber-100
                            shadow-[0_5px_20px_rgba(212,175,55,0.15)]"
                    >

                        <Trophy
                            aria-hidden="true"
                            strokeWidth={1.6}
                            className="h-7 w-7 sm:h-8 sm:w-8
                                text-amber-700
                                motion-safe:group-hover:scale-110
                                motion-safe:group-hover:-rotate-6
                                transition-transform duration-300
                                motion-reduce:transition-none"
                        />

                        <Sparkles
                            size={16}
                            aria-hidden="true"
                            className="absolute -top-2 -right-2
                                text-amber-600"
                        />

                    </div>

                    {/* Small Label */}

                    <span
                        className="award-heading-item
                            mt-4 inline-block text-[10px]
                            sm:text-xs font-bold uppercase
                            tracking-[0.2em] text-amber-700"
                    >
                        Celebrating Excellence
                    </span>

                    {/* Main Heading */}

                    <h1
                        id="awards-page-title"
                        className="award-heading-item
                            mt-2 text-[28px]
                            sm:text-4xl md:text-[42px]
                            lg:text-[46px]
                            font-bold leading-tight
                            tracking-tight text-[#123453]"
                    >
                        Awards &{" "}

                        <span
                            className="bg-linear-to-r
                                from-blue-700 to-sky-500
                                bg-clip-text text-transparent"
                        >
                            Recognition
                        </span>

                    </h1>

                    {/* Animated Divider */}

                    <div
                        aria-hidden="true"
                        className="award-divider mx-auto mt-4
                            flex items-center justify-center gap-1.5"
                    >

                        <span
                            className="h-[3px] w-8
                                rounded-full bg-[#123453]"
                        />

                        <span
                            className="h-[3px] w-5
                                rounded-full bg-amber-500"
                        />

                        <span
                            className="h-[3px] w-8
                                rounded-full bg-blue-500"
                        />

                    </div>

                    {/* Description */}

                    <p
                        className="award-heading-item
                            mx-auto mt-4 max-w-2xl
                            text-sm sm:text-base
                            leading-relaxed text-slate-600"
                    >
                        Celebrating the milestones, achievements
                        and recognitions that reflect our
                        commitment to excellence in infrastructure
                        and engineering consultancy.
                    </p>

                </div>

            </div>

        </section>
    );
};

export default AwardsHeader;