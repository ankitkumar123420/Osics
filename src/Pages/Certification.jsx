import React, { useEffect } from "react";

import CertificationHero from "../Components/Abouts/Certification/CertificationHero";

import CertificationContent from "../Components/Abouts/Certification/CertificationContent";

const Certification = () => {

    useEffect(() => {
        const previousTitle = document.title;

        document.title =
            "Certifications & Registrations | OSICS";

        return () => {
            document.title = previousTitle;
        };
    }, []);

    return (
        <>
            <CertificationHero />
            <CertificationContent />
        </>
    );
};

export default Certification;