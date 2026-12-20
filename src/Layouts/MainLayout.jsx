import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";

import ScrollToHash from "../Components/Common/ScrollToHash";
import Navbar from "../Components/Common/Navbar";
import Footer from "../Components/Common/Footer"; 

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const MainLayout = () => {
    const { pathname } = useLocation();

    useEffect(() => {

        // Check if navigating to an individual service
        const isIndividualService =
            pathname.startsWith("/services/") &&
            pathname !== "/services/";

        // Scroll to top only for normal page navigation
        if (!isIndividualService) {
            window.scrollTo({
                top: 0,
                left: 0,
                behavior: "instant",
            });
        }

        // Recalculate GSAP ScrollTrigger positions
        const frame = requestAnimationFrame(() => {
            ScrollTrigger.refresh(true);
        });

        return () => cancelAnimationFrame(frame);

    }, [pathname]);

    return (
        <div className="flex min-h-screen flex-col">

            <ScrollToHash />
            <Navbar />

            <main className="flex-1">
                <Outlet />
            </main>

            <Footer />

        </div>
    );
};

export default MainLayout;