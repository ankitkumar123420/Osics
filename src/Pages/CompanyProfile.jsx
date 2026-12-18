import React from "react";
import CompanyProfileHero from "../Components/Abouts/Company-Profile/CompanyProfileHero";
import CompanyProfileContent from "../Components/Abouts/Company-Profile/CompanyProfileContent";

const CompanyProfile = () => {
    return (
        <>
            {/* PAGE SEO */}

            <title>
                Company Profile | Infrastructure Engineering Consultancy | OSICS
            </title>

            <meta
                name="description"
                content="Discover the company profile of OSICS, a multidisciplinary infrastructure engineering consultancy in Gurugram, India. Explore our corporate journey, engineering expertise and infrastructure development capabilities."
            />

            <link
                rel="canonical"
                href="https://osics.in/company-profile"
            />

            <meta
                property="og:title"
                content="Company Profile | OSICS"
            />

            <meta
                property="og:description"
                content="Discover the corporate journey and multidisciplinary engineering expertise of OSICS."
            />

            <meta
                property="og:type"
                content="website"
            />

            <meta
                property="og:url"
                content="https://osics.in/company-profile"
            />

            {/* PAGE CONTENT */}

            <CompanyProfileHero />
            <CompanyProfileContent/>

            {/* CompanyProfileContent will be added here */}

        </>
    );
};

export default CompanyProfile;