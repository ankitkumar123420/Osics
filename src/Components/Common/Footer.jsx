import React, { useRef } from "react";
import { Link } from "react-router-dom";
import {
    ArrowUpRight,
    ArrowUp,
    ChevronRight,
    MapPin,
    Building2,
    Mail,
    Phone,
} from "lucide-react";

import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import logo from "../../assets/logo2.png";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const Footer = () => {

    const footerRef = useRef(null);
    const glowRef = useRef(null);
    const lineRef = useRef(null);

    // ==========================================
    // QUICK LINKS
    // ==========================================

    const quickLinks = [
        { name: "Home", path: "/" },
        { name: "About Us", path: "/about" },
        { name: "Company Profile", path: "/company-profile" },
        { name: "Our Projects", path: "/projects" },
        { name: "Careers", path: "/careers" },
        { name: "Contact Us", path: "/contact" },
    ];

    // ==========================================
    // SERVICES
    // ==========================================

    const services = [
        { name: "Highways", path: "/services/highways" },
        { name: "Bridges", path: "/services/bridges" },
        { name: "Tunnels", path: "/services/tunnels" },
        { name: "Railways", path: "/services/railways" },
        { name: "Airports", path: "/services/airports" },
    ];

    // ==========================================
    // SOCIAL LINKS
    // ==========================================

    // Add official profile URLs when supplied; unavailable profiles remain non-clickable but retain hover styling.
    const socialLinks = [
        {
            name: "Facebook", url: null, icon: () => (
                <svg width="19" height="19" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M14 22v-9h3l.5-4H14V7c0-1 .3-2 2-2h2V1.5A20 20 0 0 0 15 1c-3 0-5 2-5 5v3H7v4h3v9z" />
                </svg>
            )
        },
        {
            name: "Instagram", url: "https://www.instagram.com/osics_pvt_ltd/", icon: () => (
                <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <rect x="3" y="3" width="18" height="18" rx="5" />
                    <circle cx="12" cy="12" r="4" />
                    <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                </svg>
            )
        },
        {
            name: "X (Twitter)", url: "https://x.com/open_pvt7", icon: () => (
                <svg width="19" height="19" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M18.9 2H22l-6.8 7.8L23.2 22H17l-4.9-7.4L5.6 22H2.4l8.2-9.4L.8 2h6.4l4.4 6.7L18.9 2ZM17.8 20h1.7L6.3 4H4.5z" />
                </svg>
            )
        },
        {
            name: "LinkedIn",
            icon: () => (
                <svg
                    width="19"
                    height="19"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                >
                    <path d="M4.98 3.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5ZM3 10h4v11H3zm6 0h4v1.5c.7-1.1 1.8-1.8 3.5-1.8 3.4 0 4.5 2.1 4.5 5.3v6h-4v-5.5c0-1.5-.4-2.5-1.9-2.5S13 14 13 15.5V21H9z" />
                </svg>
            ),
            url: "https://www.linkedin.com/company/open-solutions-infrastructure-consultancy-services-pvt-ltd/",
        },
    ];
    // ==========================================
    // GSAP ANIMATIONS
    // ==========================================

    useGSAP(() => {

        const mm = gsap.matchMedia();

        mm.add(
            "(prefers-reduced-motion: no-preference)",
            () => {

                // Footer columns reveal

                gsap.from(".footer-column", {
                    y: 40,
                    opacity: 0,
                    duration: 1,
                    stagger: 0.15,
                    ease: "power3.out",
                    clearProps: "transform,opacity",

                    scrollTrigger: {
                        trigger: footerRef.current,
                        start: "top 90%",
                        once: true,
                    },
                });

                // Bottom copyright section

                gsap.from(".footer-bottom", {
                    y: 15,
                    opacity: 0,
                    duration: 0.8,
                    ease: "power2.out",
                    clearProps: "transform,opacity",

                    scrollTrigger: {
                        trigger: ".footer-bottom",
                        start: "top 98%",
                        once: true,
                    },
                });

                // Animated top gradient line

                gsap.to(lineRef.current, {
                    backgroundPosition: "200% 50%",
                    duration: 5,
                    repeat: -1,
                    ease: "none",
                });

                // Floating background glow

                gsap.to(glowRef.current, {
                    x: 60,
                    y: -35,
                    scale: 1.15,
                    duration: 7,
                    repeat: -1,
                    yoyo: true,
                    ease: "sine.inOut",
                });

            }
        );

        return () => mm.revert();

    }, { scope: footerRef });

    // ==========================================
    // BACK TO TOP
    // ==========================================

    const scrollToTop = () => {

        const reducedMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches;

        window.scrollTo({
            top: 0,
            behavior: reducedMotion ? "instant" : "smooth",
        });
    };

    // ==========================================
    // FOOTER HEADING
    // ==========================================

    const FooterHeading = ({ children }) => (
        <div className="mb-6">

            <h3 className="text-base sm:text-xl
                font-semibold tracking-wide text-white">

                {children}

            </h3>

            <div className="mt-3 h-[2px] w-12
                rounded-full bg-linear-to-r
                from-blue-500 to-cyan-400"
            />

        </div>
    );

    // ==========================================
    // FOOTER NAVIGATION LINK
    // ==========================================

    const FooterLink = ({ name, path }) => (

        <Link
            to={path}
            className="group relative flex items-center
                gap-1.5 sm:gap-2 w-fit max-w-full py-1.5
                text-[13px] sm:text-[15px]
                text-slate-300
                hover:text-cyan-300
                focus-visible:text-cyan-300
                focus-visible:outline-2
                focus-visible:outline-cyan-400
                rounded-sm
                transition-colors duration-300"
        >

            <ChevronRight
                size={15}
                className="shrink-0 text-blue-400
                    group-hover:translate-x-1
                    group-hover:text-cyan-300
                    transition-all duration-300
                    motion-reduce:transform-none"
            />

            <span className="relative min-w-0 break-words
                group-hover:translate-x-1
                transition-transform duration-300
                motion-reduce:transform-none">

                {name}

                <span
                    className="absolute -bottom-1 left-0
                        h-px w-full bg-cyan-400
                        scale-x-0 origin-left
                        group-hover:scale-x-100
                        transition-transform duration-300
                        motion-reduce:transition-none"
                />

            </span>

        </Link>
    );

    return (

        <footer
            ref={footerRef}
            className="relative isolate overflow-hidden
                bg-[#071c30] text-white"
        >

            {/* =====================================
                ANIMATED TOP BORDER
            ===================================== */}

            <div
                ref={lineRef}
                aria-hidden="true"
                className="absolute top-0 left-0
                    w-full h-[3px]
                    bg-[linear-gradient(90deg,#123453,#2563eb,#38bdf8,#2563eb,#123453)]
                    bg-size-[200%_100%]"
            />

            {/* =====================================
                ANIMATED BACKGROUND GLOW
            ===================================== */}

            <div
                ref={glowRef}
                aria-hidden="true"
                className="absolute -top-40 -left-32
                    w-[350px] h-[350px]
                    sm:w-[500px] sm:h-[500px]
                    rounded-full bg-blue-600/15
                    blur-[120px]
                    pointer-events-none -z-10"
            />

            <div
                aria-hidden="true"
                className="absolute -bottom-40 -right-32
                    w-[400px] h-[400px]
                    rounded-full bg-cyan-500/10
                    blur-[120px]
                    pointer-events-none -z-10"
            />

            {/* =====================================
                DECORATIVE CIRCLES
            ===================================== */}

            <div
                aria-hidden="true"
                className="hidden lg:block absolute
                    -right-36 -top-36
                    w-[450px] h-[450px]
                    rounded-full border border-white/5
                    pointer-events-none -z-10"
            />

            <div
                aria-hidden="true"
                className="hidden lg:block absolute
                    -right-24 -top-24
                    w-[350px] h-[350px]
                    rounded-full border border-white/5
                    pointer-events-none -z-10"
            />

            {/* =====================================
                MAIN FOOTER CONTENT
            ===================================== */}

            <div className="max-w-[1440px] mx-auto
                px-5 sm:px-8 lg:px-16 2xl:px-24
                pt-12 sm:pt-16 lg:pt-20
                pb-7 sm:pb-8">

                <div className="grid grid-cols-2
                    xl:grid-cols-[minmax(0,1.05fr)_minmax(0,0.75fr)_minmax(0,0.75fr)_minmax(350px,1.45fr)]
                    gap-x-5 gap-y-8 sm:gap-x-10 sm:gap-y-10 xl:gap-x-8">

                    {/* =============================
                        COLUMN 1 - COMPANY
                    ============================= */}

                    <div className="footer-column min-w-0 col-span-2 xl:col-span-1">

                        <Link
                            to="/"
                            aria-label="OSICS Home"
                            className="group inline-flex
                                items-center justify-center
                                bg-white rounded-xl
                                px-5 py-3
                                shadow-lg
                                hover:shadow-[0_0_30px_rgba(56,189,248,0.2)]
                                transition-shadow duration-500"
                        >

                            <img
                                src={logo}
                                alt="OSICS Logo"
                                loading="lazy"
                                className="w-[145px] sm:w-[165px]
                                    h-auto object-contain
                                    group-hover:scale-105
                                    transition-transform duration-500
                                    motion-reduce:transform-none"
                            />

                        </Link>

                        <p className="mt-5 text-sm
                            leading-[1.9] text-slate-300
                            max-w-sm">

                            Open Solutions Infrastructure
                            Consultancy Services Pvt. Ltd.
                            delivers multidisciplinary engineering
                            consultancy solutions for sustainable
                            and reliable infrastructure development.

                        </p>

                        {/* Company tagline */}

                        <div className="mt-5 flex items-center
                            gap-2.5 text-sm font-medium
                            text-cyan-300">

                            <span className="relative flex
                                h-2.5 w-2.5 shrink-0">

                                <span className="absolute inline-flex
                                    h-full w-full rounded-full
                                    bg-cyan-400 opacity-60
                                    animate-ping
                                    motion-reduce:animate-none"
                                />

                                <span className="relative inline-flex
                                    rounded-full h-2.5 w-2.5
                                    bg-cyan-400"
                                />

                            </span>

                            Engineering a Better Tomorrow

                        </div>


                    </div>

                    {/* =============================
                        COLUMN 2 - QUICK LINKS
                    ============================= */}

                    <div className="footer-column min-w-0">

                        <FooterHeading>
                            Quick Links
                        </FooterHeading>

                        <nav aria-label="Footer quick links">

                            <ul className="space-y-1">

                                {quickLinks.map((link) => (

                                    <li key={link.path}>

                                        <FooterLink
                                            name={link.name}
                                            path={link.path}
                                        />

                                    </li>

                                ))}

                            </ul>

                        </nav>

                    </div>

                    {/* =============================
                        COLUMN 3 - SERVICES
                    ============================= */}

                    <div className="footer-column min-w-0">

                        <FooterHeading>
                            Our Services
                        </FooterHeading>

                        <nav aria-label="Footer services links">

                            <ul className="space-y-1">

                                {services.map((service) => (

                                    <li key={service.path}>

                                        <FooterLink
                                            name={service.name}
                                            path={service.path}
                                        />

                                    </li>

                                ))}

                            </ul>

                        </nav>

                    </div>

                    {/* =============================
                        COLUMN 4 - CONTACT
                    ============================= */}

                    <div className="footer-column min-w-0 col-span-2 xl:col-span-1">

                        <FooterHeading>
                            Contact Us
                        </FooterHeading>

                        <div className="space-y-5">

                            {/* Corporate Office */}

                            <div className="group flex
                                items-start gap-3">

                                <div className="shrink-0
                                    flex items-center justify-center
                                    w-10 h-10 rounded-xl
                                    bg-white/5 border border-white/10
                                    text-cyan-400
                                    group-hover:bg-blue-600
                                    group-hover:text-white
                                    group-hover:border-blue-500
                                    transition-all duration-300">

                                    <MapPin size={19} />

                                </div>

                                <div className="min-w-0">

                                    <h4 className="text-sm
                                        font-semibold text-white">

                                        Corporate Headquarters

                                    </h4>

                                    <p className="mt-1 text-sm
                                        leading-relaxed text-slate-300">

                                        Gurugram, Haryana,
                                        India

                                    </p>

                                </div>

                            </div>

                            {/* Company */}

                            <div className="group flex
                                items-start gap-3">

                                <div className="shrink-0
                                    flex items-center justify-center
                                    w-10 h-10 rounded-xl
                                    bg-white/5 border border-white/10
                                    text-cyan-400
                                    group-hover:bg-blue-600
                                    group-hover:text-white
                                    transition-all duration-300">

                                    <Building2 size={19} />

                                </div>

                                <div className="min-w-0">

                                    <h4 className="text-sm
                                        font-semibold text-white">

                                        OSICS Pvt. Ltd.

                                    </h4>

                                    <p className="mt-1 text-sm
                                        leading-relaxed text-slate-300">

                                        Infrastructure Engineering
                                        & Consultancy Services

                                    </p>

                                </div>

                            </div>

                        </div>

                        {/* Email and phone on the left, contact button on the right */}
                        <div className="mt-6">
                            <div className="flex flex-wrap items-center justify-start gap-x-10 gap-y-3">
                                <address className="shrink-0 w-fit max-w-[250px] not-italic space-y-3">
                                    {/* Direct email and phone contact */}

                                    <a
                                        href="mailto:info@osics.in"
                                        className="group flex items-center gap-2 w-fit max-w-full
                                    rounded-lg text-xs sm:text-sm text-slate-300
                                    hover:text-cyan-300 transition-colors duration-300
                                    focus-visible:outline-2 focus-visible:outline-cyan-400"
                                    >
                                        <span className="shrink-0 flex items-center justify-center
                                    w-8 h-8 rounded-full bg-blue-600 text-white
                                    group-hover:bg-cyan-500 group-hover:scale-110
                                    transition-all duration-300 motion-reduce:transform-none">
                                            <Mail size={19} aria-hidden="true" />
                                        </span>
                                        <span className="min-w-0 [overflow-wrap:anywhere] font-medium
                                    group-hover:underline underline-offset-4">
                                            info@osics.in
                                        </span>
                                    </a>

                                    <a
                                        href="tel:+911244283765"
                                        className="group flex items-center gap-2 w-fit max-w-full
                                    rounded-lg text-xs sm:text-sm text-slate-300
                                    hover:text-cyan-300 transition-colors duration-300
                                    focus-visible:outline-2 focus-visible:outline-cyan-400"
                                    >
                                        <span className="shrink-0 flex items-center justify-center
                                    w-8 h-8 rounded-full bg-blue-600 text-white
                                    group-hover:bg-cyan-500 group-hover:scale-110
                                    transition-all duration-300 motion-reduce:transform-none">
                                            <Phone size={19} aria-hidden="true" />
                                        </span>
                                        <span className="whitespace-nowrap font-medium
    group-hover:underline underline-offset-4">
                                            +91-124-4283765
                                        </span>
                                    </a>
                                </address>

                                <Link
                                    to="/contact"
                                    className="group relative isolate
                                overflow-hidden
                                inline-flex items-center
                                justify-center gap-1.5
                                shrink-0 whitespace-nowrap px-3 py-3
                                rounded-lg
                                bg-linear-to-r
                                from-blue-700 to-blue-500
                                text-xs font-semibold text-white
                                border border-blue-400/30
                                hover:shadow-[0_0_25px_rgba(37,99,235,0.4)]
                                hover:-translate-y-0.5
                                focus-visible:outline-2
                                focus-visible:outline-cyan-400
                                transition-all duration-300
                                motion-reduce:transform-none"
                                >

                                    <span
                                        aria-hidden="true"
                                        className="absolute inset-0
                                    -z-10 bg-linear-to-r
                                    from-transparent via-white/20
                                    to-transparent
                                    -translate-x-full
                                    group-hover:translate-x-full
                                    transition-transform duration-700
                                    motion-reduce:transition-none"
                                    />

                                    Get In Touch

                                    <ArrowUpRight
                                        size={17}
                                        className="group-hover:translate-x-0.5
                                    group-hover:-translate-y-0.5
                                    transition-transform duration-300
                                    motion-reduce:transform-none"
                                    />

                                </Link>
                            </div>
                        </div>

                    </div>

                </div>

            </div>

            {/* Centered social media row */}
            <nav aria-label="OSICS social media" className="mx-auto max-w-[1440px] px-5 pb-8 sm:pb-10">
                <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4">
                    <span className="text-lg sm:text-base font-semibold text-slate-200">Follow Us</span>
                    <ul className="flex flex-wrap items-center justify-center gap-2 sm:gap-3">
                        {socialLinks.map(({ name, icon: Icon, url }) => {
                            const classes = "inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-slate-200";
                            return (
                                <li key={name}>
                                    {url ? (
                                        <a href={url} target="_blank" rel="noopener noreferrer"
                                            aria-label={`Follow OSICS on ${name}`}
                                            className={`${classes} hover:bg-blue-600 hover:border-cyan-400 hover:text-white motion-safe:hover:-translate-y-1 transition-all duration-300 focus-visible:outline-2 focus-visible:outline-cyan-400`}>
                                            <Icon />
                                        </a>
                                    ) : (
                                        <span role="img" aria-label={`${name} profile not yet available`}
                                            title={`${name} profile not yet available`}
                                            className={`${classes} cursor-default hover:bg-blue-600 hover:border-cyan-400 hover:text-white motion-safe:hover:-translate-y-1 transition-all duration-300`}>
                                            <Icon />
                                        </span>
                                    )}
                                </li>
                            );
                        })}
                    </ul>
                </div>
            </nav>

            {/* =====================================
                GRADIENT DIVIDER
            ===================================== */}

            <div className="h-px w-full
                bg-linear-to-r
                from-transparent via-blue-400/30
                to-transparent"
            />

            {/* =====================================
                BOTTOM COPYRIGHT SECTION
            ===================================== */}

            <div className="footer-bottom
                bg-[#041321]/80">

                <div className="max-w-[1440px]
                    mx-auto px-5 sm:px-8 lg:px-16 2xl:px-24
                    py-5 flex flex-col md:flex-row
                    items-center justify-between
                    gap-4">

                    {/* Copyright */}

                    <p className="text-xs sm:text-sm
                        text-slate-400 text-center md:text-left">

                        © {new Date().getFullYear()}{" "}

                        <span className="font-medium
                            text-slate-200">

                            OSICS Pvt. Ltd.

                        </span>{" "}

                        All rights reserved.

                    </p>

                    {/* Back to Top */}

                    <button
                        type="button"
                        onClick={scrollToTop}
                        className="group flex items-center
                            gap-3 cursor-pointer
                            text-sm font-medium
                            text-slate-300
                            hover:text-cyan-300
                            focus-visible:outline-2
                            focus-visible:outline-cyan-400
                            rounded-lg
                            transition-colors duration-300"
                    >

                        Back to Top

                        <span className="flex items-center
                            justify-center w-10 h-10
                            rounded-lg
                            border border-blue-400/30
                            bg-blue-500/10
                            text-cyan-300
                            group-hover:bg-blue-600
                            group-hover:text-white
                            group-hover:border-blue-500
                            group-hover:-translate-y-1
                            transition-all duration-300
                            motion-reduce:transform-none">

                            <ArrowUp size={19} />

                        </span>

                    </button>

                </div>

            </div>

        </footer>

    );
};

export default Footer;