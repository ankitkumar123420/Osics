import React, { useState, useEffect, useRef } from "react";
import { Link, NavLink } from "react-router-dom";
import {
  ChevronDown,
  Menu,
  X,
  Mail,
  Phone,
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

  const navbarRef = useRef(null);

  // Detect page scrolling
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // Navbar entrance animation
  useGSAP(
    () => {
      gsap.from(".nav-item", {
        y: -15,
        opacity: 0,
        duration: 0.6,
        stagger: 0.1,
        ease: "power3.out",
      });
    },
    { scope: navbarRef }
  );

  return (
    <header
      ref={navbarRef}
      className="sticky top-0 z-50 w-full"
    >
       
      <nav
        aria-label="Main navigation"
        className={`bg-white transition-all duration-300 ${
          isScrolled ? "shadow-lg" : "shadow-sm"
        }`}
      >
        <div
          className={`max-w-7xl mx-auto px-6 flex
          items-center justify-between transition-all
          duration-300 ${
            isScrolled ? "h-18" : "h-24"
          }`}
        >
          {/* Logo */}
          <Link to="/" className="shrink-0">
            <img
              src={logo}
              alt="OSICS"
              className="w-36 object-contain"
            />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((item) => (
              <div
                key={item.name}
                className="relative group nav-item"
              >
                <NavLink
                  to={item.path}
                  end={item.path === "/"}
                  className={({ isActive }) =>
                    `relative flex items-center gap-1
                    py-3 text-sm font-medium
                    transition-colors ${
                      isActive
                        ? "text-blue-700"
                        : "text-slate-800 hover:text-blue-700"
                    }`
                  }
                >
                  {item.name}

                  {item.children && (
                    <ChevronDown
                      size={15}
                      className="transition-transform
                      duration-300 group-hover:rotate-180"
                    />
                  )}

                  {/* Animated Underline */}
                  <span
                    className="absolute bottom-1 left-0
                    w-0 h-0.5 bg-blue-700
                    transition-all duration-300
                    group-hover:w-full"
                  />
                </NavLink>

                {/* Dropdown Menu */}
                {item.children && (
                  <div
                    className="absolute top-full left-0
                    min-w-60 bg-white shadow-xl
                    border-t-2 border-blue-700
                    opacity-0 invisible translate-y-3
                    group-hover:opacity-100
                    group-hover:visible
                    group-hover:translate-y-0
                    group-focus-within:opacity-100
                    group-focus-within:visible
                    group-focus-within:translate-y-0
                    transition-all duration-300"
                  >
                    {item.children.map((child) => (
                      <Link
                        key={child.path}
                        to={child.path}
                        className="block px-5 py-3
                        text-sm text-slate-700
                        hover:bg-slate-100
                        hover:text-blue-700
                        transition-colors duration-200"
                      >
                        {child.name}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}

            {/* Contact Button */}
            <Link
              to="/contact"
              className="nav-item bg-[#123453]
              text-white px-6 py-3 text-sm font-medium
              hover:bg-blue-800 transition-colors
              duration-300"
            >
              Contact Us
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle navigation"
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            className="lg:hidden text-[#123453]"
          >
            {mobileOpen ? (
              <X size={28} />
            ) : (
              <Menu size={28} />
            )}
          </button>
        </div>

        {/* Mobile Navigation */}
        <div
          id="mobile-navigation"
          inert={!mobileOpen}
          className={`lg:hidden bg-white overflow-hidden
          transition-all duration-500 ${
            mobileOpen
              ? "max-h-[70dvh] overflow-y-auto border-t border-gray-200"
              : "max-h-0"
          }`}
        >
          <div className="px-6 py-4">
            {navLinks.map((item) => (
              <div
                key={item.name}
                className="border-b border-gray-100"
              >
                <div className="flex justify-between items-center">
                  <Link
                    to={item.path}
                    onClick={() => setMobileOpen(false)}
                    className="py-4 text-slate-800 font-medium"
                  >
                    {item.name}
                  </Link>

                  {item.children && (
                    <button
                      type="button"
                      aria-label={`Expand ${item.name}`}
                      aria-expanded={activeDropdown === item.name}
                      onClick={() =>
                        setActiveDropdown(
                          activeDropdown === item.name
                            ? null
                            : item.name
                        )
                      }
                    >
                      <ChevronDown
                        size={18}
                        className={`transition-transform
                        duration-300 ${
                          activeDropdown === item.name
                            ? "rotate-180"
                            : ""
                        }`}
                      />
                    </button>
                  )}
                </div>

                {item.children &&
                  activeDropdown === item.name && (
                    <div className="pl-4 pb-3">
                      {item.children.map((child) => (
                        <Link
                          key={child.path}
                          to={child.path}
                          onClick={() => setMobileOpen(false)}
                          className="block py-2 text-sm
                          text-slate-600 hover:text-blue-700"
                        >
                          {child.name}
                        </Link>
                      ))}
                    </div>
                  )}
              </div>
            ))}

            <Link
              to="/contact"
              onClick={() => setMobileOpen(false)}
              className="block mt-5 bg-[#123453]
              text-white text-center py-3"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;