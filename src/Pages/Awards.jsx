import React, { useEffect } from "react";

import AwardsHeader from "../Components/Awards/AwardsHeader";
import AwardsContent from "../Components/Awards/AwardsContent";
import AwardCertificate from "../Components/Awards/AwardCertificate";

const Awards = () => {

    // ==========================================
    // SEO METADATA
    // ==========================================

    useEffect(() => {
        const previousTitle = document.title;

        document.title =
            "Awards & Recognition | OSICS Group";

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
            "Explore the awards, achievements and recognitions of OSICS Group, including the Champions of Change Bihar Award."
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
            <AwardsHeader />

            <AwardsContent />

            <AwardCertificate />
        </>
    );
};

export default Awards;