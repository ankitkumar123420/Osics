import React, { useEffect } from "react";

import ContactHero from "../Components/Contact/ContactHero";
import ContactForm from "../Components/Contact/ContactForm";
import ContactMap from "../Components/Contact/ContactMap";

const Contact = () => {

    useEffect(() => {

        const previousTitle = document.title;

        document.title =
            "Contact Us | Engineering & Infrastructure Consultancy | OSICS";

        let metaDescription = document.querySelector(
            'meta[name="description"]'
        );

        const wasCreated = !metaDescription;

        if (!metaDescription) {

            metaDescription = document.createElement("meta");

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
            "Contact OSICS for infrastructure projects, civil engineering consultancy, business partnerships and project management enquiries in India."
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

            <ContactHero />
           
            <ContactForm/>
            <ContactMap/>

        </>

    );

};

export default Contact;