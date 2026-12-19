import React, { useEffect } from "react";
import {
    useParams,
    useLocation,
} from "react-router-dom";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import ServicesHero from "../Components/Services/ServicesHero";
import ServicesOverview from "../Components/Services/ServicesOverview";
import ServicesContent from "../Components/Services/ServicesContent";

gsap.registerPlugin(ScrollTrigger);

const Services = () => {
    const { serviceSlug } = useParams();
    const { key } = useLocation();

    // ==========================================
    // PAGE TITLE
    // ==========================================

    useEffect(() => {
        const previousTitle = document.title;

        document.title =
            "Infrastructure & Engineering Consultancy Services | OSICS";

        return () => {
            document.title = previousTitle;
        };
    }, []);

    // ==========================================
    // AUTOMATIC SERVICE NAVIGATION
    // ==========================================

    useEffect(() => {
        if (!serviceSlug) return;

        let secondFrame;

        const firstFrame = requestAnimationFrame(() => {
            secondFrame = requestAnimationFrame(() => {

                ScrollTrigger.refresh();

                const section = document.getElementById(
                    serviceSlug
                );

                if (!section) return;

                const reducedMotion = window.matchMedia(
                    "(prefers-reduced-motion: reduce)"
                ).matches;

                section.focus({
                    preventScroll: true,
                });

                section.scrollIntoView({
                    behavior: reducedMotion
                        ? "instant"
                        : "smooth",
                    block: "start",
                });

            });
        });

        return () => {
            cancelAnimationFrame(firstFrame);

            if (secondFrame) {
                cancelAnimationFrame(secondFrame);
            }
        };

    }, [serviceSlug, key]);

    return (
        <>
            <ServicesHero />

            <ServicesOverview />

            <ServicesContent />
        </>
    );
};

export default Services;