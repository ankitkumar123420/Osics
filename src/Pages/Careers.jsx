import React, { useEffect } from "react";

import CareersHero from "../Components/Careers/CareersHero";
import WhyJoinUs from "../Components/Careers/WhyJoinUs";
import CareersForm from "../Components/Careers/CareersForm";

const Careers = () => {

    // ==========================================
    // PAGE SEO
    // ==========================================

    useEffect(() => {
        const previousTitle = document.title;

        document.title =
            "Careers | Engineering & Infrastructure Opportunities | OSICS";

        let metaDescription = document.querySelector(
            'meta[name="description"]'
        );

        const wasCreated = !metaDescription;

        if (!metaDescription) {
            metaDescription =
                document.createElement("meta");

            metaDescription.setAttribute(
                "name",
                "description"
            );

            document.head.appendChild(metaDescription);
        }

        const previousDescription =
            metaDescription.getAttribute("content");

        metaDescription.setAttribute(
            "content",
            "Explore career opportunities at OSICS in infrastructure, civil engineering, project management and engineering consultancy."
        );

        return () => {
            document.title = previousTitle;

            if (wasCreated) {
                metaDescription.remove();
            } else if (previousDescription !== null) {
                metaDescription.setAttribute(
                    "content",
                    previousDescription
                );
            } else {
                metaDescription.removeAttribute("content");
            }
        };

    }, []);

    return (
        <>
            <CareersHero />

          <WhyJoinUs/>

            <CareersForm/>
        </>
    );
};

export default Careers;