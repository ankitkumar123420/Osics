import React, { useRef } from "react";

import {
    MapPin,
    Navigation,
    ArrowUpRight,
} from "lucide-react";

import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import {
    contactData,
    contactLinks,
} from "../../Data/contactData";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const ContactMap = () => {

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

                gsap.from(
                    select(".contact-map-heading"),
                    {
                        y: 25,
                        stagger: 0.12,
                        duration: 0.8,
                        ease: "power3.out",
                        clearProps: "transform",

                        scrollTrigger: {
                            trigger: sectionRef.current,
                            start: "top 90%",
                            once: true,
                        },
                    }
                );

                // Map entrance animation

                gsap.from(
                    select(".contact-map-container"),
                    {
                        y: 35,
                        duration: 1,
                        ease: "power3.out",
                        clearProps: "transform",

                        scrollTrigger: {
                            trigger: select(
                                ".contact-map-container"
                            )[0],
                            start: "top 92%",
                            once: true,
                        },
                    }
                );

                // Bottom information animation

                gsap.from(
                    select(".contact-map-info"),
                    {
                        y: 15,
                        duration: 0.7,
                        ease: "power2.out",
                        clearProps: "transform",

                        scrollTrigger: {
                            trigger: select(
                                ".contact-map-info"
                            )[0],
                            start: "top 95%",
                            once: true,
                        },
                    }
                );

            }
        );

        return () => mm.revert();

    }, { scope: sectionRef });


    // ==========================================
    // MAP SECTION
    // ==========================================

    return (

        <section
            ref={sectionRef}
            id="office-location"
            aria-labelledby="contact-map-title"
            className="relative isolate
                overflow-hidden
                border-t border-slate-100
                bg-linear-to-b
                from-slate-50/70 to-white
                px-4 sm:px-6 lg:px-12 xl:px-16
                py-10 sm:py-12 lg:py-14
                scroll-mt-28"
        >

            {/* Decorative background */}

            <div
                aria-hidden="true"
                className="absolute -right-40 -top-40
                    -z-10 hidden lg:block
                    h-[400px] w-[400px]
                    rounded-full
                    bg-blue-100/40
                    blur-[100px]
                    pointer-events-none"
            />


            <div className="mx-auto max-w-[1100px]">

                {/* ==================================
                    SECTION HEADING
                ================================== */}

                <div className="mx-auto max-w-3xl text-center">

                    <h2
                        id="contact-map-title"
                        className="contact-map-heading
                            text-[28px]
                            sm:text-[36px]
                            lg:text-[44px]
                            font-bold leading-tight
                            tracking-tight text-[#123453]"
                    >

                        Visit Our{" "}

                        <span
                            className="bg-linear-to-r
                                from-blue-700 to-sky-500
                                bg-clip-text text-transparent"
                        >
                            Office
                        </span>

                    </h2>


                    {/* Accent lines */}

                    <div
                        aria-hidden="true"
                        className="contact-map-heading
                            mt-4 flex justify-center gap-1.5"
                    >

                        <span className="h-[3px] w-10 rounded-full bg-[#123453]" />

                        <span className="h-[3px] w-5 rounded-full bg-sky-400" />

                        <span className="h-[3px] w-10 rounded-full bg-blue-600" />

                    </div>


                    {/* Description */}

                    <p
                        className="contact-map-heading
                            mt-4 text-sm sm:text-base
                            lg:text-[17px]
                            leading-relaxed text-slate-600"
                    >

                        Locate our corporate office in Gurugram, Haryana.

                    </p>

                </div>


                {/* ==================================
                    MAP CONTAINER
                ================================== */}

                <div
                    className="contact-map-container
                        mt-7 sm:mt-9
                        overflow-hidden rounded-2xl
                        border border-slate-200
                        bg-white
                        shadow-[0_8px_35px_rgba(18,52,83,0.08)]"
                >

                    {/* Top accent border */}

                    <div
                        aria-hidden="true"
                        className="h-[3px] w-full
                            bg-linear-to-r
                            from-[#123453]
                            via-sky-400
                            to-blue-600"
                    />


                    {/* ==================================
                        GOOGLE MAP
                    ================================== */}

                    <div
                        className="relative
                            h-[260px]
                            sm:h-[320px]
                            lg:h-[380px]
                            w-full overflow-hidden
                            bg-slate-100"
                    >

                        <iframe
                            src={contactLinks.mapEmbed}
                            title="OSICS Corporate Office location in Gurugram, Haryana"
                            width="100%"
                            height="100%"
                            loading="lazy"
                            allowFullScreen
                            referrerPolicy="strict-origin-when-cross-origin"
                            className="absolute inset-0
                                block h-full w-full border-0"
                        />

                    </div>


                    {/* ==================================
                        BOTTOM OFFICE INFORMATION
                    ================================== */}

                    <div
                        className="contact-map-info
                            flex flex-col
                            sm:flex-row
                            sm:items-center
                            sm:justify-between
                            gap-4 sm:gap-6
                            border-t border-slate-200
                            bg-white
                            p-4 sm:p-5 lg:p-6"
                    >

                        {/* Office details */}

                        <div className="flex min-w-0 items-center gap-3 sm:gap-4">

                            <div
                                className="flex h-12 w-12
                                    shrink-0 items-center
                                    justify-center
                                    rounded-xl
                                    border border-blue-100
                                    bg-blue-50
                                    text-[#123453]"
                            >

                                <MapPin
                                    size={24}
                                    strokeWidth={1.8}
                                    aria-hidden="true"
                                />

                            </div>


                            <div className="min-w-0">

                                <h3
                                    className="text-base
                                        sm:text-lg
                                        font-bold text-[#123453]"
                                >

                                    {contactData.office.title}

                                </h3>

                                <p
                                    className="mt-1
                                        text-xs sm:text-sm
                                        text-slate-600"
                                >

                                    {contactData.office.city},{" "}
                                    {contactData.office.state},{" "}
                                    {contactData.office.country}

                                </p>

                            </div>

                        </div>


                        {/* ==================================
                            GET DIRECTIONS BUTTON
                        ================================== */}

                        <a
                            href={contactLinks.directions}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="Get directions to OSICS corporate office (opens in a new tab)"
                            className="group relative isolate
                                inline-flex w-full sm:w-auto
                                shrink-0 items-center
                                justify-center gap-2
                                overflow-hidden
                                rounded-lg
                                bg-linear-to-r
                                from-[#123453]
                                via-blue-800
                                to-blue-600
                                px-5 py-3
                                text-sm font-semibold
                                text-white
                                shadow-[0_4px_15px_rgba(18,52,83,0.2)]
                                hover:shadow-[0_8px_25px_rgba(37,99,235,0.3)]
                                motion-safe:hover:-translate-y-0.5
                                transition-all duration-300
                                focus-visible:outline-2
                                focus-visible:outline-offset-4
                                focus-visible:outline-blue-600
                                motion-reduce:transition-none"
                        >

                            {/* Shine animation */}

                            <span
                                aria-hidden="true"
                                className="pointer-events-none
                                    absolute -left-full top-0
                                    h-full w-[60%]
                                    -skew-x-25
                                    bg-linear-to-r
                                    from-transparent
                                    via-white/30
                                    to-transparent
                                    motion-safe:group-hover:left-[150%]
                                    transition-all duration-700
                                    motion-reduce:transition-none"
                            />


                            <Navigation
                                size={17}
                                aria-hidden="true"
                            />

                            <span>Get Directions</span>

                            <ArrowUpRight
                                size={17}
                                aria-hidden="true"
                                className="motion-safe:group-hover:translate-x-1
                                    motion-safe:group-hover:-translate-y-1
                                    transition-transform duration-300
                                    motion-reduce:transition-none"
                            />

                        </a>

                    </div>

                </div>

            </div>

        </section>

    );

};

export default ContactMap;