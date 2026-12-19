import React, { useRef } from "react";

import {
    Eye,
    Target,
    Lightbulb,
    Handshake,
    ShieldCheck,
    Users,
    CheckCircle2,
    ArrowUpRight,
} from "lucide-react";

import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import PrimaryButton from "../../UI/PrimaryButton";

import visionImage from "../../../assets/About/VisionMission/vision.jpg";
import missionImage from "../../../assets/About/VisionMission/mission.jpg";

gsap.registerPlugin(useGSAP, ScrollTrigger);

// ==========================================
// COMMITMENTS DATA
// ==========================================

const commitments = [
    {
        icon: Lightbulb,
        title: "Innovation & Client Value",
        description:
            "Delivering practical and innovative engineering solutions that create meaningful value for our clients.",
    },
    {
        icon: Handshake,
        title: "Trust & Partnerships",
        description:
            "Building lasting professional relationships through integrity, reliability and consistent performance.",
    },
    {
        icon: ShieldCheck,
        title: "Technical Excellence",
        description:
            "Striving for high engineering standards while delivering efficient and economically viable solutions.",
    },
    {
        icon: Users,
        title: "Customer Satisfaction",
        description:
            "Understanding client requirements and providing responsive, dependable and professional consultancy services.",
    },
];

const visionPoints = [
    "Become a leading infrastructure engineering consultancy.",
    "Deliver meaningful value through engineering excellence.",
    "Earn the trust of clients and industry stakeholders.",
    "Create a positive and rewarding professional workplace.",
];

const missionPoints = [
    "Deliver innovative and cost-effective engineering solutions.",
    "Develop long-term relationships with our clients.",
    "Maintain high standards of technical and professional excellence.",
    "Achieve customer satisfaction through reliable consultancy services.",
];

// ==========================================
// MAIN COMPONENT
// ==========================================

