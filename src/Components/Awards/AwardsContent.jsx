import React, { useRef } from "react";
import { ImageIcon } from "lucide-react";

import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { awardsData } from "../../Data/awardsData";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const AwardsContent = () => {
    const sectionRef = useRef(null);

    useGSAP(() => {
        const mm = gsap.matchMedia();

        mm.add(
            "(prefers-reduced-motion: no-preference)",
            () => {
                gsap.from(".award-content-item", {
                    y: 25,
                    duration: 0.8,
                    stagger: 0.12,
                    ease: "power3.out",
                    clearProps: "transform",

                    scrollTrigger: {
                        trigger: sectionRef.current,
                        start: "top 90%",
                        once: true,
                    },
                });
            }
        );

        return () => mm.revert();
    }, { scope: sectionRef });

    return (
        <section
            ref={sectionRef}
            aria-label="OSICS awards and achievements"
            className="relative overflow-hidden bg-white
                px-4 sm:px-6 lg:px-12
                py-8 sm:py-10 lg:py-12"
        >
            <div className="mx-auto max-w-[1200px] space-y-10">

                {awardsData.map((award) => (
                    <article
                        key={award.id}
                        aria-labelledby={`${award.slug}-title`}
                    >

                        {/* Award Title */}

                        <h2
                            id={`${award.slug}-title`}
                            className="award-content-item
                                text-center text-2xl
                                sm:text-3xl lg:text-[36px]
                                font-bold leading-tight
                                tracking-tight text-[#123453]"
                        >
                            {award.title}
                        </h2>

                        {/* Divider */}

                        <div
                            aria-hidden="true"
                            className="award-content-item
                                mx-auto mt-3 h-[3px] w-20
                                rounded-full bg-linear-to-r
                                from-[#123453] to-amber-400"
                        />

                        {/* Award Description */}

                        <p
                            className="award-content-item
                                mx-auto mt-5 max-w-[1000px]
                                whitespace-pre-line
                                text-center text-sm sm:text-base
                                lg:text-[17px] leading-[1.9]
                                text-slate-600"
                        >
                            {award.description}
                        </p>

                        {/* Award Ceremony Photograph */}

                        <figure
                            className="award-content-item
                                group relative mx-auto
                                mt-7 sm:mt-9
                                w-full max-w-[950px]"
                        >
                            <div
                                className="overflow-hidden
                                    rounded-xl sm:rounded-2xl
                                    border border-slate-200
                                    bg-white p-2
                                    shadow-[0_8px_35px_rgba(18,52,83,0.1)]"
                            >

                                {award.image ? (
                                    <div className="overflow-hidden rounded-lg">

                                        <img
                                            src={award.image}
                                            alt={award.alt}
                                            loading="lazy"
                                            decoding="async"
                                            className="block h-auto w-full
                                                object-contain
                                                motion-safe:group-hover:scale-[1.02]
                                                transition-transform duration-700
                                                motion-reduce:transition-none"
                                        />

                                    </div>
                                ) : (
                                    <div
                                        className="flex aspect-16/9
                                            flex-col items-center
                                            justify-center gap-3
                                            rounded-lg bg-slate-100"
                                    >
                                        <ImageIcon
                                            size={48}
                                            strokeWidth={1.3}
                                            aria-hidden="true"
                                            className="text-slate-400"
                                        />

                                        <p className="text-sm text-slate-500">
                                            Award photograph unavailable
                                        </p>
                                    </div>
                                )}

                            </div>
                        </figure>

                    </article>
                ))}

            </div>
        </section>
    );
};

export default AwardsContent;