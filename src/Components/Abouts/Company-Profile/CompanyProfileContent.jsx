import React, { useRef } from "react";
import { Link } from "react-router-dom";
import {
    ArrowUpRight,
    ArrowRight,
    Building2,
    MapPin,
    CalendarDays,
} from "lucide-react";

import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import companyImage from "../../../assets/About/CompanyProfile/CompanyImage.png";
import teamImage from "../../../assets/About/CompanyProfile/CompanyImage.png";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const companyDetails = [
    {
        icon: CalendarDays,
        label: "Incorporated",
        value: "2022",
    },
    {
        icon: MapPin,
        label: "Headquarters",
        value: "Gurugram, India",
    },
    {
        icon: Building2,
        label: "Industry",
        value: "Infrastructure Consultancy",
    },
];

const CompanyProfileContent = () => {
    const containerRef = useRef(null);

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

                // Section-wise staggered reveal

                gsap.utils.toArray(".profile-block").forEach((section) => {
                    const elements =
                        section.querySelectorAll(".profile-reveal");

                    gsap.from(elements, {
                        y: desktop ? 45 : 25,
                        opacity: 0,
                        duration: 0.9,
                        stagger: 0.13,
                        ease: "power3.out",
                        clearProps: "transform,opacity",

                        scrollTrigger: {
                            trigger: section,
                            start: "top 85%",
                            once: true,
                        },
                    });
                });

                // Animated heading underlines

                gsap.utils.toArray(".profile-underline").forEach((line) => {
                    gsap.from(line, {
                        scaleX: 0,
                        transformOrigin: "left center",
                        duration: 1.2,
                        ease: "power3.inOut",

                        scrollTrigger: {
                            trigger: line,
                            start: "top 90%",
                            once: true,
                        },
                    });
                });

                // Cinematic image masking animation

                gsap.utils.toArray(".profile-image-frame").forEach((frame) => {
                    gsap.fromTo(
                        frame,
                        {
                            clipPath: "inset(0 100% 0 0)",
                        },
                        {
                            clipPath: "inset(0 0% 0 0)",
                            duration: 1.4,
                            ease: "power4.inOut",
                            clearProps: "clipPath",

                            scrollTrigger: {
                                trigger: frame,
                                start: "top 85%",
                                once: true,
                            },
                        }
                    );
                });

                // Desktop image parallax

                if (desktop) {
                    gsap.utils.toArray(".profile-parallax").forEach((image) => {
                        gsap.fromTo(
                            image,
                            {
                                yPercent: -5,
                            },
                            {
                                yPercent: 5,
                                ease: "none",

                                scrollTrigger: {
                                    trigger: image.parentElement,
                                    start: "top bottom",
                                    end: "bottom top",
                                    scrub: 1.5,
                                },
                            }
                        );
                    });
                }
            }
        );

        return () => mm.revert();

    }, { scope: containerRef });

    return (
        <div
            ref={containerRef}
            className="overflow-hidden bg-white text-slate-700"
        >

            {/* =========================================
                CORPORATE INTRODUCTION
            ========================================= */}

            <section
                aria-labelledby="corporate-overview"
                className="profile-block relative
                    py-14 sm:py-20 lg:py-24"
            >

                <div
                    className="max-w-[1440px] mx-auto
                        px-5 sm:px-8 lg:px-16"
                >

                    <div
                        className="grid grid-cols-1
                            lg:grid-cols-[1.15fr_1fr]
                            gap-10 lg:gap-16 items-center"
                    >

                        {/* LEFT CONTENT */}

                        <div className="min-w-0">

                            <div
                                className="profile-reveal
                                    flex items-center gap-3 mb-5"
                            >
                                <span
                                    aria-hidden="true"
                                    className="w-9 h-[2px] bg-blue-600"
                                />

                                <span
                                    className="text-xs sm:text-sm
                                        uppercase tracking-[0.2em]
                                        font-bold text-blue-700"
                                >
                                    Corporate Overview
                                </span>
                            </div>

                            <h2
                                id="corporate-overview"
                                className="profile-reveal
                                    text-3xl sm:text-4xl lg:text-5xl
                                    font-bold tracking-tight
                                    leading-[1.2] text-[#123453]"
                            >
                                Engineering Progress.
                                <span className="block text-blue-600">
                                    Shaping the Future.
                                </span>
                            </h2>

                            <div
                                aria-hidden="true"
                                className="profile-underline
                                    w-20 h-1 rounded-full
                                    bg-linear-to-r
                                    from-blue-700 to-cyan-400
                                    mt-5 mb-7"
                            />

                            <p
                                className="profile-reveal
                                    text-base sm:text-lg
                                    leading-[1.9] text-slate-600"
                            >
                                Open Solutions Infrastructure Consultancy
                                Services Private Limited (OSICS) is a
                                multidisciplinary engineering and
                                infrastructure consultancy firm
                                headquartered in Gurugram, Haryana, India.
                            </p>

                            <p
                                className="profile-reveal
                                    mt-5 text-base sm:text-lg
                                    leading-[1.9] text-slate-600"
                            >
                                Incorporated in 2022, the company focuses
                                on delivering integrated engineering and
                                project management solutions that address
                                the evolving requirements of modern
                                infrastructure development.
                            </p>

                            <p
                                className="profile-reveal
                                    mt-5 text-base sm:text-lg
                                    leading-[1.9] text-slate-600"
                            >
                                OSICS combines technical knowledge,
                                professional expertise and coordinated
                                project planning to support infrastructure
                                initiatives across diverse sectors,
                                contributing to improved connectivity
                                and sustainable development.
                            </p>

                        </div>

                        {/* RIGHT IMAGE */}

                        <div className="relative min-w-0">

                            <div
                                aria-hidden="true"
                                className="hidden sm:block absolute
                                    -top-4 -right-4 w-28 h-28
                                    border-t-2 border-r-2
                                    border-blue-500"
                            />

                            <div
                                className="profile-image-frame group
                                    relative overflow-hidden
                                    rounded-sm shadow-xl
                                    aspect-[4/3] sm:aspect-[5/4]"
                            >

                                <img
                                    src={companyImage}
                                    alt="Infrastructure engineering and consultancy at OSICS"
                                    loading="lazy"
                                    decoding="async"
                                    className="profile-parallax
                                        absolute -top-[10%] left-0
                                        w-full h-[120%] object-cover"
                                />

                                <div
                                    aria-hidden="true"
                                    className="absolute inset-0
                                        bg-linear-to-t
                                        from-[#071c30]/85
                                        via-transparent to-transparent
                                        transition-opacity duration-500
                                        group-hover:opacity-80"
                                />

                                <div
                                    className="absolute bottom-0 left-0
                                        p-5 sm:p-8"
                                >

                                    <div
                                        className="w-10 h-[2px]
                                            bg-cyan-400 mb-3
                                            motion-safe:group-hover:w-20
                                            transition-all duration-500"
                                    />

                                    <p
                                        className="text-white
                                            text-xl sm:text-2xl
                                            font-semibold"
                                    >
                                        Engineering a Better Tomorrow
                                    </p>

                                </div>

                            </div>

                        </div>

                    </div>

                    {/* COMPANY INFORMATION STRIP */}

                    <dl
                        className="mt-12 lg:mt-16
                            grid grid-cols-1 sm:grid-cols-3
                            border border-slate-200
                            divide-y sm:divide-y-0
                            sm:divide-x divide-slate-200"
                    >

                        {companyDetails.map(
                            ({ icon: Icon, label, value }) => (

                                <div
                                    key={label}
                                    className="profile-reveal group
                                        relative overflow-hidden
                                        flex items-center gap-4
                                        p-5 sm:p-6 lg:p-8
                                        hover:bg-blue-50
                                        transition-colors duration-500"
                                >

                                    <div
                                        aria-hidden="true"
                                        className="absolute bottom-0 left-0
                                            h-[3px] w-full
                                            bg-linear-to-r
                                            from-blue-600 to-cyan-400
                                            scale-x-0 origin-left
                                            group-hover:scale-x-100
                                            transition-transform duration-500"
                                    />

                                    <div
                                        className="shrink-0 w-12 h-12
                                            rounded-lg
                                            flex items-center justify-center
                                            bg-blue-50 text-blue-700
                                            group-hover:bg-blue-700
                                            group-hover:text-white
                                            transition-colors duration-300"
                                    >

                                        <Icon
                                            size={23}
                                            aria-hidden="true"
                                        />

                                    </div>

                                    <div className="min-w-0">

                                        <dt
                                            className="text-xs sm:text-sm
                                                text-slate-500 mb-1"
                                        >
                                            {label}
                                        </dt>

                                        <dd
                                            className="text-sm sm:text-base
                                                lg:text-lg font-bold
                                                text-[#123453]"
                                        >
                                            {value}
                                        </dd>

                                    </div>

                                </div>
                            )
                        )}

                    </dl>

                </div>

            </section>

            {/* =========================================
                OUR CORPORATE JOURNEY
            ========================================= */}

            <section
                aria-labelledby="corporate-journey"
                className="profile-block relative
                    bg-slate-50 border-y border-slate-200
                    py-14 sm:py-20 lg:py-24"
            >

                <div
                    className="max-w-[1440px] mx-auto
                        px-5 sm:px-8 lg:px-16"
                >

                    <div
                        className="grid grid-cols-1
                            lg:grid-cols-[0.65fr_1.35fr]
                            gap-8 lg:gap-16"
                    >

                        <div>

                            <span
                                className="profile-reveal
                                    text-xs sm:text-sm uppercase
                                    tracking-[0.2em]
                                    font-bold text-blue-700"
                            >
                                Our Evolution
                            </span>

                            <h2
                                id="corporate-journey"
                                className="profile-reveal mt-4
                                    text-3xl sm:text-4xl lg:text-5xl
                                    font-bold text-[#123453]
                                    tracking-tight"
                            >
                                Our Journey
                            </h2>

                            <div
                                aria-hidden="true"
                                className="profile-underline
                                    w-16 h-1 rounded-full mt-5
                                    bg-linear-to-r
                                    from-blue-700 to-cyan-400"
                            />

                        </div>

                        <div
                            className="space-y-5 text-base
                                sm:text-lg leading-[1.9]
                                text-slate-600"
                        >

                            <p className="profile-reveal">
                                OSICS was established with the objective
                                of providing comprehensive engineering
                                consultancy solutions that contribute
                                to infrastructure development.
                            </p>

                            <p className="profile-reveal">
                                Since its incorporation, the company has
                                developed a multidisciplinary approach
                                encompassing transportation, highways,
                                bridges, railways, urban infrastructure,
                                water management and environmental
                                engineering.
                            </p>

                            <p className="profile-reveal">
                                Its diversified business portfolio reflects
                                an emphasis on addressing complex
                                infrastructure requirements through
                                coordinated planning, engineering
                                expertise and practical technical solutions.
                            </p>

                            <p className="profile-reveal">
                                Through the continuous development of its
                                professional capabilities, OSICS continues
                                to pursue new opportunities and strengthen
                                its presence in the infrastructure
                                consultancy sector.
                            </p>

                        </div>

                    </div>

                </div>

            </section>

            {/* =========================================
                BUSINESS OPERATIONS
            ========================================= */}

            <section
                aria-labelledby="business-operations"
                className="profile-block
                    py-14 sm:py-20 lg:py-24"
            >

                <div
                    className="max-w-[1440px] mx-auto
                        px-5 sm:px-8 lg:px-16"
                >

                    <div
                        className="grid grid-cols-1
                            lg:grid-cols-2 items-center
                            gap-10 lg:gap-16"
                    >

                        {/* IMAGE */}

                        <div
                            className="profile-image-frame
                                group relative overflow-hidden
                                aspect-[4/3] rounded-sm shadow-lg"
                        >

                            <img
                                src={teamImage}
                                alt="Engineering professionals collaborating on infrastructure planning"
                                loading="lazy"
                                decoding="async"
                                className="profile-parallax absolute
                                    -top-[10%] left-0
                                    w-full h-[120%] object-cover"
                            />

                            <div
                                aria-hidden="true"
                                className="absolute inset-0
                                    bg-[#123453]/10
                                    group-hover:bg-transparent
                                    transition-colors duration-500"
                            />

                            <div
                                aria-hidden="true"
                                className="absolute bottom-0 left-0
                                    h-1 w-full bg-linear-to-r
                                    from-blue-700 to-cyan-400
                                    scale-x-0 origin-left
                                    group-hover:scale-x-100
                                    transition-transform duration-700"
                            />

                        </div>

                        {/* CONTENT */}

                        <div>

                            <span
                                className="profile-reveal
                                    text-xs sm:text-sm uppercase
                                    tracking-[0.2em] font-bold
                                    text-blue-700"
                            >
                                What We Do
                            </span>

                            <h2
                                id="business-operations"
                                className="profile-reveal mt-4
                                    text-3xl sm:text-4xl
                                    font-bold tracking-tight
                                    leading-tight text-[#123453]"
                            >
                                Integrated Infrastructure Consultancy
                            </h2>

                            <div
                                aria-hidden="true"
                                className="profile-underline
                                    w-16 h-1 rounded-full
                                    mt-5 mb-7 bg-linear-to-r
                                    from-blue-700 to-cyan-400"
                            />

                            <div
                                className="space-y-5 text-base
                                    sm:text-lg leading-[1.9]
                                    text-slate-600"
                            >

                                <p className="profile-reveal">
                                    OSICS provides multidisciplinary
                                    engineering consultancy throughout
                                    the infrastructure project lifecycle,
                                    supporting clients from preliminary
                                    assessments and feasibility studies
                                    to detailed engineering and
                                    construction supervision.
                                </p>

                                <p className="profile-reveal">
                                    The company brings together technical
                                    professionals to address engineering
                                    challenges, coordinate project
                                    requirements and support efficient
                                    infrastructure delivery.
                                </p>

                                <p className="profile-reveal">
                                    Its consultancy approach emphasizes
                                    technical accuracy, quality management,
                                    effective planning and responsible
                                    resource utilization.
                                </p>

                            </div>

                            <Link
                                to="/services"
                                className="profile-reveal group
                                    inline-flex items-center gap-3
                                    mt-7 text-blue-700 font-semibold
                                    hover:text-[#123453]
                                    focus-visible:outline-2
                                    focus-visible:outline-blue-600
                                    transition-colors duration-300"
                            >

                                <span
                                    className="border-b border-blue-600
                                        pb-1"
                                >
                                    Explore Our Services
                                </span>

                                <ArrowUpRight
                                    size={19}
                                    aria-hidden="true"
                                    className="motion-safe:group-hover:translate-x-1
                                        motion-safe:group-hover:-translate-y-1
                                        transition-transform duration-300"
                                />

                            </Link>

                        </div>

                    </div>

                </div>

            </section>

            {/* =========================================
                CURRENT BUSINESS FOOTPRINT
            ========================================= */}
 

            {/* =========================================
                COMPANY'S FUTURE DIRECTION
            ========================================= */}

            <section
                aria-labelledby="sustainable-future"
                className="profile-block
                    py-14 sm:py-20 lg:py-24"
            >

                <div
                    className="max-w-5xl mx-auto
                        px-5 sm:px-8 text-center"
                >

                    <span
                        className="profile-reveal
                            text-xs sm:text-sm uppercase
                            tracking-[0.2em]
                            font-bold text-blue-700"
                    >
                        Looking Ahead
                    </span>

                    <h2
                        id="sustainable-future"
                        className="profile-reveal mt-4
                            text-3xl sm:text-4xl lg:text-5xl
                            font-bold tracking-tight
                            text-[#123453]"
                    >
                        Building a Sustainable Future
                    </h2>

                    <div
                        aria-hidden="true"
                        className="profile-underline
                            w-20 h-1 mx-auto mt-5 mb-8
                            rounded-full bg-linear-to-r
                            from-blue-700 to-cyan-400"
                    />

                    <p
                        className="profile-reveal
                            text-base sm:text-lg
                            leading-[1.9] text-slate-600"
                    >
                        OSICS recognizes that infrastructure plays
                        a fundamental role in economic development,
                        connectivity and community well-being.
                        Through quality, innovation and responsible
                        engineering practices, the company aims
                        to contribute to infrastructure solutions
                        that deliver long-term value to clients,
                        communities and the environment.
                    </p>

                    <p
                        className="profile-reveal mt-5
                            text-base sm:text-lg
                            leading-[1.9] text-slate-600"
                    >
                        With a focus on professional excellence and
                        continuous improvement, OSICS continues its
                        journey towards a more connected, resilient
                        and sustainable future.
                    </p>

                </div>

            </section>

        </div>
    );
};

export default CompanyProfileContent;