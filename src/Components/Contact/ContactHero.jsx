import React, { useRef } from "react";
import { Link } from "react-router-dom";
import { ChevronRight, Home } from "lucide-react";

import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import contactHero from "../../assets/Contact/contact-hero.webp";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const ContactHero = () => {
    const heroRef = useRef(null);
    const imageRef = useRef(null);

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

                const select = gsap.utils.selector(heroRef);

                const timeline = gsap.timeline({
                    defaults: {
                        ease: "power3.out",
                    },
                });

                // Background entrance

                timeline.fromTo(
                    imageRef.current,
                    {
                        scale: 1.06,
                    },
                    {
                        scale: 1,
                        duration: 1.6,
                    },
                    0
                );

                // Heading reveal

                timeline.from(
                    select(".contact-title"),
                    {
                        yPercent: 110,
                        duration: 0.9,
                    },
                    0.15
                );

                // Accent line

                timeline.from(
                    select(".contact-accent"),
                    {
                        scaleX: 0,
                        transformOrigin: "center",
                        duration: 0.75,
                    },
                    0.35
                );

                // Content entrance

                timeline.from(
                    select(".contact-content"),
                    {
                        y: 20,
                        opacity: 0,
                        stagger: 0.12,
                        duration: 0.75,
                    },
                    0.45
                );

                // Desktop background parallax

                if (desktop) {
                    gsap.to(imageRef.current, {
                        yPercent: 8,
                        ease: "none",

                        scrollTrigger: {
                            trigger: heroRef.current,
                            start: "top top",
                            end: "bottom top",
                            scrub: 1,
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
            aria-labelledby="contact-hero-title"
            className="relative isolate flex
                min-h-[250px]
                sm:min-h-[280px]
                lg:min-h-[320px]
                xl:min-h-[350px]
                items-center overflow-hidden
                bg-[#123453]"
        >

            {/* ==================================
                BACKGROUND IMAGE
            ================================== */}

            <img
                ref={imageRef}
                src={contactHero}
                alt=""
                aria-hidden="true"
                loading="eager"
                fetchPriority="high"
                decoding="async"
                className="absolute -top-[10%] left-0
                    -z-30 h-[120%] w-full
                    object-cover object-center"
            />


            {/* ==================================
                LIGHTER GRADIENT OVERLAYS
            ================================== */}

            <div
                aria-hidden="true"
                className="absolute inset-0 -z-20
                    bg-linear-to-r
                    from-[#061827]/65
                    via-[#123453]/30
                    to-[#061827]/10"
            />

            <div
                aria-hidden="true"
                className="absolute inset-0 -z-20
                    bg-linear-to-t
                    from-[#071c30]/25
                    via-transparent
                    to-transparent"
            />

            {/* Mobile overlay for readability */}

            <div
                aria-hidden="true"
                className="absolute inset-0 -z-20
                    bg-[#071c30]/20 lg:hidden"
            />


            {/* ==================================
                SUBTLE BLUEPRINT GRID
            ================================== */}

            <div
                aria-hidden="true"
                className="absolute inset-0 -z-10
                    hidden lg:block
                    pointer-events-none opacity-10
                    bg-[linear-gradient(to_right,rgba(255,255,255,0.15)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.15)_1px,transparent_1px)]
                    bg-size-[55px_55px]
                    mask-[linear-gradient(to_left,black,transparent_85%)]"
            />


            {/* ==================================
                MAIN CONTENT
            ================================== */}

            <div
                className="relative z-10 mx-auto
                    w-full max-w-[1440px]
                    px-4 sm:px-6 lg:px-12 xl:px-16
                    py-8 sm:py-10 lg:py-12"
            >

                <div className="text-center lg:text-left">

                    {/* Main Heading */}

                    <div className="overflow-hidden">

                        <h1
                            id="contact-hero-title"
                            className="contact-title
                                text-[34px]
                                sm:text-[42px]
                                lg:text-[52px]
                                xl:text-[58px]
                                font-bold leading-tight
                                tracking-tight text-white
                                drop-shadow-lg"
                        >

                            Contact{" "}

                            <span
                                className="bg-linear-to-r
                                    from-sky-200 to-sky-400
                                    bg-clip-text text-transparent"
                            >
                                Us
                            </span>

                        </h1>

                    </div>


                    {/* Animated Accent Line */}

                    <div
                        aria-hidden="true"
                        className="contact-accent
                            mx-auto mt-3 flex
                            w-fit gap-1.5 lg:mx-0"
                    >

                        <span className="h-[3px] w-12 rounded-full bg-white" />

                        <span className="h-[3px] w-6 rounded-full bg-sky-400" />

                        <span className="h-[3px] w-12 rounded-full bg-blue-500" />

                    </div>


                    {/* Tagline */}

                    <p
                        className="contact-content
                            mt-4 text-lg
                            sm:text-xl lg:text-2xl
                            font-semibold text-white
                            drop-shadow-md"
                    >

                        Let's Build the Future Together.

                    </p>


                    {/* Short Description */}

                    <p
                        className="contact-content
                            mt-2 text-sm sm:text-base
                            leading-relaxed text-slate-100
                            drop-shadow-md"
                    >

                        Connect with us for engineering,
                        infrastructure and business enquiries.

                    </p>


                    {/* ==================================
                        BREADCRUMB NAVIGATION
                    ================================== */}

                    <nav
                        aria-label="Breadcrumb"
                        className="contact-content mt-5"
                    >

                        <ol
                            className="flex flex-wrap
                                items-center justify-center
                                gap-2 text-xs sm:text-sm
                                lg:justify-start"
                        >

                            <li>

                                <Link
                                    to="/"
                                    className="inline-flex
                                        items-center gap-1.5
                                        text-slate-100
                                        hover:text-sky-300
                                        transition-colors duration-300
                                        focus-visible:outline-2
                                        focus-visible:outline-offset-4
                                        focus-visible:outline-sky-300"
                                >

                                    <Home
                                        size={15}
                                        aria-hidden="true"
                                    />

                                    Home

                                </Link>

                            </li>

                            <li aria-hidden="true">

                                <ChevronRight
                                    size={15}
                                    className="text-slate-300"
                                />

                            </li>

                            <li
                                aria-current="page"
                                className="font-semibold text-sky-300"
                            >

                                Contact Us

                            </li>

                        </ol>

                    </nav>

                </div>

            </div>


            {/* Bottom Accent Border */}

            <div
                aria-hidden="true"
                className="absolute bottom-0 left-0
                    h-[3px] w-full
                    bg-linear-to-r
                    from-[#123453]
                    via-sky-400
                    to-blue-700"
            />

        </section>
    );
};

export default ContactHero;