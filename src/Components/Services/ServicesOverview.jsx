import React, { useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, Layers } from "lucide-react";

import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { servicesData } from "../../Data/ServicesData.js";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const ServicesOverview = () => {
    const sectionRef = useRef(null);

    // ==========================================
    // GSAP ANIMATIONS
    // ==========================================

    useGSAP(() => {
        const mm = gsap.matchMedia();

        mm.add(
            "(prefers-reduced-motion: no-preference)",
            () => {
                const select = gsap.utils.selector(sectionRef);

                // Heading animation

                gsap.from(select(".overview-heading"), {
                    y: 25,
                    opacity: 0,
                    duration: 0.8,
                    stagger: 0.12,
                    ease: "power3.out",
                    clearProps: "transform,opacity",

                    scrollTrigger: {
                        trigger: sectionRef.current,
                        start: "top 90%",
                        once: true,
                    },
                });

                // Service cards animation

                ScrollTrigger.batch(
                    select(".compact-service-card"),
                    {
                        start: "top 95%",
                        once: true,

                        onEnter: (batch) => {
                            gsap.fromTo(
                                batch,
                                {
                                    y: 25,
                                    opacity: 0,
                                },
                                {
                                    y: 0,
                                    opacity: 1,
                                    duration: 0.65,
                                    stagger: 0.07,
                                    ease: "power3.out",
                                    clearProps: "transform,opacity",
                                }
                            );
                        },
                    }
                );
            }
        );

        return () => mm.revert();

    }, { scope: sectionRef });

    return (
        <section
            ref={sectionRef}
            id="services-overview"
             tabIndex={-1}
            aria-labelledby="services-overview-title"
            className="relative isolate overflow-hidden
                bg-linear-to-b from-slate-50 to-white
                px-4 sm:px-6 lg:px-12 xl:px-16
                py-10 sm:py-12 lg:py-16
                scroll-mt-[120px]"
        >

            {/* ======================================
                DECORATIVE BACKGROUND
            ====================================== */}

            <div
                aria-hidden="true"
                className="absolute -top-40 -right-40
                    hidden lg:block h-[400px] w-[400px]
                    rounded-full bg-blue-100/50
                    blur-[100px] -z-10
                    pointer-events-none"
            />

            <div
                aria-hidden="true"
                className="absolute -bottom-40 -left-40
                    hidden lg:block h-[400px] w-[400px]
                    rounded-full bg-cyan-100/40
                    blur-[100px] -z-10
                    pointer-events-none"
            />

            <div className="mx-auto max-w-[1440px]">

                {/* ======================================
                    SECTION HEADING
                ====================================== */}

                <div className="mx-auto max-w-3xl text-center">

                    <span
                        className="overview-heading
                            inline-flex items-center gap-2
                            rounded-full border border-blue-100
                            bg-blue-50 px-3 py-1.5
                            text-xs font-semibold uppercase
                            tracking-wider text-blue-700"
                    >
                        <Layers
                            size={16}
                            aria-hidden="true"
                        />

                        Our Expertise
                    </span>

                    <h2
                        id="services-overview-title"
                        className="overview-heading mt-3
                            text-2xl sm:text-3xl
                            md:text-4xl lg:text-[42px]
                            font-bold tracking-tight
                            leading-tight text-[#123453]"
                    >
                        Explore Our{" "}
                        <span className="text-blue-600">
                            Services
                        </span>
                    </h2>

                    <div
                        aria-hidden="true"
                        className="overview-heading
                            mx-auto mt-3 h-[3px] w-16
                            rounded-full bg-linear-to-r
                            from-[#123453]
                            via-blue-600 to-cyan-400"
                    />

                    <p
                        className="overview-heading
                            mx-auto mt-3 max-w-2xl
                            text-sm sm:text-base
                            leading-relaxed text-slate-600"
                    >
                        Discover our comprehensive range of
                        engineering and infrastructure
                        consultancy services.
                    </p>

                </div>

                {/* ======================================
                    COMPACT SERVICES GRID
                ====================================== */}

                <nav
                    aria-label="Explore infrastructure services"
                    className="mt-7 sm:mt-9 lg:mt-10"
                >

                    <ul
                        className="grid grid-cols-1
                            min-[400px]:grid-cols-2
                            md:grid-cols-3 xl:grid-cols-4
                            gap-3 sm:gap-4 lg:gap-5"
                    >

                        {servicesData.map((service, index) => {
                            const Icon = service.icon;

                            return (
                                <li
                                    key={service.slug}
                                    className={`compact-service-card
                                        min-w-0 h-full
                                        ${
                                            index === 12
                                                ? "xl:col-start-2"
                                                : ""
                                        }`}
                                >

                                    <Link
                                        to={`/services/${service.slug}`}
                                        className="group relative isolate
                                            flex h-full min-w-0
                                            min-h-[84px]
                                            sm:min-h-[94px]
                                            lg:min-h-[100px]
                                            items-center
                                            gap-2.5 sm:gap-3
                                            overflow-hidden
                                            rounded-xl
                                            border border-slate-200
                                            bg-white
                                            px-3 py-3
                                            sm:px-4 sm:py-4
                                            shadow-[0_3px_15px_rgba(18,52,83,0.06)]
                                            hover:border-blue-500
                                            hover:shadow-[0_10px_25px_rgba(18,52,83,0.18)]
                                            motion-safe:hover:-translate-y-1
                                            transition-all duration-400
                                            ease-out
                                            focus-visible:outline-2
                                            focus-visible:outline-offset-2
                                            focus-visible:outline-blue-600
                                            motion-reduce:transition-none"
                                    >

                                        {/* Animated Background */}

                                        <span
                                            aria-hidden="true"
                                            className="absolute inset-0
                                                -z-10
                                                bg-linear-to-br
                                                from-[#071c30]
                                                via-[#123453]
                                                to-blue-800
                                                translate-y-full
                                                group-hover:translate-y-0
                                                group-focus-visible:translate-y-0
                                                transition-transform
                                                duration-500 ease-out
                                                motion-reduce:transition-none"
                                        />

                                        {/* Decorative Circle */}

                                        <span
                                            aria-hidden="true"
                                            className="absolute
                                                -top-14 -right-14
                                                -z-10 h-32 w-32
                                                rounded-full
                                                border border-blue-100/60
                                                group-hover:border-white/15
                                                motion-safe:group-hover:scale-125
                                                transition-all duration-500
                                                motion-reduce:transition-none"
                                        />

                                        {/* Service Icon */}

                                        <span
                                            className="flex
                                                h-10 w-10
                                                sm:h-11 sm:w-11
                                                lg:h-12 lg:w-12
                                                shrink-0 items-center
                                                justify-center
                                                rounded-lg
                                                border border-blue-100
                                                bg-blue-50
                                                text-blue-700
                                                group-hover:bg-white/10
                                                group-hover:border-white/20
                                                group-hover:text-cyan-300
                                                group-focus-visible:bg-white/10
                                                group-focus-visible:text-cyan-300
                                                motion-safe:group-hover:scale-110
                                                motion-safe:group-hover:rotate-6
                                                transition-all duration-400
                                                motion-reduce:transition-none"
                                        >

                                            <Icon
                                                aria-hidden="true"
                                                strokeWidth={1.8}
                                                className="h-5 w-5
                                                    sm:h-6 sm:w-6
                                                    lg:h-7 lg:w-7"
                                            />

                                        </span>

                                        {/* Service Name */}

                                        <span
                                            className="min-w-0 flex-1
                                                wrap-break-word
                                                text-xs sm:text-sm
                                                lg:text-[14px]
                                                font-semibold
                                                leading-snug
                                                text-[#123453]
                                                group-hover:text-white
                                                group-focus-visible:text-white
                                                transition-colors duration-300"
                                        >
                                            {service.title}
                                        </span>

                                        {/* Navigation Arrow */}

                                        <ArrowUpRight
                                            size={17}
                                            aria-hidden="true"
                                            className="hidden sm:block
                                                shrink-0 text-slate-400
                                                group-hover:text-cyan-300
                                                group-focus-visible:text-cyan-300
                                                motion-safe:group-hover:translate-x-0.5
                                                motion-safe:group-hover:-translate-y-0.5
                                                transition-all duration-300
                                                motion-reduce:transition-none"
                                        />

                                        {/* Animated Bottom Border */}

                                        <span
                                            aria-hidden="true"
                                            className="absolute
                                                bottom-0 left-0
                                                h-[3px] w-full
                                                origin-left scale-x-0
                                                bg-linear-to-r
                                                from-blue-500
                                                to-cyan-300
                                                group-hover:scale-x-100
                                                group-focus-visible:scale-x-100
                                                transition-transform duration-500
                                                motion-reduce:transition-none"
                                        />

                                    </Link>

                                </li>
                            );
                        })}

                    </ul>

                </nav>

            </div>

        </section>
    );
};

export default ServicesOverview;