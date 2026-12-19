import React, { useRef } from "react";
import {
    ArrowUp,
    CheckCircle2,
    Layers,
} from "lucide-react";

import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { servicesData } from "../../Data/ServicesData.js";
import { serviceDetails } from "../../Data/ServicesDetails.js";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const ServicesContent = () => {
    const containerRef = useRef(null);

    // ==========================================
    // GSAP SCROLL ANIMATIONS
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
                    gsap.utils.selector(containerRef);

                select(".service-detail").forEach(
                    (section, index) => {

                        const image = section.querySelector(
                            ".service-detail-image"
                        );

                        const items = section.querySelectorAll(
                            ".service-content-item"
                        );

                        const tl = gsap.timeline({
                            scrollTrigger: {
                                trigger: section,
                                start: "top 90%",
                                once: true,
                            },
                            defaults: {
                                ease: "power3.out",
                            },
                        });

                        tl.from(image, {
                            x: desktop
                                ? index % 2 === 0
                                    ? -35
                                    : 35
                                : 0,
                            y: desktop ? 0 : 25,
                            duration: 0.85,
                            clearProps: "transform",
                        });

                        tl.from(
                            items,
                            {
                                y: 20,
                                duration: 0.65,
                                stagger: 0.07,
                                clearProps: "transform",
                            },
                            "-=0.55"
                        );
                    }
                );
            }
        );

        return () => mm.revert();

    }, { scope: containerRef });

    // ==========================================
    // BACK TO SERVICES OVERVIEW
    // ==========================================

    const scrollToOverview = () => {
        const overview = document.getElementById(
            "services-overview"
        );

        const reducedMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches;

        overview?.scrollIntoView({
            behavior: reducedMotion ? "instant" : "smooth",
            block: "start",
        });

        overview?.focus({ preventScroll: true });
    };

    return (
        <div
            ref={containerRef}
            className="bg-white"
        >

            {/* ======================================
                SECTION INTRODUCTION
            ====================================== */}

            <section
                aria-labelledby="service-details-heading"
                className="border-y border-slate-100
                    bg-slate-50 px-4 sm:px-8
                    py-10 sm:py-12 lg:py-14"
            >

                <div className="mx-auto max-w-4xl text-center">

                    <span
                        className="inline-flex items-center
                            gap-2 rounded-full border
                            border-blue-100 bg-blue-50
                            px-4 py-1.5 text-xs
                            font-semibold uppercase
                            tracking-wider text-blue-700"
                    >
                        <Layers
                            size={16}
                            aria-hidden="true"
                        />

                        Integrated Consultancy
                    </span>

                    <h2
                        id="service-details-heading"
                        className="mt-3 text-2xl
                            sm:text-3xl lg:text-4xl
                            font-bold tracking-tight
                            text-[#123453]"
                    >
                        Our Services in{" "}
                        <span className="text-blue-600">
                            Detail
                        </span>
                    </h2>

                    <div
                        aria-hidden="true"
                        className="mx-auto mt-4
                            h-[3px] w-16 rounded-full
                            bg-linear-to-r from-[#123453]
                            via-blue-600 to-cyan-400"
                    />

                    <p
                        className="mx-auto mt-4 max-w-2xl
                            text-sm sm:text-base
                            leading-relaxed text-slate-600"
                    >
                        Engineering expertise and integrated
                        consultancy solutions across every
                        stage of infrastructure development.
                    </p>

                </div>

            </section>

            {/* ======================================
                INDIVIDUAL SERVICE SECTIONS
            ====================================== */}

            {servicesData.map((service, index) => {
                const details = serviceDetails[service.slug];
                const Icon = service.icon;
                const isReversed = index % 2 !== 0;

                return (
                    <section
                        key={service.slug}
                        id={service.slug}
                        tabIndex={-1}
                        aria-labelledby={`${service.slug}-title`}
                        className={`service-detail
                            relative isolate overflow-hidden
                            scroll-mt-[100px]
                            lg:scroll-mt-[130px]
                            px-4 sm:px-8 lg:px-12 xl:px-16
                            py-10 sm:py-14 lg:py-20
                            border-b border-slate-100
                            focus:outline-none
                            ${
                                isReversed
                                    ? "bg-slate-50"
                                    : "bg-white"
                            }`}
                    >

                        {/* Decorative Background */}

                        <div
                            aria-hidden="true"
                            className={`absolute -z-10
                                hidden lg:block
                                h-96 w-96 rounded-full
                                bg-blue-100/40 blur-[100px]
                                pointer-events-none
                                ${
                                    isReversed
                                        ? "-left-48 -top-40"
                                        : "-right-48 -bottom-40"
                                }`}
                        />

                        <div
                            className="mx-auto max-w-[1440px]
                                grid grid-cols-1
                                lg:grid-cols-2
                                items-center
                                gap-7 sm:gap-10
                                lg:gap-14 xl:gap-20"
                        >

                            {/* ==================================
                                SERVICE IMAGE
                            ================================== */}

                            <div
                                className={`service-detail-image
                                    relative min-w-0
                                    ${
                                        isReversed
                                            ? "lg:order-2"
                                            : "lg:order-1"
                                    }`}
                            >

                                {/* Decorative Frame */}

                                <div
                                    aria-hidden="true"
                                    className="absolute hidden
                                        sm:block -bottom-3
                                        -right-3 h-[85%]
                                        w-[85%] rounded-2xl
                                        border-2 border-blue-200"
                                />

                                <div
                                    className="group relative
                                        isolate overflow-hidden
                                        aspect-4/3
                                        rounded-2xl
                                        bg-[#123453]
                                        shadow-[0_12px_35px_rgba(18,52,83,0.15)]"
                                >

                                    {details?.image ? (

                                        <img
                                            src={details.image}
                                            alt={details.alt}
                                            loading="lazy"
                                            decoding="async"
                                            width={1200}
                                            height={900}
                                            className="absolute inset-0
                                                h-full w-full
                                                object-cover
                                                motion-safe:group-hover:scale-105
                                                transition-transform
                                                duration-700 ease-out
                                                motion-reduce:transition-none"
                                        />

                                    ) : (

                                        // Fallback for missing images

                                        <div
                                            aria-hidden="true"
                                            className="absolute inset-0
                                                flex items-center
                                                justify-center
                                                bg-linear-to-br
                                                from-[#071c30]
                                                via-[#123453]
                                                to-blue-700"
                                        >

                                            <Icon
                                                strokeWidth={0.8}
                                                className="h-24 w-24
                                                    sm:h-32 sm:w-32
                                                    text-white/30"
                                            />

                                        </div>

                                    )}

                                    {/* Image Overlay */}

                                    <div
                                        aria-hidden="true"
                                        className="absolute inset-0
                                            bg-linear-to-t
                                            from-[#071c30]/50
                                            via-transparent
                                            to-transparent
                                            pointer-events-none"
                                    />

                                    {/* Floating Service Icon */}

                                    <div
                                        aria-hidden="true"
                                        className="absolute
                                            bottom-4 left-4
                                            sm:bottom-5 sm:left-5
                                            flex h-12 w-12
                                            sm:h-14 sm:w-14
                                            items-center
                                            justify-center
                                            rounded-xl
                                            border border-white/30
                                            bg-white/15
                                            backdrop-blur-md
                                            text-white
                                            motion-safe:group-hover:-translate-y-1
                                            transition-transform
                                            duration-300
                                            motion-reduce:transition-none"
                                    >

                                        <Icon
                                            className="h-6 w-6
                                                sm:h-7 sm:w-7"
                                            strokeWidth={1.7}
                                        />

                                    </div>

                                </div>

                            </div>

                            {/* ==================================
                                SERVICE CONTENT
                            ================================== */}

                            <div
                                className={`min-w-0
                                    ${
                                        isReversed
                                            ? "lg:order-1"
                                            : "lg:order-2"
                                    }`}
                            >

                                {/* Category Label */}

                                <div
                                    className="service-content-item
                                        flex items-center gap-2
                                        text-xs sm:text-sm
                                        font-semibold uppercase
                                        tracking-wider
                                        text-blue-600"
                                >

                                    <span
                                        aria-hidden="true"
                                        className="h-[2px]
                                            w-8 rounded-full
                                            bg-blue-600"
                                    />

                                    Our Expertise

                                </div>

                                {/* Service Heading */}

                                <h2
                                    id={`${service.slug}-title`}
                                    className="service-content-item
                                        mt-3 text-2xl
                                        sm:text-3xl
                                        lg:text-[32px]
                                        xl:text-[38px]
                                        font-bold leading-tight
                                        tracking-tight
                                        text-[#123453]"
                                >
                                    {service.title}
                                </h2>

                                {/* Description */}

                                <p
                                    className="service-content-item
                                        mt-4 text-sm sm:text-base
                                        lg:text-[16px]
                                        leading-relaxed
                                        text-slate-600"
                                >
                                    {details?.description ||
                                        service.description}
                                </p>

                                {/* Key Capabilities */}

                                <h3
                                    className="service-content-item
                                        mt-6 text-base
                                        sm:text-lg font-bold
                                        text-[#123453]"
                                >
                                    Key Capabilities
                                </h3>

                                <ul
                                    className="mt-3 grid
                                        grid-cols-1
                                        sm:grid-cols-2
                                        lg:grid-cols-1
                                        xl:grid-cols-2
                                        gap-2.5"
                                >

                                    {details?.capabilities.map(
                                        (capability) => (

                                            <li
                                                key={capability}
                                                className="service-content-item
                                                    group flex
                                                    min-w-0
                                                    items-start
                                                    gap-2.5
                                                    rounded-lg
                                                    border
                                                    border-blue-100/70
                                                    bg-blue-50/50
                                                    px-3 py-2.5
                                                    hover:border-blue-200
                                                    hover:bg-blue-100/60
                                                    transition-colors
                                                    duration-300"
                                            >

                                                <CheckCircle2
                                                    size={18}
                                                    aria-hidden="true"
                                                    className="mt-0.5
                                                        shrink-0
                                                        text-blue-600
                                                        motion-safe:group-hover:scale-110
                                                        transition-transform
                                                        duration-300
                                                        motion-reduce:transition-none"
                                                />

                                                <span
                                                    className="text-xs
                                                        sm:text-sm
                                                        font-medium
                                                        leading-relaxed
                                                        text-slate-700"
                                                >
                                                    {capability}
                                                </span>

                                            </li>

                                        )
                                    )}

                                </ul>

                                {/* Back to Services */}

                                <button
                                    type="button"
                                    onClick={scrollToOverview}
                                    className="service-content-item
                                        group mt-6 inline-flex
                                        items-center gap-2
                                        rounded-lg
                                        border border-blue-200
                                        bg-white px-4 py-2.5
                                        text-sm font-semibold
                                        text-blue-700
                                        cursor-pointer
                                        hover:bg-[#123453]
                                        hover:border-[#123453]
                                        hover:text-white
                                        transition-colors
                                        duration-300
                                        focus-visible:outline-2
                                        focus-visible:outline-offset-4
                                        focus-visible:outline-blue-600"
                                >

                                    <ArrowUp
                                        size={16}
                                        aria-hidden="true"
                                        className="motion-safe:group-hover:-translate-y-1
                                            transition-transform
                                            duration-300
                                            motion-reduce:transition-none"
                                    />

                                    Back to Services

                                </button>

                            </div>

                        </div>

                    </section>
                );
            })}

        </div>
    );
};

export default ServicesContent;