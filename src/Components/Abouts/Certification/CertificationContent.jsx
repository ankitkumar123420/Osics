import React, { useRef, useState, useLayoutEffect } from "react";

import {
    ShieldCheck,
    Award,
    Eye,
    X,
    ZoomIn,
    ZoomOut,
    RotateCcw,
    Maximize2,
    FileCheck,
} from "lucide-react";

import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import certificate1 from "../../../assets/About/Certification/certification.jpg";

gsap.registerPlugin(useGSAP, ScrollTrigger);

// ==========================================
// CERTIFICATE DATA
// ==========================================

const certificates = [
    {
        id: 1,
        title: "Company Certification",
        category: "Certification & Registration",
        image: certificate1,
        description:
            "View the official certification document of OSICS.",
    },
];

// ==========================================
// MAIN COMPONENT
// ==========================================

const CertificationContent = () => {
    const containerRef = useRef(null);
    const dialogRef = useRef(null);
    const viewerRef = useRef(null);
    const openerRef = useRef(null);
    const dragRef = useRef(null);
    const anchorRef = useRef(null);
    const zoomRef = useRef(1);
    const [dragging, setDragging] = useState(false);

    const [selectedCertificate, setSelectedCertificate] =
        useState(null);

    const [zoom, setZoom] = useState(1);
    const [viewport, setViewport] = useState({ width: 0, height: 0 });
    const [natural, setNatural] = useState({ width: 0, height: 0 });
    const fit = natural.width && natural.height
        ? Math.min(viewport.width / natural.width, viewport.height / natural.height)
        : 0;

    // ==========================================
    // GSAP ANIMATIONS
    // ==========================================

    useGSAP(() => {
        const mm = gsap.matchMedia();

        mm.add(
            "(prefers-reduced-motion: no-preference)",
            () => {
                const select = gsap.utils.selector(containerRef);

                // Introduction animation

                gsap.from(select(".cert-intro-item"), {
                    y: 35,
                    opacity: 0,
                    duration: 0.85,
                    stagger: 0.13,
                    ease: "power3.out",

                    scrollTrigger: {
                        trigger: select(".cert-intro")[0],
                        start: "top 88%",
                        once: true,
                    },
                });

                // Individual certificate card animations

                select(".certificate-card").forEach((card) => {
                    gsap.from(card, {
                        y: 45,
                        opacity: 0,
                        scale: 0.97,
                        duration: 0.9,
                        ease: "power3.out",
                        clearProps: "transform,opacity",

                        scrollTrigger: {
                            trigger: card,
                            start: "top 92%",
                            once: true,
                        },
                    });
                });
            }
        );

        return () => mm.revert();
    }, { scope: containerRef });

    // ==========================================
    // OPEN CERTIFICATE VIEWER
    // ==========================================

    const openCertificate = (certificate, event) => {
        openerRef.current = event.currentTarget;
        zoomRef.current = 1;
        anchorRef.current = null;
        dragRef.current = null;
        setDragging(false);
        setZoom(1);
        setNatural({ width: 0, height: 0 });
        setViewport({ width: 0, height: 0 });
        setSelectedCertificate(certificate);
    };

    // ==========================================
    // CLOSE CERTIFICATE VIEWER
    // ==========================================

    const closeCertificate = () => {
        dialogRef.current?.close();
        setSelectedCertificate(null);
        setZoom(1);
    };

    // ==========================================
    // DIALOG MANAGEMENT
    // ==========================================

    useLayoutEffect(() => {
        if (!selectedCertificate) return;
        const dialog = dialogRef.current;
        const viewer = viewerRef.current;
        if (!dialog || !viewer) return;
        const previousOverflow = document.body.style.overflow;
        if (!dialog.open) dialog.showModal();
        document.body.style.overflow = "hidden";

        const measure = () => {
            setViewport({ width: viewer.clientWidth, height: viewer.clientHeight });
        };
        measure();
        const wheel = (event) => {
            event.preventDefault();
            const delta = event.deltaY * (event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? viewer.clientHeight : 1);
            changeZoom(zoomRef.current * Math.exp(-delta * 0.002), event.clientX, event.clientY);
        };
        viewer.addEventListener("wheel", wheel, { passive: false });
        const observer = new ResizeObserver(measure);
        observer.observe(viewer);
        return () => {
            observer.disconnect();
            viewer.removeEventListener("wheel", wheel);
            if (dialog.open) dialog.close();
            document.body.style.overflow = previousOverflow;
            if (openerRef.current?.isConnected) openerRef.current.focus({ preventScroll: true });
        };
    }, [selectedCertificate]);

    // ==========================================
    // ZOOM CONTROLS
    // ==========================================

    // Zoom around the pointer (wheel) or the viewport centre (slider).
    function changeZoom(value, clientX, clientY) {
        const viewer = viewerRef.current;
        const next = Math.min(5, Math.max(1, value));
        if (!viewer || next === zoomRef.current) return;
        const image = viewer.querySelector("img");
        const bounds = viewer.getBoundingClientRect();
        const x = clientX == null ? viewer.clientWidth / 2 : clientX - bounds.left;
        const y = clientY == null ? viewer.clientHeight / 2 : clientY - bounds.top;
        if (image?.offsetWidth && image?.offsetHeight) {
            const rect = image.getBoundingClientRect();
            anchorRef.current = {
                u: (bounds.left + x - rect.left) / rect.width,
                v: (bounds.top + y - rect.top) / rect.height,
                x, y,
            };
        }
        zoomRef.current = next;
        setZoom(next);
    }

    useLayoutEffect(() => {
        const viewer = viewerRef.current;
        const anchor = anchorRef.current;
        const image = viewer?.querySelector("img");
        if (!viewer || !image || !anchor) return;
        anchorRef.current = null;
        const bounds = viewer.getBoundingClientRect();
        const rect = image.getBoundingClientRect();
        viewer.scrollLeft += rect.left - bounds.left + anchor.u * rect.width - anchor.x;
        viewer.scrollTop += rect.top - bounds.top + anchor.v * rect.height - anchor.y;
    }, [zoom, viewport, natural]);

    const resetZoom = () => changeZoom(1);

    // Mouse/pen drag. Touch uses native two-axis scrolling for smooth panning.
    const startDrag = (event) => {
        if (event.pointerType === "touch" || event.button !== 0 || zoomRef.current <= 1) return;
        const viewer = event.currentTarget;
        if (event.target === viewer) return; // Leave native scrollbars usable.
        dragRef.current = { id: event.pointerId, x: event.clientX, y: event.clientY,
            left: viewer.scrollLeft, top: viewer.scrollTop };
        viewer.setPointerCapture(event.pointerId);
        setDragging(true);
        event.preventDefault();
    };
    const moveDrag = (event) => {
        const drag = dragRef.current;
        if (!drag || drag.id !== event.pointerId) return;
        event.currentTarget.scrollLeft = drag.left - (event.clientX - drag.x);
        event.currentTarget.scrollTop = drag.top - (event.clientY - drag.y);
    };
    const endDrag = (event) => {
        if (dragRef.current?.id !== event.pointerId) return;
        dragRef.current = null;
        setDragging(false);
        if (event.currentTarget.hasPointerCapture(event.pointerId)) {
            event.currentTarget.releasePointerCapture(event.pointerId);
        }
    };

    const controlClass = `inline-flex items-center
        justify-center h-10 w-10 shrink-0 rounded-lg
        border border-slate-200 bg-white text-[#123453]
        hover:bg-blue-50 hover:border-blue-300
        disabled:opacity-40 disabled:cursor-not-allowed
        focus-visible:outline-2 focus-visible:outline-blue-600
        transition-colors duration-300 cursor-pointer`;

    return (
        <div
            ref={containerRef}
            className="bg-white overflow-hidden"
        >

            {/* ======================================
                INTRODUCTION
            ====================================== */}

            <section
                aria-labelledby="cert-intro-title"
                className="cert-intro
                    px-5 sm:px-8 lg:px-16
                    pt-12 sm:pt-16 lg:pt-20
                    pb-10 sm:pb-14"
            >

                <div className="mx-auto max-w-4xl text-center">

                    <div className="cert-intro-item
                        group mx-auto flex items-center
                        justify-center h-16 w-16
                        sm:h-20 sm:w-20 rounded-2xl
                        bg-blue-50 text-blue-700
                        border border-blue-100
                        hover:bg-[#123453]
                        hover:text-white
                        motion-safe:hover:-translate-y-1
                        transition-all duration-500">

                        <ShieldCheck
                            aria-hidden="true"
                            className="h-8 w-8 sm:h-10 sm:w-10"
                        />

                    </div>

                    <span className="cert-intro-item
                        block mt-5 text-xs sm:text-sm
                        uppercase tracking-widest
                        font-semibold text-blue-700">

                        Our Credentials

                    </span>

                    <h2
                        id="cert-intro-title"
                        className="cert-intro-item mt-4
                            text-3xl sm:text-4xl lg:text-5xl
                            font-bold tracking-tight
                            leading-tight text-[#123453]"
                    >
                        Quality. Compliance.

                        <span className="text-blue-600">
                            {" "}Confidence.
                        </span>

                    </h2>

                    <div
                        aria-hidden="true"
                        className="cert-intro-item mx-auto
                            mt-5 h-1 w-20 rounded-full
                            bg-linear-to-r
                            from-[#123453] to-cyan-400"
                    />

                    <p className="cert-intro-item
                        mx-auto mt-6 max-w-3xl
                        text-sm sm:text-base lg:text-lg
                        leading-relaxed text-slate-600">

                        At OSICS, we are committed to
                        maintaining professional standards,
                        quality and regulatory compliance
                        in our infrastructure consultancy
                        services. Explore our certifications
                        and registration documents below.

                    </p>

                </div>

            </section>

            {/* ======================================
                CERTIFICATE GALLERY
            ====================================== */}

            <section
                aria-labelledby="certificate-gallery-title"
                className="bg-slate-50
                    border-t border-slate-100
                    px-5 sm:px-8 lg:px-16
                    py-12 sm:py-16 lg:py-20"
            >

                <div className="mx-auto max-w-[1320px]">

                    {/* Gallery Heading */}

                    <div className="mb-8 sm:mb-12 text-center">

                        <div className="inline-flex items-center
                            gap-2 rounded-full bg-blue-100
                            px-4 py-2 text-xs sm:text-sm
                            font-semibold text-blue-700">

                            <Award size={17} aria-hidden="true" />

                            Official Documents

                        </div>

                        <h2
                            id="certificate-gallery-title"
                            className="mt-4 text-2xl sm:text-3xl
                                lg:text-4xl font-bold
                                text-[#123453]"
                        >
                            Our Certifications
                        </h2>

                        <p className="mt-3 text-sm sm:text-base
                            text-slate-600">

                            Select a certificate to view its
                            complete details.

                        </p>

                    </div>

                    {/* Responsive Certificate Cards */}

                    <div
                        className={`grid gap-6 sm:gap-8
                            ${
                                certificates.length === 1
                                    ? "grid-cols-1 max-w-xl mx-auto"
                                    : "grid-cols-1 sm:grid-cols-2 xl:grid-cols-3"
                            }`}
                    >

                        {certificates.map((certificate) => (

                            <article
                                key={certificate.id}
                                className="certificate-card group
                                    relative min-w-0 overflow-hidden
                                    rounded-2xl border
                                    border-slate-200 bg-white
                                    shadow-sm hover:shadow-xl
                                    hover:border-blue-300
                                    motion-safe:hover:-translate-y-2
                                    transition-all duration-500
                                    motion-reduce:transition-none"
                            >

                                {/* Animated Top Border */}

                                <div
                                    aria-hidden="true"
                                    className="absolute top-0 left-0
                                        z-10 h-1 w-full
                                        origin-left scale-x-0
                                        bg-linear-to-r
                                        from-[#123453] to-cyan-400
                                        group-hover:scale-x-100
                                        transition-transform duration-500
                                        motion-reduce:transition-none"
                                />

                                {/* Certificate Preview */}

                                <button
                                    type="button"
                                    onClick={(event) =>
                                        openCertificate(
                                            certificate,
                                            event
                                        )
                                    }
                                    aria-label={`Enlarge ${certificate.title}`}
                                    className="relative block w-full
                                        overflow-hidden bg-slate-100
                                        p-4 sm:p-6 cursor-zoom-in
                                        focus-visible:outline-2
                                        focus-visible:outline-blue-600
                                        focus-visible:outline-offset-[-4px]"
                                >

                                    <div className="relative
                                        flex items-center justify-center
                                        aspect-[4/5] sm:aspect-[4/3]
                                        overflow-hidden rounded-lg
                                        bg-white border border-slate-200">

                                        <img
                                            src={certificate.image}
                                            alt={certificate.title}
                                            loading="lazy"
                                            decoding="async"
                                            className="h-full w-full
                                                object-contain
                                                motion-safe:group-hover:scale-105
                                                transition-transform
                                                duration-700 ease-out
                                                motion-reduce:transition-none"
                                        />

                                    </div>

                                    {/* Hover Overlay */}

                                    <div
                                        aria-hidden="true"
                                        className="absolute inset-0
                                            flex items-center justify-center
                                            bg-[#071c30]/40
                                            opacity-0 group-hover:opacity-100
                                            group-focus-within:opacity-100
                                            transition-opacity duration-500"
                                    >

                                        <span className="flex
                                            items-center justify-center
                                            h-14 w-14 sm:h-16 sm:w-16
                                            rounded-full bg-white
                                            text-[#123453] shadow-xl
                                            motion-safe:scale-75
                                            group-hover:scale-100
                                            group-focus-within:scale-100
                                            transition-transform duration-500">

                                            <Maximize2 size={26} />

                                        </span>

                                    </div>

                                    {/* Always Visible Enlarge Icon */}

                                    <span
                                        aria-hidden="true"
                                        className="absolute bottom-6
                                            right-6 sm:bottom-8 sm:right-8
                                            flex items-center justify-center
                                            h-10 w-10 rounded-lg
                                            bg-[#123453] text-white
                                            shadow-md"
                                    >
                                        <ZoomIn size={20} />
                                    </span>

                                </button>

                                {/* Certificate Details */}

                                <div className="p-5 sm:p-6">

                                    <div className="flex items-center
                                        gap-2 text-xs sm:text-sm
                                        font-semibold text-blue-700">

                                        <FileCheck
                                            size={18}
                                            aria-hidden="true"
                                        />

                                        {certificate.category}

                                    </div>

                                    <h3 className="mt-3
                                        text-xl sm:text-2xl
                                        font-bold text-[#123453]
                                        group-hover:text-blue-700
                                        transition-colors duration-300">

                                        {certificate.title}

                                    </h3>

                                    <p className="mt-3
                                        text-sm sm:text-base
                                        leading-relaxed text-slate-600">

                                        {certificate.description}

                                    </p>

                                    {/* Action Buttons */}

                                    <div className="mt-6 grid
                                        grid-cols-1">

                                        <button
                                            type="button"
                                            onClick={(event) =>
                                                openCertificate(
                                                    certificate,
                                                    event
                                                )
                                            }
                                            className="group/view
                                                inline-flex items-center
                                                justify-center gap-2
                                                rounded-lg px-4 py-3
                                                bg-linear-to-r
                                                from-[#123453] to-blue-700
                                                text-sm font-semibold
                                                text-white cursor-pointer
                                                hover:shadow-lg
                                                hover:from-blue-700
                                                hover:to-[#123453]
                                                focus-visible:outline-2
                                                focus-visible:outline-offset-2
                                                focus-visible:outline-blue-600
                                                transition-all duration-300"
                                        >

                                            <Eye
                                                size={18}
                                                aria-hidden="true"
                                                className="motion-safe:group-hover/view:scale-110
                                                    transition-transform duration-300"
                                            />

                                            View Certificate

                                        </button>

                                    </div>

                                </div>

                            </article>

                        ))}

                    </div>

                </div>

            </section>

            {/* ======================================
                ENLARGED CERTIFICATE VIEWER
            ====================================== */}

            {selectedCertificate && (

                <dialog
                    ref={dialogRef}
                    aria-labelledby="certificate-viewer-title"
                    onCancel={(event) => {
                        event.preventDefault();
                        closeCertificate();
                    }}
                    onClick={(event) => {
                        if (event.target === event.currentTarget) {
                            closeCertificate();
                        }
                    }}
                    style={{ position: "fixed", inset: 0, margin: "auto", padding: 0,
                        width: "min(calc(100% - 16px), 1100px)", height: "94dvh",
                        maxWidth: "none", maxHeight: "94dvh" }}
                    className="overflow-hidden rounded-xl sm:rounded-2xl
                        border-0 bg-white shadow-2xl backdrop:bg-black/75"
                >

                    <div className="flex h-full min-h-0 flex-col">

                        {/* Viewer Header */}

                        <header className="flex shrink-0
                            items-center justify-between
                            gap-3 border-b border-slate-200
                            bg-white px-3 sm:px-6 py-2 sm:py-3">

                            <div className="flex min-w-0
                                items-center gap-3">

                                <div className="hidden sm:flex
                                    items-center justify-center
                                    h-11 w-11 shrink-0
                                    rounded-xl bg-blue-50
                                    text-blue-700">

                                    <Award
                                        size={24}
                                        aria-hidden="true"
                                    />

                                </div>

                                <div className="min-w-0">

                                    <h2
                                        id="certificate-viewer-title"
                                        className="text-sm sm:text-lg
                                            font-bold text-[#123453]
                                            wrap-break-word"
                                    >
                                        {selectedCertificate.title}
                                    </h2>

                                    <p className="mt-1 text-xs
                                        sm:text-sm text-slate-500">

                                        Certificate Preview

                                    </p>

                                </div>

                            </div>

                            <button
                                type="button"
                                onClick={closeCertificate}
                                aria-label="Close certificate viewer"
                                className="flex items-center
                                    justify-center h-10 w-10
                                    shrink-0 rounded-full
                                    bg-slate-100 text-slate-700
                                    hover:bg-red-50 hover:text-red-600
                                    focus-visible:outline-2
                                    focus-visible:outline-blue-600
                                    transition-colors duration-300
                                    cursor-pointer"
                            >
                                <X size={22} />
                            </button>

                        </header>

                        {/* Viewer and vertical zoom slider */}
                        <div className="flex flex-1 min-h-0 min-w-0">
                            <div
                                ref={viewerRef}
                                tabIndex={0}
                                aria-label="Certificate preview. Use mouse wheel to zoom, drag to pan, or use arrow keys to scroll."
                                onPointerDown={startDrag}
                                onPointerMove={moveDrag}
                                onPointerUp={endDrag}
                                onPointerCancel={endDrag}
                                onLostPointerCapture={endDrag}
                                className={`relative flex-1 min-h-0 min-w-0 overflow-auto
                                    overscroll-contain bg-slate-200 touch-pan-x touch-pan-y
                                    focus-visible:outline-2 focus-visible:outline-blue-600
                                    ${dragging ? "cursor-grabbing" : zoom > 1 ? "cursor-grab" : "cursor-default"}`}
                                style={{ scrollbarGutter: "stable", touchAction: "pan-x pan-y", overflow: "scroll" }}
                            >
                                <div className="grid place-items-center" style={{
                                    width: Math.max(viewport.width, natural.width * fit * zoom),
                                    height: Math.max(viewport.height, natural.height * fit * zoom),
                                }}>
                                    <img
                                        src={selectedCertificate.image}
                                        alt={selectedCertificate.title}
                                        draggable={false}
                                        ref={(node) => {
                                            if (node?.complete && node.naturalWidth &&
                                                (natural.width !== node.naturalWidth || natural.height !== node.naturalHeight)) {
                                                setNatural({ width: node.naturalWidth, height: node.naturalHeight });
                                            }
                                        }}
                                        onLoad={(event) => setNatural({
                                            width: event.currentTarget.naturalWidth,
                                            height: event.currentTarget.naturalHeight,
                                        })}
                                        className="block max-w-none max-h-none select-none"
                                        style={{ width: natural.width * fit * zoom,
                                            height: natural.height * fit * zoom }}
                                    />
                                </div>
                            </div>
                            <aside className="flex w-14 sm:w-20 shrink-0 flex-col items-center justify-center gap-2 border-l border-slate-200 bg-slate-50 px-1 py-2">
                                <ZoomIn size={20} aria-hidden="true" className="shrink-0 text-[#123453]" />
                                <input
                                    type="range"
                                    min="1" max="5" step="0.01"
                                    value={zoom}
                                    onChange={(event) => changeZoom(Number(event.target.value))}
                                    aria-label="Certificate zoom"
                                    aria-valuetext={`${Math.round(zoom * 100)} percent`}
                                    className="min-h-0 w-9 flex-1 max-h-64 cursor-pointer accent-blue-700 focus-visible:outline-2 focus-visible:outline-blue-600"
                                    style={{ writingMode: "vertical-lr", direction: "rtl", touchAction: "none" }}
                                />
                                <ZoomOut size={20} aria-hidden="true" className="shrink-0 text-[#123453]" />
                                <span className="shrink-0 text-xs font-bold tabular-nums text-[#123453]">{Math.round(zoom * 100)}%</span>
                                <button type="button" onClick={resetZoom} aria-label="Fit entire certificate" title="Fit entire certificate" className={controlClass}>
                                    <RotateCcw size={18} />
                                </button>
                            </aside>
                        </div>

                        {/* Viewer Footer */}

                        <div className="hidden min-[480px]:block shrink-0
                            border-t border-slate-200
                            bg-white px-4 py-3
                            text-center text-xs sm:text-sm
                            text-slate-500">

                            {zoom === 1 ? "Use the slider or mouse wheel to zoom." : "Drag the certificate or swipe to read enlarged details."}

                        </div>

                    </div>

                </dialog>

            )}

        </div>
    );
};

export default CertificationContent;