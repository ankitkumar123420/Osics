import React, { useRef } from "react";

import {
    ArrowUpRight,
    Building2,
    MapPin,
    ShieldCheck,
    UsersRound,
    Layers3,
    CheckCircle2,
    Globe2,
} from "lucide-react";

import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import PrimaryButton from "../UI/PrimaryButton";

// Images
import bridgeImage from "../../assets/About/bridgeImage.jpg";
import railwayImage from "../../assets/About/railwayimage.jpg";
import engineersImage from "../../assets/About/engineerImage.jpg";
import isoImage from "../../assets/About/iso-certificate.jpg";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const AboutIntro = () => {

    const sectionRef = useRef(null);
    const floatingCardRef = useRef(null);
    const counterRef = useRef(null);
    const accentLineRef = useRef(null);

    // ==========================================
    // COMPANY EXPERTISE
    // ==========================================

    const expertise = [
        "Transportation & Mobility",
        "Bridges & Structural Engineering",
        "Urban Infrastructure & Smart Cities",
        "Water & Environmental Engineering",
        "Project Management Consultancy",
        "Design & Construction Supervision",
    ];

    // ==========================================
    // COMPANY HIGHLIGHTS
    // ==========================================

    const highlights = [
        {
            icon: MapPin,
            title: "Gurugram",
            description: "Corporate Headquarters",
        },
        {
            icon: ShieldCheck,
            title: "ISO 9001:2015",
            description: "Quality Management",
        },
        {
            icon: Layers3,
            title: "Multidisciplinary",
            description: "Engineering Expertise",
        },
        {
            icon: Globe2,
            title: "Growing Presence",
            description: "Infrastructure Consultancy",
        },
    ];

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

                // ==================================
                // IMAGE REVEAL
                // ==================================

                gsap.from(".intro-image", {
                    y: desktop ? 70 : 30,
                    opacity: 0,
                    scale: 0.95,
                    duration: 1.1,
                    stagger: 0.18,
                    ease: "power3.out",
                    clearProps: "transform,opacity",

                    scrollTrigger: {
                        trigger: ".intro-gallery",
                        start: "top 85%",
                        once: true,
                    },
                });

                // ==================================
                // TEXT REVEAL
                // ==================================

                gsap.from(".intro-content", {
                    y: 35,
                    opacity: 0,
                    duration: 0.85,
                    stagger: 0.13,
                    ease: "power3.out",
                    clearProps: "transform,opacity",

                    scrollTrigger: {
                        trigger: ".intro-text",
                        start: "top 85%",
                        once: true,
                    },
                });

                // ==================================
                // EXPERTISE ITEMS
                // ==================================

                gsap.from(".expertise-item", {
                    x: -15,
                    opacity: 0,
                    duration: 0.6,
                    stagger: 0.09,
                    ease: "power2.out",
                    clearProps: "transform,opacity",

                    scrollTrigger: {
                        trigger: ".expertise-grid",
                        start: "top 90%",
                        once: true,
                    },
                });

                // ==================================
                // EMPLOYEE COUNTER
                // ==================================

                const counter = { value: 0 };

                gsap.to(counter, {
                    value: 200,
                    duration: 2,
                    ease: "power2.out",

                    scrollTrigger: {
                        trigger: floatingCardRef.current,
                        start: "top 90%",
                        once: true,
                    },

                    onUpdate: () => {
                        if (counterRef.current) {
                            counterRef.current.textContent =
                                `${Math.round(counter.value)}+`;
                        }
                    },
                });

                // ==================================
                // HIGHLIGHT CARDS
                // ==================================

                gsap.from(".highlight-card", {
                    y: 35,
                    opacity: 0,
                    duration: 0.8,
                    stagger: 0.12,
                    ease: "power3.out",
                    clearProps: "transform,opacity",

                    scrollTrigger: {
                        trigger: ".highlights-container",
                        start: "top 90%",
                        once: true,
                    },
                });

                // ==================================
                // ANIMATED ACCENT LINE
                // ==================================

                gsap.to(accentLineRef.current, {
                    backgroundPosition: "200% 50%",
                    duration: 4,
                    repeat: -1,
                    ease: "none",
                });

                // ==================================
                // DESKTOP-ONLY FLOATING ANIMATION
                // ==================================

                if (desktop) {

                    gsap.to(floatingCardRef.current, {
                        y: -5,
                        duration: 2.5,
                        repeat: -1,
                        yoyo: true,
                        ease: "sine.inOut",
                    });

                }
            }
        );

        return () => mm.revert();

    }, { scope: sectionRef });


    return (

        <section
            ref={sectionRef}
            aria-labelledby="about-intro-heading"
            className="relative isolate overflow-hidden
                bg-white
                pt-9 sm:pt-12 lg:pt-14
                pb-12 sm:pb-16 lg:pb-20"
        >

            {/* =====================================
                DECORATIVE BACKGROUND
            ===================================== */}

            <div
                aria-hidden="true"
                className="absolute -top-40 -right-40
                    w-[450px] h-[450px]
                    rounded-full
                    bg-blue-100/60
                    blur-[120px]
                    -z-10 pointer-events-none"
            />

            <div
                aria-hidden="true"
                className="absolute -bottom-40 -left-40
                    w-[400px] h-[400px]
                    rounded-full
                    bg-cyan-100/50
                    blur-[100px]
                    -z-10 pointer-events-none"
            />

            {/* =====================================
                MAIN CONTAINER
            ===================================== */}

            <div
                className="max-w-[1440px]
                    mx-auto
                    px-5 sm:px-8 lg:px-16
                    2xl:px-24"
            >

                <div
                    className="grid grid-cols-1
                        lg:grid-cols-2
                        items-start
                        gap-8 lg:gap-12 xl:gap-16"
                >

                    {/* =================================
                        LEFT SIDE - IMAGE GALLERY
                    ================================= */}

                    <div
                        className="intro-gallery
                            relative min-w-0
                            mb-0"
                    >

                        {/* Image Grid */}

                        <div
                            className="relative
                                grid grid-cols-2
                                gap-3 sm:gap-4"
                        >
                            <div aria-hidden="true" className="hidden sm:block absolute top-3 -left-3 w-[75%] h-full rounded-3xl border border-cyan-400/40 pointer-events-none" />

                            {/* =========================
                                MAIN BRIDGE IMAGE
                            ========================= */}

                            <div
                                className="intro-image
                                    col-span-2
                                    group relative
                                    overflow-hidden
                                    rounded-2xl sm:rounded-3xl
                                    shadow-xl"
                            >

                                <img
                                    src={bridgeImage}
                                    alt="Modern cable-stayed bridge infrastructure"
                                    loading="lazy"
                                    decoding="async"
                                    className="w-full
                                        h-[210px]
                                        sm:h-[280px]
                                        lg:h-[310px]
                                        object-cover
                                        transition-transform
                                        duration-1000
                                        ease-out
                                        group-hover:scale-110
                                        motion-reduce:transform-none
                                        motion-reduce:transition-none"
                                />

                                <div
                                    className="absolute inset-0
                                        bg-linear-to-t
                                        from-[#071c30]/80
                                        via-transparent
                                        to-transparent
                                        pointer-events-none"
                                />

                                {/* Image Label */}

                                <div
                                    className="absolute bottom-4
                                        left-4 sm:left-6
                                        text-white"
                                >

                                    <p
                                        className="text-xs
                                            uppercase tracking-widest
                                            text-cyan-300"
                                    >
                                        Infrastructure
                                    </p>

                                    <h3
                                        className="mt-1 text-lg
                                            sm:text-2xl font-semibold"
                                    >
                                        Bridges & Highways
                                    </h3>

                                </div>

                                <div
                                    aria-hidden="true"
                                    className="absolute top-4 right-4
                                        w-10 h-10 rounded-full
                                        bg-white/15
                                        backdrop-blur-md
                                        border border-white/30
                                        flex items-center justify-center
                                        text-white
                                        group-hover:bg-blue-600
                                        transition-colors duration-300"
                                >
                                    <ArrowUpRight size={20} />
                                </div>

                            </div>

                            {/* =========================
                                RAILWAY IMAGE
                            ========================= */}

                            <div
                                className="intro-image
                                    group relative
                                    overflow-hidden
                                    rounded-2xl
                                    shadow-lg"
                            >

                                <img
                                    src={railwayImage}
                                    alt="Modern railway transportation infrastructure"
                                    loading="lazy"
                                    decoding="async"
                                    className="w-full
                                        h-[150px]
                                        sm:h-[210px]
                                        lg:h-[230px]
                                        object-cover
                                        transition-transform
                                        duration-1000
                                        group-hover:scale-110
                                        motion-reduce:transform-none
                                        motion-reduce:transition-none"
                                />

                                <div
                                    className="absolute inset-0
                                        bg-linear-to-t
                                        from-[#071c30]/80
                                        to-transparent
                                        pointer-events-none"
                                />

                                <span
                                    className="absolute bottom-4 left-3
                                        sm:left-5
                                        text-sm sm:text-lg
                                        font-semibold text-white"
                                >
                                    Railways & Mobility
                                </span>

                            </div>

                            {/* =========================
                                ENGINEERS IMAGE
                            ========================= */}

                            <div
                                className="intro-image
                                    group relative
                                    overflow-hidden
                                    rounded-2xl
                                    shadow-lg"
                            >

                                <img
                                    src={engineersImage}
                                    alt="Civil engineers reviewing construction plans"
                                    loading="lazy"
                                    decoding="async"
                                    className="w-full
                                        h-[150px]
                                        sm:h-[210px]
                                        lg:h-[230px]
                                        object-cover
                                        transition-transform
                                        duration-1000
                                        group-hover:scale-110
                                        motion-reduce:transform-none
                                        motion-reduce:transition-none"
                                />

                                <div
                                    className="absolute inset-0
                                        bg-linear-to-t
                                        from-[#071c30]/80
                                        to-transparent
                                        pointer-events-none"
                                />

                                <span
                                    className="absolute bottom-4 left-3
                                        sm:left-5
                                        text-sm sm:text-lg
                                        font-semibold text-white"
                                >
                                    Engineering Excellence
                                </span>

                            </div>

                        </div>

                        {/* =============================
                            FLOATING EMPLOYEE CARD
                        ============================= */}

                        <div
                            ref={floatingCardRef}
                            className="relative z-10 -mt-2 sm:-mt-2
                                ml-auto w-fit "
                        >

                            <div
                                className="group
                                    flex items-center gap-1.5 sm:gap-1
                                    rounded-xl
                                    bg-white/95
                                    backdrop-blur-xl
                                    border border-blue-100
                                    p-1.5 sm:p-2
                                    shadow-[0_6px_18px_rgba(18,52,83,0.12)]
                                    hover:shadow-2xl
                                    hover:border-blue-300
                                    transition-all duration-500"
                            >

                                <div
                                    className="flex items-center
                                        justify-center
                                        w-5 h-5
                                        sm:w-8 sm:h-8
                                        shrink-0
                                        rounded-xl
                                        bg-linear-to-br
                                        from-[#123453] to-blue-600
                                        text-white
                                        group-hover:rotate-6
                                        transition-transform duration-500
                                        motion-reduce:transform-none"
                                >
                                    <UsersRound size={16} />
                                </div>

                                <div>

                                    <span
                                        ref={counterRef}
                                        className="block
                                            text-sm sm:text-base
                                            font-bold
                                            text-[#123453]
                                            "
                                    >
                                        200+
                                    </span>

                                    <p
                                        className="mt-0.5
                                            text-[10px] sm:text-xs
                                            text-slate-600
                                            font-medium"
                                    >
                                        Skilled Professionals
                                    </p>

                                </div>

                            </div>

                        </div>


                        {/* CERTIFICATION IMAGE AND ACTION BUTTON */}
                        <div className="relative mt-4 sm:mt-5 flex flex-wrap items-center
                            gap-3 sm:gap-4 rounded-2xl border border-blue-100
                            bg-slate-50/80 p-3 sm:p-4">
                            <div className="group shrink-0 w-[110px] sm:w-[200px]
                                rounded-lg bg-white border border-slate-100 p-2">
                                <img
                                    src={isoImage}
                                    alt="OSICS ISO quality management certification"
                                    loading="lazy"
                                    decoding="async"
                                    className="block w-full h-auto object-contain
                                        transition-transform duration-500 group-hover:scale-105
                                        motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                                />
                            </div>
                            <div className="min-w-0 flex-1 basis-[190px]">
                                <p className="text-xs font-semibold uppercase tracking-wider text-blue-700">
                                    Quality Assurance
                                </p>
                                <p className="mt-1 text-sm font-semibold text-[#123453]">ISO 9001:2015 Certified</p>
                                <PrimaryButton
                                    text="View Certifications"
                                    to="/certifications"
                                    className="mt-2 text-xs"
                                />
                            </div>
                        </div>

                    </div>

                    {/* =================================
                        RIGHT SIDE - COMPANY CONTENT
                    ================================= */}

                    <div className="intro-text min-w-0">

                        {/* Small Label */}

                        <div
                            className="intro-content
                                flex items-center gap-3 mb-5"
                        >

                            <span
                                ref={accentLineRef}
                                className="w-10 sm:w-12
                                    h-[3px] shrink-0 rounded-full
                                    bg-[linear-gradient(90deg,#123453,#38bdf8,#2563eb,#123453)]
                                    bg-size-[200%_100%]"
                            />

                            <span
                                className="text-xs sm:text-sm
                                    uppercase
                                    tracking-[0.2em]
                                    font-semibold
                                    text-blue-700"
                            >
                                Who We Are
                            </span>

                        </div>

                        {/* Main Heading */}

                        <h2
                            id="about-intro-heading"
                            className="intro-content
                                text-3xl sm:text-4xl
                                lg:text-[42px] xl:text-5xl
                                leading-[1.15]
                                font-bold
                                tracking-tight
                                text-[#123453]"
                        >

                            Engineering Excellence.

                            <span
                                className="block mt-2
                                    bg-linear-to-r
                                    from-blue-700
                                    via-blue-600
                                    to-cyan-500
                                    bg-clip-text
                                    text-transparent"
                            >
                                Creating Lasting Impact.
                            </span>

                        </h2>

                        {/* Company Introduction */}

                        <p
                            className="intro-content
                                mt-6
                                text-[15px] sm:text-base
                                lg:text-[17px]
                                leading-[1.85]
                                text-slate-600"
                        >

                            <strong className="text-[#123453]">
                                Open Solutions Infrastructure
                                Consultancy Services Pvt. Ltd.
                                (OSICS)
                            </strong>{" "}

                            is a multidisciplinary engineering
                            consultancy firm headquartered in
                            Gurugram, India, delivering integrated
                            infrastructure solutions across diverse
                            sectors.

                        </p>

                        <p
                            className="intro-content
                                mt-4
                                text-[15px] sm:text-base
                                lg:text-[17px]
                                leading-[1.85]
                                text-slate-600"
                        >

                            Our expertise extends from feasibility
                            assessments and engineering design to
                            project management, construction oversight
                            and operational assistance. We bring together
                            technical knowledge and responsible engineering
                            practices to support efficient, reliable
                            and sustainable infrastructure development.

                        </p>

                        {/* =================================
                            EXPERTISE LIST
                        ================================= */}

                        <div className="mt-7">

                            <h3
                                className="intro-content
                                    flex items-center gap-2
                                    text-lg font-bold
                                    text-[#123453]"
                            >

                                <Building2
                                    size={21}
                                    className="text-blue-600"
                                />

                                Our Areas of Expertise

                            </h3>

                            <div
                                className="expertise-grid
                                    grid grid-cols-1
                                    sm:grid-cols-2
                                    gap-3 mt-4"
                            >

                                {expertise.map((item) => (

                                    <div
                                        key={item}
                                        className="expertise-item
                                            group flex items-start
                                            gap-3
                                            rounded-xl
                                            border border-blue-100
                                            bg-slate-50/80
                                            p-3
                                            hover:bg-blue-50
                                            hover:border-blue-300
                                            hover:shadow-md
                                            transition-all duration-300"
                                    >

                                        <CheckCircle2
                                            size={19}
                                            className="shrink-0 mt-0.5
                                                text-blue-600
                                                group-hover:text-cyan-600
                                                group-hover:scale-110
                                                transition-all duration-300
                                                motion-reduce:transform-none"
                                        />

                                        <span
                                            className="text-sm
                                                font-medium
                                                leading-relaxed
                                                text-slate-700"
                                        >
                                            {item}
                                        </span>

                                    </div>

                                ))}

                            </div>

                        </div>


                    </div>

                </div>

                {/* =====================================
                    COMPANY HIGHLIGHTS
                ===================================== */}

                <div
                    className="highlights-container
                        grid grid-cols-1
                        sm:grid-cols-2
                        xl:grid-cols-4
                        gap-4 sm:gap-5
                        mt-8 sm:mt-10 lg:mt-12"
                >

                    {highlights.map((item) => {

                        const Icon = item.icon;

                        return (

                            <div
                                key={item.title}
                                className="highlight-card h-full"
                            >

                                <article
                                    className="group relative
                                        isolate overflow-hidden
                                        h-full
                                        flex items-center
                                        gap-4
                                        rounded-2xl
                                        border border-blue-100
                                        bg-white
                                        p-5 sm:p-6
                                        shadow-sm
                                        hover:shadow-xl
                                        hover:-translate-y-2
                                        transition-all duration-500
                                        motion-reduce:transform-none"
                                >

                                    {/* Animated Hover Background */}

                                    <div
                                        aria-hidden="true"
                                        className="absolute inset-0
                                            -z-10
                                            bg-linear-to-br
                                            from-[#123453]
                                            to-blue-700
                                            translate-y-full
                                            group-hover:translate-y-0
                                            transition-transform
                                            duration-500
                                            motion-reduce:transition-none"
                                    />

                                    {/* Icon */}

                                    <div
                                        className="shrink-0
                                            w-12 h-12
                                            flex items-center
                                            justify-center
                                            rounded-xl
                                            bg-blue-50
                                            text-blue-700
                                            group-hover:bg-white/15
                                            group-hover:text-white
                                            transition-colors
                                            duration-500"
                                    >

                                        <Icon size={25} />

                                    </div>

                                    {/* Text */}

                                    <div className="min-w-0">

                                        <h3
                                            className="text-base
                                                sm:text-lg
                                                font-bold
                                                text-[#123453]
                                                group-hover:text-white
                                                transition-colors
                                                duration-500"
                                        >
                                            {item.title}
                                        </h3>

                                        <p
                                            className="mt-1
                                                text-xs sm:text-sm
                                                text-slate-500
                                                group-hover:text-blue-100
                                                transition-colors
                                                duration-500"
                                        >
                                            {item.description}
                                        </p>

                                    </div>

                                    {/* Bottom Accent */}

                                    <div
                                        aria-hidden="true"
                                        className="absolute bottom-0
                                            left-0 w-full h-[3px]
                                            bg-linear-to-r
                                            from-blue-700 to-cyan-400
                                            scale-x-0 origin-left
                                            group-hover:scale-x-100
                                            transition-transform
                                            duration-500
                                            motion-reduce:transition-none"
                                    />

                                </article>

                            </div>

                        );

                    })}

                </div>

            </div>

        </section>

    );

};

export default AboutIntro;