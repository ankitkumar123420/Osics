import React, { useRef } from "react";

import { ArrowUpRight } from "lucide-react";

import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { careerBenefits } from "../../Data/careersData";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const WhyJoinUs = () => {
    const sectionRef = useRef(null);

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

                // Heading Animation

                gsap.from(
                    select(".career-heading-item"),
                    {
                        y: 30,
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

                // Cards Animation

                ScrollTrigger.batch(
                    select(".career-card"),
                    {
                        start: "top 92%",
                        once: true,

                        onEnter: (batch) => {
                            gsap.from(batch, {
                                y: desktop ? 45 : 25,
                                scale: 0.97,
                                duration: 0.85,
                                stagger: 0.13,
                                ease: "power3.out",
                                clearProps: "transform",
                            });
                        },
                    }
                );

                // Decorative Background Animation

                if (desktop) {
                    gsap.to(
                        select(".career-decoration"),
                        {
                            y: -70,
                            rotation: 20,
                            ease: "none",

                            scrollTrigger: {
                                trigger: sectionRef.current,
                                start: "top bottom",
                                end: "bottom top",
                                scrub: 1.5,
                            },
                        }
                    );
                }
            }
        );

        return () => mm.revert();

    }, { scope: sectionRef });

    return (
        <section
            ref={sectionRef}
            aria-labelledby="why-join-osics-title"
            className="relative isolate overflow-hidden
                bg-linear-to-b from-white to-slate-50
                px-4 sm:px-6 lg:px-12 xl:px-16
                py-10 sm:py-14 lg:py-18"
        >

            {/* ======================================
                DECORATIVE BACKGROUND
            ====================================== */}

            <div
                aria-hidden="true"
                className="career-decoration
                    absolute -top-40 -right-40
                    -z-10 hidden lg:block
                    h-[450px] w-[450px]
                    rounded-full
                    border border-blue-100
                    pointer-events-none"
            />

            <div
                aria-hidden="true"
                className="absolute -top-52 -right-52
                    -z-10 hidden lg:block
                    h-[550px] w-[550px]
                    rounded-full
                    border border-blue-100/70
                    pointer-events-none"
            />

            <div
                aria-hidden="true"
                className="absolute -bottom-40 -left-40
                    -z-10 hidden lg:block
                    h-96 w-96 rounded-full
                    bg-sky-100/60 blur-[100px]
                    pointer-events-none"
            />

            <div className="mx-auto max-w-[1440px]">

                {/* ==================================
                    SECTION HEADING
                ================================== */}

                <div className="mx-auto max-w-3xl text-center">

                    <span
                        className="career-heading-item
                            inline-flex items-center gap-2
                            rounded-full
                            border border-blue-100
                            bg-blue-50
                            px-4 py-2
                            text-[11px] sm:text-xs
                            font-bold uppercase
                            tracking-[0.18em]
                            text-blue-700"
                    >

                        <span
                            aria-hidden="true"
                            className="h-2 w-2 rounded-full
                                bg-blue-600"
                        />

                        Grow With Us

                    </span>

                    <h2
                        id="why-join-osics-title"
                        className="career-heading-item
                            mt-4 text-[28px]
                            sm:text-[36px]
                            lg:text-[44px]
                            font-bold leading-tight
                            tracking-tight text-[#123453]"
                    >

                        Why Join{" "}

                        <span
                            className="bg-linear-to-r
                                from-blue-700 to-sky-500
                                bg-clip-text text-transparent"
                        >
                            OSICS?
                        </span>

                    </h2>

                    {/* Heading Divider */}

                    <div
                        aria-hidden="true"
                        className="career-heading-item
                            mt-4 flex items-center
                            justify-center gap-1.5"
                    >

                        <span className="h-[3px] w-10 rounded-full bg-[#123453]" />

                        <span className="h-[3px] w-5 rounded-full bg-sky-400" />

                        <span className="h-[3px] w-10 rounded-full bg-blue-600" />

                    </div>

                    <p
                        className="career-heading-item
                            mx-auto mt-5 max-w-[700px]
                            text-sm sm:text-base
                            lg:text-[17px]
                            leading-relaxed text-slate-600"
                    >
                        Build your professional journey in an
                        environment that values engineering
                        excellence, collaboration, innovation
                        and meaningful infrastructure development.
                    </p>

                </div>

                {/* ==================================
                    CAREER BENEFITS CARDS
                ================================== */}

                <div
                    className="mt-8 sm:mt-10 lg:mt-12
                        grid grid-cols-1
                        sm:grid-cols-2 xl:grid-cols-4
                        gap-4 sm:gap-5 lg:gap-6"
                >

                    {careerBenefits.map((benefit) => {

                        const Icon = benefit.icon;

                        return (
                            <article
                                key={benefit.id}
                                aria-labelledby={`career-benefit-${benefit.id}`}
                                className="career-card
                                    group relative isolate
                                    flex h-full min-w-0
                                    flex-col overflow-hidden
                                    rounded-xl sm:rounded-2xl
                                    border border-slate-200
                                    bg-white
                                    p-5 sm:p-6 lg:p-7
                                    shadow-[0_5px_25px_rgba(18,52,83,0.06)]
                                    hover:border-blue-500
                                    hover:shadow-[0_15px_40px_rgba(18,52,83,0.20)]
                                    motion-safe:hover:-translate-y-2
                                    transition-all duration-500
                                    motion-reduce:transition-none"
                            >

                                {/* ==================
                                    HOVER BACKGROUND
                                ================== */}

                                <div
                                    aria-hidden="true"
                                    className="absolute inset-0 -z-10
                                        bg-linear-to-br
                                        from-[#071c30]
                                        via-[#123453]
                                        to-blue-800
                                        opacity-0
                                        group-hover:opacity-100
                                        transition-opacity
                                        duration-500
                                        motion-reduce:transition-none"
                                />

                                {/* Animated Top Border */}

                                <div
                                    aria-hidden="true"
                                    className="absolute top-0 left-0
                                        h-[3px] w-full
                                        origin-left scale-x-0
                                        bg-linear-to-r
                                        from-blue-600
                                        via-sky-300
                                        to-blue-400
                                        group-hover:scale-x-100
                                        transition-transform
                                        duration-500
                                        motion-reduce:transition-none"
                                />

                                {/* Decorative Circles */}

                                <div
                                    aria-hidden="true"
                                    className="absolute -top-12 -right-12
                                        h-36 w-36 rounded-full
                                        border border-blue-100
                                        group-hover:border-white/15
                                        motion-safe:group-hover:scale-125
                                        transition-all duration-700
                                        pointer-events-none"
                                />

                                <div
                                    aria-hidden="true"
                                    className="absolute -top-16 -right-16
                                        h-44 w-44 rounded-full
                                        border border-blue-100/70
                                        group-hover:border-white/10
                                        motion-safe:group-hover:scale-125
                                        transition-all duration-700
                                        pointer-events-none"
                                />

                                {/* Decorative Card Number */}

                                <span
                                    aria-hidden="true"
                                    className="absolute top-5 right-5
                                        text-[36px] lg:text-[42px]
                                        font-bold leading-none
                                        text-slate-200
                                        group-hover:text-white/15
                                        transition-colors
                                        duration-500"
                                >
                                    {String(benefit.id).padStart(2, "0")}
                                </span>

                                {/* ==================
                                    ANIMATED ICON
                                ================== */}

                                <div
                                    className="relative
                                        flex h-14 w-14
                                        sm:h-16 sm:w-16
                                        items-center justify-center
                                        rounded-xl
                                        border border-blue-100
                                        bg-linear-to-br
                                        from-blue-50 to-sky-100
                                        text-blue-700
                                        group-hover:border-white/25
                                        group-hover:bg-white/15
                                        group-hover:bg-none
                                        group-hover:text-sky-300
                                        motion-safe:group-hover:-rotate-6
                                        motion-safe:group-hover:scale-110
                                        transition-all duration-500
                                        motion-reduce:transition-none"
                                >

                                    <Icon
                                        size={30}
                                        strokeWidth={1.7}
                                        aria-hidden="true"
                                    />

                                </div>

                                {/* ==================
                                    CARD TITLE
                                ================== */}

                                <h3
                                    id={`career-benefit-${benefit.id}`}
                                    className="relative mt-5
                                        text-lg lg:text-xl
                                        font-bold leading-snug
                                        text-[#123453]
                                        group-hover:text-white
                                        transition-colors
                                        duration-500"
                                >
                                    {benefit.title}
                                </h3>

                                {/* Card Accent */}

                                <div
                                    aria-hidden="true"
                                    className="mt-3 h-[3px] w-9
                                        rounded-full bg-blue-500
                                        group-hover:w-16
                                        group-hover:bg-sky-300
                                        transition-all duration-500
                                        motion-reduce:transition-none"
                                />

                                {/* ==================
                                    DESCRIPTION
                                ================== */}

                                <p
                                    className="relative mt-4
                                        text-sm sm:text-[15px]
                                        leading-[1.8]
                                        text-slate-600
                                        group-hover:text-slate-200
                                        transition-colors
                                        duration-500"
                                >
                                    {benefit.description}
                                </p>

                                {/* Decorative Bottom Arrow */}

                                <div
                                    aria-hidden="true"
                                    className="mt-auto pt-5
                                        flex justify-end"
                                >

                                    <div
                                        className="flex h-9 w-9
                                            items-center justify-center
                                            rounded-full
                                            border border-slate-200
                                            text-blue-700
                                            group-hover:border-sky-300/40
                                            group-hover:bg-white/10
                                            group-hover:text-sky-300
                                            transition-all duration-500"
                                    >

                                        <ArrowUpRight
                                            size={18}
                                            className="motion-safe:group-hover:rotate-12
                                                transition-transform
                                                duration-500
                                                motion-reduce:transition-none"
                                        />

                                    </div>

                                </div>

                            </article>
                        );
                    })}

                </div>

            </div>

        </section>
    );
};

export default WhyJoinUs;