import React, { useRef } from "react";
import { Link } from "react-router-dom";
import { Home, ChevronRight } from "lucide-react";

import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import heroImage from "../../../assets/About/Certification/certificationHero4.webp";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const CertificationHero = () => {
    const heroRef = useRef(null);
    const imageRef = useRef(null);
    const borderRef = useRef(null);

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

                tl.from(imageRef.current, {
                    scale: 1.15,
                    duration: 2,
                })
                    .from(
                        ".cert-accent",
                        {
                            scaleX: 0,
                            opacity: 0,
                            duration: 0.8,
                        },
                        "-=1.6"
                    )
                    .from(
                        ".cert-title",
                        {
                            yPercent: 110,
                            duration: 1,
                        },
                        "-=0.6"
                    )
                    .from(
                        ".cert-description",
                        {
                            y: 25,
                            opacity: 0,
                            duration: 0.8,
                        },
                        "-=0.6"
                    )
                    .from(
                        ".cert-breadcrumb",
                        {
                            y: 15,
                            opacity: 0,
                            stagger: 0.12,
                            duration: 0.5,
                        },
                        "-=0.4"
                    );

                gsap.to(borderRef.current, {
                    backgroundPosition: "300% 50%",
                    duration: 6,
                    repeat: -1,
                    ease: "none",
                });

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
                }
            }
        );

        return () => mm.revert();
    }, { scope: heroRef });

    return (
        <section
            ref={heroRef}
            aria-labelledby="certification-title"
            className="relative isolate overflow-hidden
                flex items-center justify-center
                min-h-[240px] sm:min-h-[280px]
                md:min-h-[310px] lg:min-h-[350px]
                bg-[#071c30]"
        >

            {/* Background Image */}

            <img
                ref={imageRef}
                src={heroImage}
                alt=""
                aria-hidden="true"
                loading="eager"
                fetchPriority="high"
                className="absolute -top-[10%] left-0
                    h-[120%] w-full object-cover
                    object-center -z-20"
            />

            {/* Light Navy Overlay */}

            <div
                aria-hidden="true"
                className="absolute inset-0 -z-10
                    bg-linear-to-r
                    from-[#061827]/65
                    via-[#123453]/45
                    to-[#061827]/35"
            />

            <div
                aria-hidden="true"
                className="absolute inset-0 -z-10
                    bg-linear-to-t
                    from-[#071c30]/35
                    via-transparent
                    to-[#071c30]/5"
            />

            {/* Decorative Rings */}

            <div
                aria-hidden="true"
                className="hidden lg:block absolute
                    -right-40 -bottom-72
                    h-[600px] w-[600px]
                    rounded-full border border-white/15
                    pointer-events-none"
            />

            <div
                aria-hidden="true"
                className="hidden lg:block absolute
                    -right-28 -bottom-60
                    h-[500px] w-[500px]
                    rounded-full border border-cyan-300/20
                    pointer-events-none"
            />

            {/* Hero Content */}

            <div className="relative z-10 w-full
                max-w-[1440px] mx-auto
                px-5 sm:px-8 lg:px-16
                py-10 sm:py-12 text-center">

                <div
                    aria-hidden="true"
                    className="cert-accent mx-auto mb-5
                        h-[3px] w-16 sm:w-20 rounded-full
                        bg-linear-to-r
                        from-blue-500 via-cyan-300 to-blue-500"
                />

                <div className="overflow-hidden">

                    <h1
                        id="certification-title"
                        className="cert-title
                            text-3xl sm:text-4xl
                            md:text-5xl lg:text-6xl
                            font-bold tracking-tight
                            leading-tight text-white
                            drop-shadow-lg"
                    >
                        Certifications of Registrations
                    </h1>

                </div>

                <p className="cert-description
                    mx-auto mt-4 sm:mt-5 max-w-2xl
                    text-sm sm:text-base md:text-lg
                    font-medium leading-relaxed text-white
                    drop-shadow-md">

                    Committed to Quality, Compliance
                    and Professional Excellence.

                </p>

                {/* Breadcrumb */}

                <nav
                    aria-label="Breadcrumb"
                    className="mt-6 sm:mt-8"
                >
                    <ol className="flex flex-wrap
                        items-center justify-center
                        gap-x-2 gap-y-2 sm:gap-x-3
                        text-xs sm:text-sm md:text-base">

                        <li className="cert-breadcrumb">
                            <Link
                                to="/"
                                className="inline-flex items-center
                                    gap-2 text-white font-medium
                                    hover:text-cyan-300
                                    hover:underline underline-offset-4
                                    transition-colors duration-300"
                            >
                                <Home
                                    size={17}
                                    aria-hidden="true"
                                    className="text-cyan-300"
                                />
                                Home
                            </Link>
                        </li>

                        <li
                            aria-hidden="true"
                            className="cert-breadcrumb"
                        >
                            <ChevronRight
                                size={16}
                                className="text-white/60"
                            />
                        </li>

                        <li className="cert-breadcrumb">
                            <Link
                                to="/about"
                                className="text-white font-medium
                                    hover:text-cyan-300
                                    hover:underline underline-offset-4
                                    transition-colors duration-300"
                            >
                                About Us
                            </Link>
                        </li>

                        <li
                            aria-hidden="true"
                            className="cert-breadcrumb"
                        >
                            <ChevronRight
                                size={16}
                                className="text-white/60"
                            />
                        </li>

                        <li
                            aria-current="page"
                            className="cert-breadcrumb
                                font-semibold text-cyan-300"
                        >
                            Certifications
                        </li>

                    </ol>
                </nav>

            </div>

            {/* Animated Bottom Border */}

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

export default CertificationHero;