const VisionMissionContent = () => {
    const containerRef = useRef(null);

    // ======================================
    // GSAP ANIMATIONS
    // ======================================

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

                const select = gsap.utils.selector(
                    containerRef
                );

                // Introductory heading animation

                gsap.from(select(".vm-intro-item"), {
                    y: 35,
                    opacity: 0,
                    duration: 0.85,
                    stagger: 0.15,
                    ease: "power3.out",

                    scrollTrigger: {
                        trigger: select(".vm-intro")[0],
                        start: "top 88%",
                        once: true,
                    },
                });

                // Vision and Mission section animations

                select(".vm-story").forEach((section) => {
                    const image =
                        section.querySelector(".vm-image");

                    const imageInner =
                        section.querySelector(".vm-image-inner");

                    const content =
                        section.querySelectorAll(".vm-reveal");

                    const isReverse =
                        section.dataset.reverse === "true";

                    const tl = gsap.timeline({
                        scrollTrigger: {
                            trigger: section,
                            start: "top 85%",
                            once: true,
                        },
                    });

                    // Cinematic image reveal

                    tl.fromTo(
                        image,
                        {
                            clipPath: desktop
                                ? isReverse
                                    ? "inset(0 0 0 100%)"
                                    : "inset(0 100% 0 0)"
                                : "inset(100% 0 0 0)",
                        },
                        {
                            clipPath: "inset(0 0 0 0)",
                            duration: 1.2,
                            ease: "power4.inOut",
                            clearProps: "clipPath",
                        }
                    )

                        // Image zoom-out

                        .from(
                            imageInner,
                            {
                                scale: 1.15,
                                duration: 1.5,
                                ease: "power3.out",
                                clearProps: "transform",
                            },
                            "<"
                        )

                        // Staggered text reveal

                        .from(
                            content,
                            {
                                x: desktop
                                    ? isReverse
                                        ? -35
                                        : 35
                                    : 0,

                                y: desktop ? 0 : 25,
                                opacity: 0,
                                duration: 0.8,
                                stagger: 0.12,
                                ease: "power3.out",
                                clearProps: "transform,opacity",
                            },
                            "-=1"
                        );

                    // Desktop-only image parallax

                    if (desktop) {
                        gsap.fromTo(
                            imageInner,
                            {
                                yPercent: -4,
                            },
                            {
                                yPercent: 4,
                                ease: "none",

                                scrollTrigger: {
                                    trigger: section,
                                    start: "top bottom",
                                    end: "bottom top",
                                    scrub: 1.5,
                                },
                            }
                        );
                    }
                });

                // Animated heading underlines

                select(".vm-underline").forEach((line) => {
                    gsap.from(line, {
                        scaleX: 0,
                        transformOrigin: "left",
                        duration: 1,
                        ease: "power3.out",

                        scrollTrigger: {
                            trigger: line,
                            start: "top 90%",
                            once: true,
                        },
                    });
                });

                // Commitment section heading

                gsap.from(select(".vm-commitment-heading"), {
                    y: 35,
                    opacity: 0,
                    duration: 0.9,
                    stagger: 0.15,
                    ease: "power3.out",

                    scrollTrigger: {
                        trigger: select(".vm-commitments")[0],
                        start: "top 85%",
                        once: true,
                    },
                });

                // Commitment cards reveal individually
                // Works on mobile as well as desktop

                select(".vm-card").forEach((card, index) => {
                    gsap.from(card, {
                        y: 45,
                        opacity: 0,
                        scale: 0.97,
                        duration: 0.8,
                        delay: desktop ? index * 0.1 : 0,
                        ease: "power3.out",
                        clearProps: "transform,opacity",

                        scrollTrigger: {
                            trigger: card,
                            start: "top 92%",
                            once: true,
                        },
                    });
                });

                // Contact CTA animation

                gsap.from(select(".vm-cta-item"), {
                    y: 30,
                    opacity: 0,
                    duration: 0.8,
                    stagger: 0.15,
                    ease: "power3.out",

                    scrollTrigger: {
                        trigger: select(".vm-cta")[0],
                        start: "top 85%",
                        once: true,
                    },
                });

                // Desktop decorative glow

                if (desktop) {
                    gsap.to(select(".vm-cta-glow"), {
                        x: 60,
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

    }, { scope: containerRef });

    return (
        <div
            ref={containerRef}
            className="overflow-hidden bg-white"
        >

            {/* ======================================
                INTRODUCTION SECTION
            ====================================== */}

            <section
                aria-labelledby="vm-purpose-title"
                className="vm-intro relative
                    px-5 sm:px-8 lg:px-16
                    pt-12 sm:pt-16 lg:pt-20
                    pb-10 sm:pb-14"
            >
                <div className="mx-auto max-w-4xl text-center">

                    <span
                        className="vm-intro-item inline-flex
                            items-center gap-2
                            rounded-full bg-blue-50
                            px-4 py-2
                            text-xs sm:text-sm
                            font-semibold uppercase
                            tracking-widest text-blue-700"
                    >
                        <span
                            aria-hidden="true"
                            className="h-2 w-2 rounded-full
                                bg-sky-500"
                        />

                        Our Purpose
                    </span>

                    <h2
                        id="vm-purpose-title"
                        className="vm-intro-item
                            mt-5 text-3xl sm:text-4xl
                            lg:text-5xl
                            font-bold tracking-tight
                            leading-tight text-[#123453]"
                    >
                        Engineering a

                        <span className="text-blue-600">
                            {" "}Better Tomorrow
                        </span>
                    </h2>

                    <div
                        aria-hidden="true"
                        className="vm-intro-item
                            mx-auto mt-5 h-1 w-20
                            rounded-full
                            bg-linear-to-r
                            from-[#123453] to-cyan-400"
                    />

                    <p
                        className="vm-intro-item
                            mx-auto mt-6 max-w-3xl
                            text-sm sm:text-base lg:text-lg
                            leading-relaxed text-slate-600"
                    >
                        At OSICS, our vision and mission guide
                        our approach to infrastructure
                        consultancy, inspiring us to deliver
                        engineering excellence, build lasting
                        relationships and create meaningful
                        value for our clients.
                    </p>

                </div>
            </section>

            {/* ======================================
                OUR VISION
            ====================================== */}

            <section
                aria-labelledby="our-vision-title"
                className="px-5 sm:px-8 lg:px-16
                    py-8 sm:py-12 lg:py-16"
            >
                <div
                    data-reverse="false"
                    className="vm-story mx-auto
                        max-w-[1320px]
                        grid grid-cols-1 lg:grid-cols-2
                        items-center
                        gap-8 sm:gap-10 lg:gap-16"
                >

                    {/* Vision Image */}

                    <div className="relative min-w-0">

                        <div
                            aria-hidden="true"
                            className="hidden sm:block
                                absolute -bottom-3 -left-3
                                h-40 w-40
                                rounded-2xl bg-sky-100"
                        />

                        <figure
                            className="vm-image group
                                relative overflow-hidden
                                rounded-2xl
                                aspect-[4/3] sm:aspect-[16/11]
                                bg-slate-100
                                shadow-xl"
                        >

                            <div
                                className="vm-image-inner
                                    absolute -inset-y-[5%]
                                    inset-x-0"
                            >
                                <img
                                    src={visionImage}
                                    alt="Modern civil infrastructure and transportation development"
                                    loading="lazy"
                                    decoding="async"
                                    className="h-full w-full
                                        object-cover
                                        motion-safe:group-hover:scale-105
                                        transition-transform
                                        duration-700
                                        ease-out
                                        motion-reduce:transition-none"
                                />
                            </div>

                            <div
                                aria-hidden="true"
                                className="absolute inset-0
                                    bg-linear-to-t
                                    from-[#071c30]/85
                                    via-transparent
                                    to-transparent"
                            />

                            <figcaption
                                className="absolute bottom-0
                                    left-0 p-5 sm:p-7"
                            >
                                <span
                                    className="text-xs sm:text-sm
                                        uppercase tracking-widest
                                        font-medium text-cyan-300"
                                >
                                    Looking Ahead
                                </span>

                                <p
                                    className="mt-1
                                        text-xl sm:text-2xl
                                        font-bold text-white"
                                >
                                    A Vision for the Future
                                </p>
                            </figcaption>

                        </figure>

                        {/* Floating decorative icon */}

                        <div
                            aria-hidden="true"
                            className="absolute top-4 right-4
                                sm:top-6 sm:right-6
                                flex items-center justify-center
                                h-12 w-12 sm:h-16 sm:w-16
                                rounded-xl
                                bg-white/90 backdrop-blur-md
                                text-[#123453] shadow-lg"
                        >
                            <Eye className="h-6 w-6 sm:h-8 sm:w-8" />
                        </div>

                    </div>

                    {/* Vision Content */}

                    <div className="min-w-0">

                        <div
                            className="vm-reveal group
                                inline-flex items-center gap-3"
                        >
                            <div
                                className="flex items-center
                                    justify-center
                                    h-12 w-12 rounded-xl
                                    bg-blue-50 text-blue-700
                                    group-hover:bg-blue-600
                                    group-hover:text-white
                                    transition-colors duration-300"
                            >
                                <Eye size={25} aria-hidden="true" />
                            </div>

                            <span
                                className="text-xs sm:text-sm
                                    font-semibold uppercase
                                    tracking-widest text-blue-700"
                            >
                                Where We Aspire to Be
                            </span>
                        </div>

                        <h2
                            id="our-vision-title"
                            className="vm-reveal mt-5
                                text-3xl sm:text-4xl lg:text-5xl
                                font-bold tracking-tight
                                text-[#123453]"
                        >
                            Our Vision
                        </h2>

                        <div
                            aria-hidden="true"
                            className="vm-underline mt-4
                                h-1 w-20 rounded-full
                                bg-linear-to-r
                                from-[#123453] to-cyan-400"
                        />

                        <p
                            className="vm-reveal mt-6
                                text-base sm:text-lg
                                leading-relaxed text-slate-600"
                        >
                            To establish OSICS as a premier
                            infrastructure and engineering
                            consultancy, recognised for
                            technical excellence, meaningful
                            client value and the trust of
                            industry stakeholders.
                        </p>

                        <p
                            className="vm-reveal mt-4
                                text-sm sm:text-base
                                leading-relaxed text-slate-600"
                        >
                            We aspire to create an environment
                            where professional expertise,
                            innovation and collaboration
                            contribute to the advancement
                            of infrastructure development.
                        </p>

                        <ul className="mt-6 space-y-3">

                            {visionPoints.map((point) => (
                                <li
                                    key={point}
                                    className="vm-reveal group
                                        flex items-start gap-3
                                        rounded-lg border
                                        border-slate-200
                                        bg-slate-50/70
                                        p-3 sm:p-4
                                        hover:border-blue-200
                                        hover:bg-blue-50
                                        transition-colors duration-300"
                                >

                                    <CheckCircle2
                                        size={20}
                                        aria-hidden="true"
                                        className="mt-0.5 shrink-0
                                            text-blue-600
                                            motion-safe:group-hover:scale-110
                                            transition-transform
                                            duration-300"
                                    />

                                    <span
                                        className="text-sm
                                            sm:text-base
                                            leading-relaxed
                                            font-medium text-slate-700"
                                    >
                                        {point}
                                    </span>

                                </li>
                            ))}

                        </ul>

                    </div>

                </div>
            </section>

            {/* ======================================
                OUR MISSION
            ====================================== */}

            <section
                aria-labelledby="our-mission-title"
                className="relative bg-slate-50
                    border-y border-slate-100
                    mt-8 sm:mt-12
                    px-5 sm:px-8 lg:px-16
                    py-12 sm:py-16 lg:py-20"
            >
                <div
                    data-reverse="true"
                    className="vm-story mx-auto
                        max-w-[1320px]
                        grid grid-cols-1 lg:grid-cols-2
                        items-center
                        gap-8 sm:gap-10 lg:gap-16"
                >

                    {/* Mission Content */}

                    <div
                        className="min-w-0
                            order-2 lg:order-1"
                    >

                        <div
                            className="vm-reveal group
                                inline-flex items-center gap-3"
                        >

                            <div
                                className="flex items-center
                                    justify-center
                                    h-12 w-12 rounded-xl
                                    bg-blue-100 text-blue-700
                                    group-hover:bg-blue-600
                                    group-hover:text-white
                                    transition-colors duration-300"
                            >
                                <Target
                                    size={25}
                                    aria-hidden="true"
                                />
                            </div>

                            <span
                                className="text-xs sm:text-sm
                                    font-semibold uppercase
                                    tracking-widest text-blue-700"
                            >
                                What Drives Us
                            </span>

                        </div>

                        <h2
                            id="our-mission-title"
                            className="vm-reveal mt-5
                                text-3xl sm:text-4xl lg:text-5xl
                                font-bold tracking-tight
                                text-[#123453]"
                        >
                            Our Mission
                        </h2>

                        <div
                            aria-hidden="true"
                            className="vm-underline mt-4
                                h-1 w-20 rounded-full
                                bg-linear-to-r
                                from-[#123453] to-cyan-400"
                        />

                        <p
                            className="vm-reveal mt-6
                                text-base sm:text-lg
                                leading-relaxed text-slate-600"
                        >
                            To deliver high-quality infrastructure
                            consultancy through innovative
                            engineering, professional expertise
                            and economically efficient solutions
                            that respond to the evolving needs
                            of our clients.
                        </p>

                        <p
                            className="vm-reveal mt-4
                                text-sm sm:text-base
                                leading-relaxed text-slate-600"
                        >
                            Our mission is guided by a commitment
                            to technical excellence, customer
                            satisfaction and long-term professional
                            partnerships throughout the
                            infrastructure project lifecycle.
                        </p>

                        <ul className="mt-6 space-y-3">

                            {missionPoints.map((point) => (
                                <li
                                    key={point}
                                    className="vm-reveal group
                                        flex items-start gap-3
                                        rounded-lg
                                        border border-slate-200
                                        bg-white p-3 sm:p-4
                                        hover:border-blue-200
                                        hover:bg-blue-50
                                        transition-colors duration-300"
                                >

                                    <CheckCircle2
                                        size={20}
                                        aria-hidden="true"
                                        className="mt-0.5 shrink-0
                                            text-blue-600
                                            motion-safe:group-hover:scale-110
                                            transition-transform
                                            duration-300"
                                    />

                                    <span
                                        className="text-sm
                                            sm:text-base
                                            leading-relaxed
                                            font-medium text-slate-700"
                                    >
                                        {point}
                                    </span>

                                </li>
                            ))}

                        </ul>

                    </div>

                    {/* Mission Image */}

                    <div
                        className="relative min-w-0
                            order-1 lg:order-2"
                    >

                        <div
                            aria-hidden="true"
                            className="hidden sm:block
                                absolute -bottom-3 -right-3
                                h-40 w-40
                                rounded-2xl bg-blue-200/60"
                        />

                        <figure
                            className="vm-image group
                                relative overflow-hidden
                                rounded-2xl
                                aspect-[4/3] sm:aspect-[16/11]
                                bg-slate-200 shadow-xl"
                        >

                            <div
                                className="vm-image-inner
                                    absolute -inset-y-[5%]
                                    inset-x-0"
                            >
                                <img
                                    src={missionImage}
                                    alt="Civil engineering professionals collaborating at an infrastructure project site"
                                    loading="lazy"
                                    decoding="async"
                                    className="h-full w-full
                                        object-cover
                                        motion-safe:group-hover:scale-105
                                        transition-transform
                                        duration-700 ease-out
                                        motion-reduce:transition-none"
                                />
                            </div>

                            <div
                                aria-hidden="true"
                                className="absolute inset-0
                                    bg-linear-to-t
                                    from-[#071c30]/85
                                    via-transparent
                                    to-transparent"
                            />

                            <figcaption
                                className="absolute bottom-0
                                    left-0 p-5 sm:p-7"
                            >
                                <span
                                    className="text-xs sm:text-sm
                                        uppercase tracking-widest
                                        font-medium text-cyan-300"
                                >
                                    Engineering with Purpose
                                </span>

                                <p
                                    className="mt-1
                                        text-xl sm:text-2xl
                                        font-bold text-white"
                                >
                                    Turning Purpose into Progress
                                </p>
                            </figcaption>

                        </figure>

                        <div
                            aria-hidden="true"
                            className="absolute top-4 right-4
                                sm:top-6 sm:right-6
                                flex items-center justify-center
                                h-12 w-12 sm:h-16 sm:w-16
                                rounded-xl
                                bg-white/90 backdrop-blur-md
                                text-[#123453] shadow-lg"
                        >
                            <Target className="h-6 w-6 sm:h-8 sm:w-8" />
                        </div>

                    </div>

                </div>
            </section>

            {/* ======================================
                OUR COMMITMENTS
            ====================================== */}

            <section
                aria-labelledby="our-commitments-title"
                className="vm-commitments
                    px-5 sm:px-8 lg:px-16
                    py-14 sm:py-20 lg:py-24"
            >

                <div className="mx-auto max-w-[1320px]">

                    {/* Section Heading */}

                    <div className="mx-auto max-w-3xl text-center">

                        <span
                            className="vm-commitment-heading
                                text-xs sm:text-sm
                                uppercase tracking-widest
                                font-semibold text-blue-700"
                        >
                            Principles That Guide Us
                        </span>

                        <h2
                            id="our-commitments-title"
                            className="vm-commitment-heading
                                mt-4 text-3xl sm:text-4xl
                                lg:text-5xl
                                font-bold tracking-tight
                                text-[#123453]"
                        >
                            Our Commitments
                        </h2>

                        <div
                            aria-hidden="true"
                            className="vm-commitment-heading
                                mx-auto mt-5 h-1 w-20
                                rounded-full
                                bg-linear-to-r
                                from-[#123453] to-cyan-400"
                        />

                        <p
                            className="vm-commitment-heading
                                mt-5 text-sm sm:text-base
                                leading-relaxed text-slate-600"
                        >
                            The principles that shape our
                            professional approach and guide
                            our commitment to infrastructure
                            consultancy.
                        </p>

                    </div>

                    {/* Responsive Commitment Cards */}

                    <div
                        className="mt-10 sm:mt-14
                            grid grid-cols-1
                            sm:grid-cols-2
                            xl:grid-cols-4
                            gap-5 sm:gap-6"
                    >

                        {commitments.map((item, index) => {
                            const Icon = item.icon;

                            return (
                                <article
                                    key={item.title}
                                    className="vm-card group
                                        relative isolate
                                        overflow-hidden
                                        rounded-2xl
                                        border border-slate-200
                                        bg-white
                                        p-6 sm:p-7
                                        shadow-sm
                                        hover:border-[#123453]
                                        hover:shadow-xl
                                        motion-safe:hover:-translate-y-2
                                        transition-all duration-500
                                        motion-reduce:transition-none"
                                >

                                    {/* Animated Background */}

                                    <div
                                        aria-hidden="true"
                                        className="absolute inset-0
                                            -z-10
                                            bg-linear-to-br
                                            from-[#123453]
                                            via-[#123453]
                                            to-blue-800
                                            translate-y-full
                                            group-hover:translate-y-0
                                            transition-transform
                                            duration-500 ease-out
                                            motion-reduce:transition-none"
                                    />

                                    {/* Decorative Number */}

                                    <span
                                        aria-hidden="true"
                                        className="absolute top-4
                                            right-5 text-5xl
                                            font-black
                                            text-slate-100
                                            group-hover:text-white/10
                                            transition-colors
                                            duration-300"
                                    >
                                        {String(index + 1).padStart(2, "0")}
                                    </span>

                                    {/* Icon */}

                                    <div
                                        className="relative
                                            flex items-center
                                            justify-center
                                            h-14 w-14
                                            rounded-xl
                                            bg-blue-50 text-blue-700
                                            group-hover:bg-white/15
                                            group-hover:text-cyan-300
                                            motion-safe:group-hover:scale-110
                                            transition-all duration-500
                                            motion-reduce:transition-none"
                                    >
                                        <Icon
                                            size={28}
                                            aria-hidden="true"
                                        />
                                    </div>

                                    <h3
                                        className="relative mt-6
                                            text-lg sm:text-xl
                                            font-bold
                                            text-[#123453]
                                            group-hover:text-white
                                            transition-colors
                                            duration-300"
                                    >
                                        {item.title}
                                    </h3>

                                    <p
                                        className="relative mt-3
                                            text-sm sm:text-base
                                            leading-relaxed
                                            text-slate-600
                                            group-hover:text-slate-100
                                            transition-colors
                                            duration-300"
                                    >
                                        {item.description}
                                    </p>

                                    <div
                                        aria-hidden="true"
                                        className="mt-6
                                            flex items-center
                                            justify-between"
                                    >

                                        <span
                                            className="h-[3px] w-10
                                                rounded-full
                                                bg-blue-500
                                                group-hover:w-20
                                                group-hover:bg-cyan-300
                                                transition-all
                                                duration-500"
                                        />

                                        <ArrowUpRight
                                            size={20}
                                            className="text-blue-600
                                                group-hover:text-cyan-300
                                                motion-safe:group-hover:-translate-y-1
                                                motion-safe:group-hover:translate-x-1
                                                transition-all duration-300"
                                        />

                                    </div>

                                </article>
                            );
                        })}

                    </div>

                </div>
            </section>

            
        </div>
    );
};

export default VisionMissionContent;