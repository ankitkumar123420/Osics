// this will show all the important insights of each sector
import { useRef, useEffect } from "react";
import { Link, NavLink, useParams } from "react-router-dom";

import {
  ArrowUpRight,
  ArrowRight,
  ArrowLeft,
  ChevronRight,
  CircleCheck,
  Building2,
  DraftingCompass,
  Home,
} from "lucide-react";

import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import SEO from "../Components/Common/SEO";
import PrimaryButton from "../Components/UI/PrimaryButton";
import { sectorsData } from "../Data/sectorsData";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const SectorDetails = () => {
  const { slug } = useParams();
  const pageRef = useRef(null);

  const sector = sectorsData.find((item) => item.slug === slug);

  const currentIndex = sectorsData.findIndex((item) => item.slug === slug);

  const previousSector =
    currentIndex > 0 ? sectorsData[currentIndex - 1] : null;

  const nextSector =
    currentIndex >= 0 && currentIndex < sectorsData.length - 1
      ? sectorsData[currentIndex + 1]
      : null;

  // Scroll to top on sector change
  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "instant",
    });
  }, [slug]);

  // GSAP animations
  useGSAP(
    () => {
      if (!sector) return;

      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // Cinematic hero image zoom
        gsap.fromTo(
          ".sector-hero-image",
          { scale: 1.12 },
          {
            scale: 1,
            duration: 5,
            ease: "power2.out",
          },
        );

        // Hero content animation
        gsap.from(".hero-reveal", {
          y: 25,
          opacity: 0.5,
          duration: 0.8,
          stagger: 0.12,
          ease: "power3.out",
        });

        // Overview image animation
        gsap.from(".detail-image", {
          y: 30,
          opacity: 0.5,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".detail-image",
            start: "top 90%",
            once: true,
          },
        });

        // Overview content animation
        gsap.from(".detail-content", {
          y: 25,
          opacity: 0.5,
          duration: 0.8,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".overview-section",
            start: "top 85%",
            once: true,
          },
        });

        // Gradient line animation
        gsap.from(".gradient-line", {
          scaleX: 0,
          transformOrigin: "left",
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".overview-section",
            start: "top 85%",
            once: true,
          },
        });

        // Expertise cards animation
        gsap.from(".expertise-item", {
          y: 20,
          opacity: 0.5,
          duration: 0.6,
          stagger: 0.08,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".expertise-section",
            start: "top 85%",
            once: true,
          },
        });

        // Sidebar animation
        gsap.from(".sidebar-reveal", {
          y: 25,
          opacity: 0.5,
          duration: 0.7,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".sector-sidebar",
            start: "top 90%",
            once: true,
          },
        });
      });

      return () => mm.revert();
    },
    {
      scope: pageRef,
      dependencies: [slug],
      revertOnUpdate: true,
    },
  );

  // Invalid sector URL
  if (!sector) {
    return (
      <>
        <SEO
          title="Sector Not Found | OSICS"
          description="The requested sector could not be found."
          path={`/sectors/${slug}`}
          noIndex
        />

        <section className="flex min-h-[60vh] flex-col items-center justify-center px-6 text-center">
          <h1 className="text-4xl font-bold text-[#15334c]">
            Sector Not Found
          </h1>

          <p className="mt-4 text-slate-600">
            The infrastructure sector you are looking for is currently
            unavailable.
          </p>

          <PrimaryButton
            text="Explore Our Sectors"
            to="/sectors"
            className="mt-6"
          />
        </section>
      </>
    );
  }

  const pageUrl = `https://osics.in/sectors/${sector.slug}`;

  // SEO structured data
  const structuredData = {
    "@context": "https://schema.org",

    "@graph": [
      {
        "@type": "Service",
        "@id": `${pageUrl}#service`,

        name: `${sector.title} Consultancy`,
        description: sector.description,
        serviceType: sector.category,
        url: pageUrl,

        provider: {
          "@type": "Organization",
          "@id": "https://osics.in/#organization",
          name: "Open Solutions Infrastructure Consultancy Services Pvt. Ltd.",
          url: "https://osics.in/",
        },
      },

      {
        "@type": "BreadcrumbList",

        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: "https://osics.in/",
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Our Sectors",
            item: "https://osics.in/sectors",
          },
          {
            "@type": "ListItem",
            position: 3,
            name: sector.title,
            item: pageUrl,
          },
        ],
      },
    ],
  };

  return (
    <>
      {/* ================= SEO METADATA ================= */}

      <SEO
        title={sector.seo.title}
        description={sector.seo.description}
        path={`/sectors/${sector.slug}`}
        image={sector.image}
        structuredData={structuredData}
      />

      <div ref={pageRef}>
        {/* ================= HERO SECTION ================= */}

        <section
          aria-labelledby="sector-title"
          className="relative isolate flex min-h-[300px] items-center justify-center overflow-hidden bg-[#15334c] md:min-h-[380px]"
        >
          {/* Hero Background Image */}
          <img
            src={sector.image}
            alt={sector.alt}
            loading="eager"
            fetchPriority="high"
            className="sector-hero-image absolute inset-0 -z-20 h-full w-full object-cover"
          />

          {/* Dark Overlay */}
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-10 bg-[#071b2d]/65"
          />

          {/* Subtle Gradient Overlay */}
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-10 bg-linear-to-t from-[#071b2d]/40 to-transparent"
          />

          {/* Hero Content */}
          <div className="mx-auto w-full max-w-5xl px-6 py-14 text-center">
            {/* Main Heading */}
            <h1
              id="sector-title"
              className="hero-reveal text-4xl font-bold leading-tight tracking-tight text-white md:text-5xl lg:text-6xl"
            >
              {sector.title}
            </h1>

            {/* Sector Tagline */}
            <p className="hero-reveal mx-auto mt-5 max-w-3xl text-base font-semibold leading-relaxed text-white md:text-xl">
              {sector.tagline}
            </p>

            {/* Breadcrumb Navigation */}
            <nav aria-label="Breadcrumb" className="hero-reveal mt-8">
              <ol className="flex flex-wrap items-center justify-center gap-3 text-sm font-semibold md:text-base">
                <li>
                  <Link
                    to="/"
                    className="group flex items-center gap-2 text-white transition-colors duration-300 hover:text-cyan-300"
                  >
                    <Home
                      size={20}
                      aria-hidden="true"
                      className="text-cyan-300 transition-colors duration-300 group-hover:text-cyan-300"
                    />
                    Home
                  </Link>
                </li>

                <li aria-hidden="true">
                  <ChevronRight size={17} className="text-white/70" />
                </li>

                <li>
                  <Link
                    to="/sectors"
                    className="text-white transition-colors duration-300 hover:text-cyan-300"
                  >
                    Our Sectors
                  </Link>
                </li>

                <li aria-hidden="true">
                  <ChevronRight size={17} className="text-white/70" />
                </li>

                <li aria-current="page" className="text-cyan-300">
                  {sector.title}
                </li>
              </ol>
            </nav>
          </div>

          {/* Gradient Bottom Border */}
          <div
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 h-1 bg-linear-to-r from-cyan-400 via-blue-500 to-[#15334c]"
          />
        </section>

        {/* ================= MAIN CONTENT ================= */}

        <section className="relative overflow-hidden bg-linear-to-br from-white via-white to-blue-50/60 py-12 lg:py-20">
          {/* Decorative Background */}
          <DraftingCompass
            size={420}
            strokeWidth={0.4}
            aria-hidden="true"
            className="pointer-events-none absolute -right-32 top-20 text-blue-900/3"
          />

          <div className="relative mx-auto grid max-w-7xl items-start gap-10 px-5 sm:px-8 lg:grid-cols-[340px_minmax(0,1fr)] lg:gap-14 lg:px-10">
            {/* ================= LEFT SIDEBAR ================= */}

            <aside
              aria-label="Sector navigation"
              className="sector-sidebar order-2 space-y-7 lg:order-1"
            >
              {/* Sector Photograph */}
              <figure className="detail-image relative">
                {/* Decorative Border */}
                <div
                  aria-hidden="true"
                  className="absolute -bottom-2 -left-2 top-4 right-4 rounded-3xl border border-cyan-200"
                />

                <div className="group relative overflow-hidden rounded-2xl bg-slate-100 shadow-md">
                  {/* Image */}
                  <div className="aspect-[4/4] overflow-hidden">
                    <img
                      src={sector.detailImage || sector.image}
                      alt={sector.detailAlt || sector.alt}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-1000 ease-out group-hover:scale-110 motion-reduce:transition-none motion-reduce:transform-none"
                    />
                  </div>

                  {/* Image Overlay */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-linear-to-t from-[#071b2d]/75 via-transparent to-transparent"
                  />

                  {/* Decorative Icon */}
                  <div
                    aria-hidden="true"
                    className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full border border-white/30 bg-white/15 text-white backdrop-blur-sm transition-transform duration-300 group-hover:rotate-12 motion-reduce:transform-none"
                  >
                    <ArrowUpRight size={21} />
                  </div>

                  {/* Image Caption */}
                  <figcaption className="absolute inset-x-0 bottom-0 p-5 text-white">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-cyan-200">
                      OSICS Group
                    </p>

                    <p className="mt-2 text-xl font-bold">{sector.category}</p>

                    <div
                      aria-hidden="true"
                      className="mt-3 h-[3px] w-12 rounded-full bg-linear-to-r from-blue-400 to-cyan-300"
                    />
                  </figcaption>
                </div>
              </figure>

              {/* ================= SECTOR NAVIGATION ================= */}

              <nav
                aria-label="Explore infrastructure sectors"
                className="sidebar-reveal overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm"
              >
                {/* Navigation Heading */}
                <div className="border-b border-slate-200 px-5 py-5">
                  <div className="flex items-center gap-3">
                    <Building2
                      size={23}
                      aria-hidden="true"
                      className="text-cyan-300"
                    />

                    <h2 className="text-xl font-bold text-[#15334c]">
                      Our Sectors
                    </h2>
                  </div>

                  <div
                    aria-hidden="true"
                    className="mt-3 h-[3px] w-12 rounded-full bg-linear-to-r from-blue-600 via-[#0788bd] to-[#15334c]"
                  />
                </div>

                {/* All Sectors */}
                <ul className="space-y-2 p-3">
                  {sectorsData.map((item) => (
                    <li key={item.id}>
                      <NavLink
                        to={`/sectors/${item.slug}`}
                        end
                        className={({ isActive }) =>
                          `group flex items-center justify-between gap-3 rounded-lg border px-4 py-3.5 text-sm font-medium transition-all duration-300 focus-visible:outline-2 focus-visible:outline-blue-600 ${
                            isActive
                              ? "border-transparent bg-linear-to-r from-[#123453] via-blue-800 to-blue-600 text-white shadow-md hover:text-white"
                              : "border-slate-100 bg-[#15334c] text-white hover:border-blue-500 hover:bg-blue-900 hover:text-white"
                          }`
                        }
                      >
                        <span>{item.title}</span>

                        <ChevronRight
                          size={17}
                          aria-hidden="true"
                          className="shrink-0 transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transform-none"
                        />
                      </NavLink>
                    </li>
                  ))}
                </ul>
              </nav>

              {/* ================= SIDEBAR CONTACT ================= */}

              <div className="sidebar-reveal relative overflow-hidden rounded-2xl border border-blue-100 bg-linear-to-br from-white to-blue-50 p-6 shadow-sm">
                <DraftingCompass
                  size={180}
                  strokeWidth={0.5}
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-10 -right-10 text-blue-900/5"
                />

                <div className="relative">
                  <div className="flex items-center gap-3">
                    <span
                      aria-hidden="true"
                      className="h-[3px] w-8 rounded-full bg-linear-to-r from-blue-600 to-[#15334c]"
                    />

                    <span className="text-xs font-semibold uppercase tracking-widest text-blue-700">
                      Work With Us
                    </span>
                  </div>

                  <h2 className="mt-4 text-2xl font-bold leading-tight text-[#15334c]">
                    Have a Project in Mind?
                  </h2>

                  <p className="mt-3 text-sm leading-7 text-slate-600">
                    Connect with our engineering consultancy team to discuss
                    your project requirements.
                  </p>

                  {/* Reusable Primary Button */}
                  <PrimaryButton
                    text="Contact Us"
                    to="/contact"
                    className="mt-6"
                    fullWidth
                  />
                </div>
              </div>
            </aside>

            {/* ================= RIGHT CONTENT ================= */}

            <article className="order-1 min-w-0 lg:order-2">
              {/* ================= SECTOR OVERVIEW ================= */}

              <section
                aria-labelledby="overview-heading"
                className="overview-section"
              >
                {/* Section Label */}
                <div className="detail-content mb-5 flex items-center gap-3">
                  <span
                    aria-hidden="true"
                    className="gradient-line h-[3px] w-14 rounded-full bg-linear-to-r from-blue-600 via-[#0788bd] to-[#15334c]"
                  />

                  <span className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-700 md:text-sm">
                    Sector Overview
                  </span>
                </div>

                {/* Main Overview Heading */}
                <h2
                  id="overview-heading"
                  className="detail-content text-3xl font-bold leading-tight tracking-tight text-[#15334c] md:text-4xl lg:text-[42px]"
                >
                  {sector.title}
                </h2>

                {/* Gradient Tagline */}
                <p className="detail-content mt-3 bg-linear-to-r from-blue-700 via-blue-600 to-cyan-600 bg-clip-text text-xl font-bold leading-snug text-transparent md:text-2xl">
                  {sector.tagline}
                </p>

                {/* Short Introduction */}
                <div className="detail-content relative mt-7 overflow-hidden rounded-r-xl border border-blue-100 bg-linear-to-r from-blue-50 to-cyan-50/40">
                  <div
                    aria-hidden="true"
                    className="absolute inset-y-0 left-0 w-1 bg-linear-to-b from-blue-600 to-cyan-500"
                  />

                  <p className="py-5 pl-6 pr-5 text-base font-semibold leading-7 text-[#15334c] md:text-lg">
                    {sector.description}
                  </p>
                </div>

                {/* Complete Overview Paragraphs */}
                <div className="mt-7 space-y-5">
                  {sector.overview.map((paragraph, index) => (
                    <p
                      key={index}
                      className="detail-content text-[15px] leading-[1.95] text-slate-600 md:text-[16px]"
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>
              </section>

              {/* ================= AREAS OF EXPERTISE ================= */}

              <section
                aria-labelledby="expertise-heading"
                className="expertise-section mt-10 border-t border-slate-200 pt-8"
              >
                {/* Expertise Heading */}
                <div className="mb-6 flex items-center gap-2">
                  <Building2
                    size={27}
                    strokeWidth={2}
                    aria-hidden="true"
                    className="shrink-0 text-blue-600"
                  />

                  <h2
                    id="expertise-heading"
                    className="text-xl font-bold text-[#15334c] md:text-2xl"
                  >
                    Our Areas of Expertise
                  </h2>
                </div>

                {/* Expertise Cards */}
                <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4">
                  {sector.expertise.map((service) => (
                    <li
                      key={service}
                      className="
        expertise-item group
        relative flex min-h-[68px]
        items-center gap-3
        overflow-hidden rounded-xl
        border border-blue-200
        bg-linear-to-br from-blue-50 to-sky-100
        px-4 py-4
        shadow-sm
        transition-all duration-300
        hover:-translate-y-1
        hover:border-blue-400
        hover:shadow-[0_6px_18px_rgba(37,99,235,0.18)]
        motion-reduce:transition-none
        motion-reduce:transform-none
      "
                    >
                      {/* Animated Hover Background */}
                      <span
                        aria-hidden="true"
                        className="
          pointer-events-none absolute inset-0
          bg-linear-to-r from-blue-100 to-sky-200
          opacity-0 transition-opacity duration-300
          group-hover:opacity-100
          motion-reduce:transition-none
        "
                      />

                      {/* Check Icon */}
                      <CircleCheck
                        size={24}
                        strokeWidth={2.3}
                        aria-hidden="true"
                        className="
          relative z-10 shrink-0 text-blue-700
          transition-all duration-300
          group-hover:scale-110
          group-hover:text-cyan-700
          motion-reduce:transform-none
          motion-reduce:transition-none
        "
                      />

                      {/* Expertise Text */}
                      <span
                        className="
          relative z-10
          text-sm font-semibold leading-relaxed
          text-[#15334c] md:text-[15px]
          transition-colors duration-300
          group-hover:text-blue-800
        "
                      >
                        {service}
                      </span>
                    </li>
                  ))}
                </ul>
              </section>

              {/* ================= PREVIOUS / NEXT SECTOR ================= */}

              <nav
                aria-label="Adjacent sectors"
                className="mt-12 grid grid-cols-1 gap-4 border-t border-slate-200 pt-8 sm:grid-cols-2"
              >
                {/* Previous Sector */}
                {previousSector && (
                  <Link
                    to={`/sectors/${previousSector.slug}`}
                    className="
                      group flex items-center gap-4
                      rounded-xl border border-transparent
                      bg-linear-to-r from-[#123453] to-blue-800
                      p-5 text-white shadow-sm
                      transition-all duration-300
                      hover:-translate-y-1
                      hover:text-white
                      hover:shadow-md
                      motion-reduce:transform-none
                      motion-reduce:transition-none
                    "
                  >
                    <ArrowLeft
                      size={23}
                      aria-hidden="true"
                      className="shrink-0 transition-transform duration-300 group-hover:-translate-x-1 motion-reduce:transform-none"
                    />

                    <div>
                      <p className="text-[10px] font-medium uppercase tracking-wider text-sky-200">
                        Previous Sector
                      </p>

                      <p className="mt-2 text-sm font-bold">
                        {previousSector.title}
                      </p>
                    </div>
                  </Link>
                )}

                {/* Next Sector */}
                {nextSector && (
                  <Link
                    to={`/sectors/${nextSector.slug}`}
                    className="
                      group flex items-center justify-between gap-4
                      rounded-xl border border-transparent
                      bg-linear-to-r from-[#123453] to-blue-800
                      p-5 text-white shadow-sm
                      transition-all duration-300
                      hover:-translate-y-1
                      hover:text-white
                      hover:shadow-md
                      motion-reduce:transform-none
                      motion-reduce:transition-none
                      sm:col-start-2
                    "
                  >
                    <div>
                      <p className="text-[10px] font-medium uppercase tracking-wider text-sky-200">
                        Next Sector
                      </p>

                      <p className="mt-2 text-sm font-bold">
                        {nextSector.title}
                      </p>
                    </div>

                    <ArrowRight
                      size={23}
                      aria-hidden="true"
                      className="shrink-0 transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transform-none"
                    />
                  </Link>
                )}
              </nav>
            </article>
          </div>
        </section>

        {/* ================= BOTTOM CONTACT SECTION ================= */}

        <section
          aria-labelledby="contact-heading"
          className="relative overflow-hidden border-t border-blue-100 bg-linear-to-r from-blue-50 via-white to-cyan-50 py-12 lg:py-16"
        >
          {/* Decorative Engineering Icon */}
          <DraftingCompass
            size={300}
            strokeWidth={0.5}
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 right-[15%] text-blue-900/5"
          />

          <div className="relative mx-auto flex max-w-7xl flex-col items-start justify-between gap-7 px-5 sm:px-8 md:flex-row md:items-center lg:px-10">
            <div>
              {/* Section Label */}
              <div className="mb-4 flex items-center gap-3">
                <span
                  aria-hidden="true"
                  className="h-[3px] w-12 rounded-full bg-linear-to-r from-blue-600 via-[#0788bd] to-[#15334c]"
                />

                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-700">
                  Partner With OSICS
                </p>
              </div>

              {/* Contact Heading */}
              <h2
                id="contact-heading"
                className="text-2xl font-bold text-[#15334c] md:text-3xl lg:text-4xl"
              >
                Let's Discuss Your Next Project
              </h2>

              <p className="mt-3 max-w-xl text-sm leading-7 text-slate-600 md:text-base">
                Connect with our engineering consultancy team to discuss your
                infrastructure project requirements.
              </p>
            </div>

            {/* Reusable Primary Button */}
            <PrimaryButton text="Get In Touch" to="/contact" />
          </div>
        </section>
      </div>
    </>
  );
};

export default SectorDetails;
