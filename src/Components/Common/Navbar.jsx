
import React, { useState, useEffect, useRef } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";

import {
    ChevronDown,
    Menu,
    X,
    ArrowUpRight,
} from "lucide-react";

import gsap from "gsap";
import { useGSAP } from "@gsap/react";

import { navLinks } from "../../Data/navLinks";
import logo from "../../assets/logo2.png";

gsap.registerPlugin(useGSAP);

const Navbar = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);
    const [activeDropdown, setActiveDropdown] = useState(null);
    const [desktopDropdown, setDesktopDropdown] = useState(null);
    const navbarRef = useRef(null);
    const gradientRef = useRef(null);
    const glowOneRef = useRef(null);
    const glowTwoRef = useRef(null);
    const bottomLineRef = useRef(null);
    const mobileRef = useRef(null);

    const location = useLocation();

    // Close mobile navigation
    const closeMobileMenu = () => {
        setMobileOpen(false);
        setActiveDropdown(null);
    };

    // Detect page scrolling
    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };

        handleScroll();

        window.addEventListener("scroll", handleScroll, {
            passive: true,
        });

        return () => {
            window.removeEventListener("scroll", handleScroll);
        };
    }, []);

    // Close mobile menu when route changes
    useEffect(() => {
        setMobileOpen(false);
        setActiveDropdown(null);
        setDesktopDropdown(null);
    }, [location.key]);

    // Close mobile menu on Escape
    useEffect(() => {
        const handleKeyDown = (e) => {
            if (e.key === "Escape") {
                closeMobileMenu();
                setDesktopDropdown(null);
            }
        };

        window.addEventListener("keydown", handleKeyDown);

        return () => {
            window.removeEventListener("keydown", handleKeyDown);
        };
    }, []);

    // Close mobile menu when switching to desktop
    useEffect(() => {
        const media = window.matchMedia("(min-width: 1280px)");

        const handleResize = (e) => {
            if (e.matches) {
                closeMobileMenu();
            }
        };

        media.addEventListener("change", handleResize);

        return () => {
            media.removeEventListener("change", handleResize);
        };
    }, []);

    // ==========================================
    // GSAP NAVBAR ANIMATIONS
    // ==========================================

    useGSAP(
        () => {
            const mm = gsap.matchMedia();

            mm.add(
                "(prefers-reduced-motion: no-preference)",
                () => {
                    const select = gsap.utils.selector(navbarRef);

                    // Navbar entrance animation
                    const tl = gsap.timeline();

                    tl.from(select(".nav-logo"), {
                        x: -35,
                        opacity: 0,
                        duration: 0.8,
                        ease: "power3.out",
                        clearProps: "transform,opacity",
                    })
                        .from(
                            select(".nav-item"),
                            {
                                y: -25,
                                opacity: 0,
                                duration: 0.7,
                                stagger: 0.09,
                                ease: "power3.out",
                                clearProps: "transform,opacity",
                            },
                            "-=0.5"
                        )
                        .from(
                            select(".mobile-toggle"),
                            {
                                scale: 0.7,
                                opacity: 0,
                                duration: 0.5,
                                ease: "back.out(1.7)",
                                clearProps: "transform,opacity",
                            },
                            "-=0.4"
                        );

                    // Animated gradient background
                    gsap.to(gradientRef.current, {
                        backgroundPosition: "100% 50%",
                        duration: 10,
                        repeat: -1,
                        yoyo: true,
                        ease: "sine.inOut",
                    });

                    // Floating background glow one
                    gsap.to(glowOneRef.current, {
                        x: 120,
                        y: 15,
                        scale: 1.2,
                        duration: 7,
                        repeat: -1,
                        yoyo: true,
                        ease: "sine.inOut",
                    });

                    // Floating background glow two
                    gsap.to(glowTwoRef.current, {
                        x: -100,
                        y: -20,
                        scale: 1.3,
                        duration: 9,
                        repeat: -1,
                        yoyo: true,
                        ease: "sine.inOut",
                    });

                    // Animated bottom gradient line
                    gsap.to(bottomLineRef.current, {
                        backgroundPosition: "300% 50%",
                        duration: 6,
                        repeat: -1,
                        ease: "none",
                    });
                }
            );

            return () => mm.revert();
        },
        { scope: navbarRef }
    );

    // Mobile menu entrance animation
    useGSAP(
        () => {
            if (
                mobileOpen &&
                !window.matchMedia(
                    "(prefers-reduced-motion: reduce)"
                ).matches
            ) {
                gsap.from(".mobile-nav-item", {
                    x: -25,
                    opacity: 0,
                    duration: 0.45,
                    stagger: 0.07,
                    ease: "power3.out",
                    clearProps: "transform,opacity",
                });
            }
        },
        {
            scope: mobileRef,
            dependencies: [mobileOpen],
            revertOnUpdate: true,
        }
    );

    return (
        <header
            ref={navbarRef}
            className="sticky top-0 z-50 w-full"
        >
            <nav
                aria-label="Main navigation"
                className={`relative isolate
          transition-all duration-500
          motion-reduce:transition-none
          ${isScrolled
                        ? "shadow-[0_8px_35px_rgba(18,52,83,0.20)]"
                        : "shadow-md"
                    }`}
            >
                {/* =====================================
            ANIMATED BACKGROUND
        ===================================== */}

                <div
                    aria-hidden="true"
                    className="absolute inset-0 -z-10
            overflow-hidden pointer-events-none"
                >
                    {/* Main Gradient */}
                    <div
                        ref={gradientRef}
                        className="absolute inset-0
              bg-[linear-gradient(115deg,#ffffff_0%,#dbeafe_20%,#93c5fd_45%,#7dd3fc_65%,#bfdbfe_85%,#ffffff_100%)]
              bg-size-[250%_250%]
              bg-position-[0%_50%]"
                    />

                    {/* Floating Blue Glow */}
                    <div
                        ref={glowOneRef}
                        className="absolute
              -top-24 left-[20%]
              w-72 h-48
              rounded-full
              bg-cyan-400/30
              blur-3xl"
                    />

                    {/* Floating Royal Blue Glow */}
                    <div
                        ref={glowTwoRef}
                        className="absolute
              -bottom-28 right-[5%]
              w-80 h-52
              rounded-full
              bg-blue-600/25
              blur-3xl"
                    />

                    {/* Engineering Grid Pattern */}
                    <div
                        className="absolute inset-0
              opacity-40
              bg-[linear-gradient(to_right,#1234530d_1px,transparent_1px),linear-gradient(to_bottom,#1234530d_1px,transparent_1px)]
              bg-size-[28px_28px]"
                    />

                    {/* Soft White Highlight */}
                    <div
                        className="absolute inset-0
              bg-linear-to-b
              from-white/30
              via-transparent
              to-transparent"
                    />

                    {/* Keep Logo Side White */}
                    <div
                        className="absolute inset-0
              bg-[linear-gradient(to_right,#ffffff_0%,#ffffff_20%,rgba(255,255,255,0.85)_27%,transparent_45%)]
              pointer-events-none"
                    />
                </div>

                {/* =====================================
            MAIN NAVBAR CONTAINER
        ===================================== */}

                <div
                    className={`relative z-20 mx-auto
            max-w-[1440px] w-full
            px-4 sm:px-6 lg:px-8 2xl:px-12
            flex items-center justify-between gap-4
            transition-[height] duration-500
            motion-reduce:transition-none
            ${isScrolled
                            ? "h-16 xl:h-20"
                            : "h-20 xl:h-24"
                        }`}
                >
                    {/* Logo */}
                    <Link
                        to="/"
                        onClick={closeMobileMenu}
                        className="nav-logo shrink-0 max-w-[70%]"
                    >
                        <img
                            src={logo}
                            alt="OSICS"
                            className="w-36 sm:w-44 lg:w-48 2xl:w-56
                max-w-full max-h-16
                object-contain
                transition-transform duration-500
                hover:scale-105
                motion-reduce:transform-none"
                        />
                    </Link>

                    {/* =====================================
              DESKTOP NAVIGATION
          ===================================== */}

                    <div
                        className="hidden xl:flex
              items-center shrink-0
              gap-4 2xl:gap-8"
                    >
                        {navLinks.map((item) => (
                            <div
                                key={item.name}
                                onMouseEnter={() => setDesktopDropdown(item.name)}
                                onMouseLeave={() =>
                                    setDesktopDropdown((current) =>
                                        current === item.name ? null : current
                                    )
                                }
                                onFocusCapture={(e) => {
                                    if (e.target.matches(":focus-visible")) {
                                        setDesktopDropdown(item.name);
                                    }
                                }}
                                onBlurCapture={(e) => {
                                    if (!e.currentTarget.contains(e.relatedTarget)) {
                                        setDesktopDropdown((current) =>
                                            current === item.name ? null : current
                                        );
                                    }
                                }}
                                className="relative nav-item shrink-0 group"
                                data-open={desktopDropdown === item.name}
                            >
                                <NavLink
                                    to={item.path}
                                    end={item.path === "/"}
                                    onClick={() => setDesktopDropdown(null)}
                                    className="relative flex items-center
                    gap-1.5 px-3 py-5
                    text-[15px] font-semibold
                    text-black whitespace-nowrap
                    rounded-lg
                    transition-all duration-300
                    hover:bg-white/40
                    focus-visible:outline-2
                    focus-visible:outline-[#123453]
                    motion-reduce:transition-none"
                                >
                                    {({ isActive }) => (
                                        <>
                                            {/* Animated Navigation Text */}
                                            <span
                                                className="inline-block
                          transition-transform
                          duration-300 ease-out
                          group-data-[open=true]:-translate-y-1
                          motion-reduce:transform-none"
                                            >
                                                {item.name}
                                            </span>

                                            {/* Dropdown Arrow */}
                                            {item.children?.length > 0 && (
                                                <ChevronDown
                                                    size={15}
                                                    className="transition-transform
                            duration-500
                            group-data-[open=true]:rotate-180
                            motion-reduce:transition-none"
                                                />
                                            )}

                                            {/* Animated Gradient Underline */}
                                            <span
                                                className={`absolute bottom-2
                          left-1/2 -translate-x-1/2
                          h-[3px] rounded-full
                          bg-linear-to-r
                          from-[#123453]
                          via-blue-600
                          to-cyan-400
                          transition-all duration-500
                          group-data-[open=true]:w-[85%]
                          group-data-[open=true]:shadow-[0_0_12px_rgba(37,99,235,0.6)]
                          motion-reduce:transition-none
                          ${isActive
                                                        ? "w-[85%]"
                                                        : "w-0"
                                                    }`}
                                            />
                                        </>
                                    )}
                                </NavLink>

                                {/* =====================================
                    DESKTOP DROPDOWN
                ===================================== */}

                                {item.children?.length > 0 && (
                                    <div
                                        inert={desktopDropdown !== item.name}
                                        className="absolute top-full left-0
                      z-50 min-w-64
                      overflow-hidden
                      rounded-b-xl rounded-tr-xl
                      border border-white/70
                      border-t-[3px] border-t-blue-600
                      bg-linear-to-br
                      from-white/95
                      via-blue-50/95
                      to-blue-100/95
                      backdrop-blur-xl
                      shadow-[0_15px_40px_rgba(18,52,83,0.18)]
                      opacity-0 invisible pointer-events-none
                      group-data-[open=true]:pointer-events-auto
                      group-data-[open=true]:opacity-100
                      group-data-[open=true]:visible
                      transition-opacity duration-300
                      ease-out
                      motion-reduce:transition-none"
                                    >
                                        {item.children.map((child, index) => (
                                            <Link
                                                key={child.path}
                                                to={child.path}
                                                onClick={() => setDesktopDropdown(null)}
                                                style={{
                                                    transitionDelay: `${index * 35}ms`,
                                                }}
                                                className="group/sub relative
                          flex items-center
                          justify-between gap-4
                          px-5 py-4
                          text-sm font-medium text-black
                          border-b border-blue-900/5
                          last:border-b-0
                          opacity-0 translate-y-2
                          group-data-[open=true]:opacity-100
                          group-data-[open=true]:translate-y-0
                          hover:bg-blue-200/50
                          focus-visible:bg-blue-200/50
                          transition-all duration-300
                          motion-reduce:transition-none"
                                            >
                                                {/* Animated Left Border */}
                                                <span
                                                    className="absolute
                            left-0 top-0 bottom-0
                            w-[3px]
                            bg-linear-to-b
                            from-[#123453]
                            to-cyan-400
                            scale-y-0
                            group-hover/sub:scale-y-100
                            transition-transform duration-300"
                                                />

                                                {/* Dropdown Text */}
                                                <span
                                                    className="transition-transform
                            duration-300
                            group-hover/sub:translate-x-2
                            motion-reduce:transform-none"
                                                >
                                                    {child.name}
                                                </span>

                                                {/* Dropdown Arrow */}
                                                <ArrowUpRight
                                                    size={16}
                                                    className="shrink-0
                            text-[#123453]
                            opacity-0 -translate-x-2
                            group-hover/sub:opacity-100
                            group-hover/sub:translate-x-0
                            group-focus-within/sub:opacity-100
                            transition-all duration-300"
                                                />
                                            </Link>
                                        ))}
                                    </div>
                                )}
                            </div>
                        ))}

                        {/* =====================================
                CORRECTED DESKTOP CONTACT BUTTON
            ===================================== */}

                        <Link
                            to="/contact"
                            className="group relative isolate
                z-10 shrink-0
                visible opacity-100
                overflow-hidden
                inline-flex items-center
                justify-center gap-2
                min-w-[140px]
                rounded-lg px-6 py-3.5
                text-sm font-semibold text-white
                whitespace-nowrap
                bg-[#123453]
                bg-linear-to-r
                from-[#123453]
                via-blue-800
                to-blue-600
                shadow-[0_4px_15px_rgba(18,52,83,0.25)]
                hover:shadow-[0_8px_25px_rgba(37,99,235,0.45)]
                hover:-translate-y-1
                active:scale-95
                transition-all duration-300
                focus-visible:outline-2
                focus-visible:outline-offset-4
                focus-visible:outline-[#123453]
                motion-reduce:transition-none
                motion-reduce:transform-none"
                        >
                            {/* Sliding Background */}
                            <span
                                aria-hidden="true"
                                className="absolute inset-0 -z-10
                  bg-linear-to-r
                  from-[#0b253c]
                  to-[#123453]
                  translate-y-full
                  group-hover:translate-y-0
                  transition-transform duration-500
                  ease-out
                  pointer-events-none"
                            />

                            {/* Moving Shine Effect */}
                            <span
                                aria-hidden="true"
                                className="absolute top-0
                  -left-full w-[60%] h-full
                  bg-linear-to-r
                  from-transparent
                  via-white/40
                  to-transparent
                  -skew-x-25
                  group-hover:left-[150%]
                  transition-all duration-700
                  ease-out
                  pointer-events-none"
                            />

                            <span className="relative z-10 text-white">
                                Contact Us
                            </span>

                            <ArrowUpRight
                                size={18}
                                className="relative z-10 shrink-0
                  text-white
                  transition-transform duration-300
                  group-hover:translate-x-1
                  group-hover:-translate-y-1"
                            />
                        </Link>
                    </div>

                    {/* =====================================
              MOBILE HAMBURGER BUTTON
          ===================================== */}

                    <button
                        type="button"
                        onClick={() =>
                            setMobileOpen((prev) => !prev)
                        }
                        aria-label={
                            mobileOpen
                                ? "Close navigation"
                                : "Open navigation"
                        }
                        aria-expanded={mobileOpen}
                        aria-controls="mobile-navigation"
                        className="mobile-toggle xl:hidden
              relative flex items-center
              justify-center
              w-11 h-11 shrink-0
              rounded-xl
              bg-white/50 backdrop-blur-md
              border border-white/80
              text-[#123453]
              shadow-sm
              hover:bg-white/80
              hover:shadow-lg
              active:scale-95
              transition-all duration-300"
                    >
                        <Menu
                            size={26}
                            className={`absolute
                transition-all duration-300
                ${mobileOpen
                                    ? "rotate-90 opacity-0 scale-50"
                                    : "rotate-0 opacity-100 scale-100"
                                }`}
                        />

                        <X
                            size={26}
                            className={`absolute
                transition-all duration-300
                ${mobileOpen
                                    ? "rotate-0 opacity-100 scale-100"
                                    : "-rotate-90 opacity-0 scale-50"
                                }`}
                        />
                    </button>
                </div>

                {/* =====================================
            MOBILE NAVIGATION
        ===================================== */}

                <div
                    ref={mobileRef}
                    id="mobile-navigation"
                    inert={!mobileOpen}
                    className={`relative xl:hidden grid
            bg-linear-to-br
            from-white/95
            via-blue-100/95
            to-sky-200/95
            backdrop-blur-xl
            transition-[grid-template-rows,opacity]
            duration-500 ease-in-out
            motion-reduce:transition-none
            ${mobileOpen
                            ? "grid-rows-[1fr] opacity-100"
                            : "grid-rows-[0fr] opacity-0"
                        }`}
                >
                    <div className="overflow-hidden min-h-0">
                        <div
                            className="px-5 sm:px-8 py-4
                max-h-[70dvh]
                overflow-y-auto
                overscroll-contain
                border-t border-blue-900/10"
                        >
                            {navLinks.map((item) => (
                                <div
                                    key={item.name}
                                    className="mobile-nav-item
                    border-b border-blue-900/10"
                                >
                                    <div
                                        className="flex items-center
                      justify-between"
                                    >
                                        <NavLink
                                            to={item.path}
                                            end={item.path === "/"}
                                            onClick={closeMobileMenu}
                                            className={({ isActive }) =>
                                                `relative flex-1 py-4
                          text-black font-semibold
                          transition-transform duration-300
                          hover:translate-x-2
                          ${isActive
                                                    ? "font-bold"
                                                    : ""
                                                }`
                                            }
                                        >
                                            {item.name}
                                        </NavLink>

                                        {/* Mobile Dropdown Button */}
                                        {item.children?.length > 0 && (
                                            <button
                                                type="button"
                                                aria-label={`Toggle ${item.name} submenu`}
                                                aria-expanded={
                                                    activeDropdown === item.name
                                                }
                                                onClick={() =>
                                                    setActiveDropdown((prev) =>
                                                        prev === item.name
                                                            ? null
                                                            : item.name
                                                    )
                                                }
                                                className="w-11 h-11
                          flex items-center justify-center
                          rounded-lg text-[#123453]
                          hover:bg-white/60
                          transition-colors duration-300"
                                            >
                                                <ChevronDown
                                                    size={20}
                                                    className={`transition-transform
                            duration-500
                            ${activeDropdown === item.name
                                                            ? "rotate-180"
                                                            : ""
                                                        }`}
                                                />
                                            </button>
                                        )}
                                    </div>

                                    {/* =====================================
                      MOBILE DROPDOWN
                  ===================================== */}

                                    {item.children?.length > 0 && (
                                        <div
                                            inert={
                                                activeDropdown !== item.name
                                            }
                                            className={`grid
                        transition-[grid-template-rows,opacity]
                        duration-400 ease-in-out
                        motion-reduce:transition-none
                        ${activeDropdown === item.name
                                                    ? "grid-rows-[1fr] opacity-100"
                                                    : "grid-rows-[0fr] opacity-0"
                                                }`}
                                        >
                                            <div className="overflow-hidden min-h-0">
                                                <div
                                                    className="pl-4 ml-2 mb-4
                            border-l-2 border-blue-500/40"
                                                >
                                                    {item.children.map((child) => (
                                                        <Link
                                                            key={child.path}
                                                            to={child.path}
                                                            onClick={closeMobileMenu}
                                                            className="group flex
                                items-center
                                justify-between gap-3
                                px-2 py-3
                                rounded-lg
                                text-sm font-medium
                                text-black
                                hover:bg-white/60
                                transition-all duration-300"
                                                        >
                                                            <span
                                                                className="transition-transform
                                  duration-300
                                  group-hover:translate-x-1"
                                                            >
                                                                {child.name}
                                                            </span>

                                                            <ArrowUpRight
                                                                size={15}
                                                                className="shrink-0
                                  text-[#123453]
                                  transition-transform
                                  duration-300
                                  group-hover:-translate-y-1
                                  group-hover:translate-x-1"
                                                            />
                                                        </Link>
                                                    ))}
                                                </div>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            ))}

                            {/* =====================================
                  MOBILE CONTACT BUTTON
              ===================================== */}

                            <Link
                                to="/contact"
                                onClick={closeMobileMenu}
                                className="group relative isolate
                  visible opacity-100
                  overflow-hidden
                  flex items-center justify-center gap-2
                  mt-6 py-4 rounded-lg
                  bg-[#123453]
                  bg-linear-to-r
                  from-[#123453]
                  via-blue-800
                  to-blue-600
                  text-white font-semibold
                  shadow-lg
                  active:scale-[0.98]
                  transition-all duration-300"
                            >
                                {/* Button Shine */}
                                <span
                                    aria-hidden="true"
                                    className="absolute top-0
                    -left-full w-[60%] h-full
                    bg-linear-to-r
                    from-transparent
                    via-white/40
                    to-transparent
                    -skew-x-25
                    group-hover:left-[150%]
                    transition-all duration-700
                    pointer-events-none"
                                />

                                <span className="relative z-10 text-white">
                                    Contact Us
                                </span>

                                <ArrowUpRight
                                    size={18}
                                    className="relative z-10 shrink-0
                    text-white"
                                />
                            </Link>
                        </div>
                    </div>
                </div>

                {/* =====================================
            ANIMATED BOTTOM GRADIENT LINE
        ===================================== */}

                <div
                    ref={bottomLineRef}
                    aria-hidden="true"
                    className="h-[3px] w-full
            bg-[linear-gradient(90deg,#123453,#2563eb,#38bdf8,#93c5fd,#123453)]
            bg-size-[300%_100%]
            bg-position-[0%_50%]"
                />
            </nav>
        </header>
    );
};

export default Navbar;
