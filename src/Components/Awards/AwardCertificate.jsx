import React, {
    useState,
    useRef,
    useEffect,
    useCallback,
} from "react";

import {
    Award,
    Maximize2,
    X,
    Plus,
    Minus,
    RotateCcw,
    Move,
} from "lucide-react";

import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { awardsData } from "../../Data/awardsData";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const MIN_ZOOM = 100;
const MAX_ZOOM = 500;

const AwardCertificate = () => {
    const sectionRef = useRef(null);
    const dialogRef = useRef(null);
    const viewportRef = useRef(null);
    const triggerRef = useRef(null);
    const dragRef = useRef(null);

    const [activeCertificate, setActiveCertificate] =
        useState(null);

    const [zoom, setZoom] = useState(100);

    const [position, setPosition] = useState({
        x: 0,
        y: 0,
    });

    const [dragging, setDragging] = useState(false);

    const [imageSize, setImageSize] = useState({
        width: 0,
        height: 0,
    });

    const [viewportSize, setViewportSize] = useState({
        width: 0,
        height: 0,
    });

    const isOpen = Boolean(activeCertificate);

    // ==========================================
    // GSAP SCROLL ANIMATION
    // ==========================================

    useGSAP(() => {
        const mm = gsap.matchMedia();

        mm.add(
            "(prefers-reduced-motion: no-preference)",
            () => {
                gsap.from(".certificate-reveal", {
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

    // ==========================================
    // IMAGE DIMENSIONS
    // ==========================================

    const fitScale =
        imageSize.width &&
        imageSize.height &&
        viewportSize.width &&
        viewportSize.height

            ? Math.min(
                viewportSize.width / imageSize.width,
                viewportSize.height / imageSize.height
            )

            : 0;

    const fittedWidth = imageSize.width * fitScale;
    const fittedHeight = imageSize.height * fitScale;

    const scaledWidth = fittedWidth * (zoom / 100);
    const scaledHeight = fittedHeight * (zoom / 100);

    // ==========================================
    // LIMIT DRAGGING WITHIN VIEWPORT
    // ==========================================

    const clampPosition = useCallback(
        (x, y, currentZoom) => {
            const width =
                fittedWidth * (currentZoom / 100);

            const height =
                fittedHeight * (currentZoom / 100);

            const maxX = Math.max(
                0,
                (width - viewportSize.width) / 2
            );

            const maxY = Math.max(
                0,
                (height - viewportSize.height) / 2
            );

            return {
                x: Math.min(maxX, Math.max(-maxX, x)),
                y: Math.min(maxY, Math.max(-maxY, y)),
            };
        },

        [
            fittedWidth,
            fittedHeight,
            viewportSize.width,
            viewportSize.height,
        ]
    );

    // ==========================================
    // ZOOM CONTROLS
    // ==========================================

    const updateZoom = useCallback(
        (value) => {
            const nextZoom = Math.min(
                MAX_ZOOM,
                Math.max(MIN_ZOOM, Number(value))
            );

            setZoom(nextZoom);

            setPosition((previous) =>
                clampPosition(
                    previous.x,
                    previous.y,
                    nextZoom
                )
            );
        },

        [clampPosition]
    );

    const resetZoom = () => {
        setZoom(100);

        setPosition({
            x: 0,
            y: 0,
        });
    };

    // ==========================================
    // OPEN CERTIFICATE
    // ==========================================

    const openCertificate = (certificate, event) => {
        triggerRef.current = event.currentTarget;

        resetZoom();

        setImageSize({
            width: 0,
            height: 0,
        });

        setActiveCertificate(certificate);
    };

    // ==========================================
    // CLOSE CERTIFICATE
    // ==========================================

    const closeCertificate = () => {
        setActiveCertificate(null);

        setDragging(false);

        dragRef.current = null;

        resetZoom();

        requestAnimationFrame(() => {
            triggerRef.current?.focus({
                preventScroll: true,
            });
        });
    };

    // ==========================================
    // NATIVE DIALOG
    // ==========================================

    useEffect(() => {
        const dialog = dialogRef.current;

        if (!isOpen || !dialog) return;

        const previousOverflow =
            document.body.style.overflow;

        if (!dialog.open) {
            dialog.showModal();
        }

        document.body.style.overflow = "hidden";

        return () => {
            if (dialog.open) {
                dialog.close();
            }

            document.body.style.overflow =
                previousOverflow;
        };

    }, [isOpen]);

    // ==========================================
    // RESPONSIVE VIEWPORT MEASUREMENT
    // ==========================================

    useEffect(() => {
        const viewport = viewportRef.current;

        if (!isOpen || !viewport) return;

        const measure = () => {
            setViewportSize({
                width: viewport.clientWidth,
                height: viewport.clientHeight,
            });
        };

        measure();

        const observer = new ResizeObserver(measure);

        observer.observe(viewport);

        return () => observer.disconnect();

    }, [isOpen]);

    // Keep position valid after screen resizing

    useEffect(() => {
        setPosition((previous) =>
            clampPosition(
                previous.x,
                previous.y,
                zoom
            )
        );

    }, [clampPosition, zoom]);

    // ==========================================
    // MOUSE WHEEL ZOOM
    // ==========================================

    useEffect(() => {
        const viewport = viewportRef.current;

        if (!isOpen || !viewport) return;

        const handleWheel = (event) => {
            event.preventDefault();

            const direction =
                event.deltaY < 0 ? 15 : -15;

            updateZoom(zoom + direction);
        };

        viewport.addEventListener(
            "wheel",
            handleWheel,
            { passive: false }
        );

        return () => {
            viewport.removeEventListener(
                "wheel",
                handleWheel
            );
        };

    }, [isOpen, zoom, updateZoom]);

    // ==========================================
    // MOUSE DRAGGING AND TOUCH PANNING
    // ==========================================

    const handlePointerDown = (event) => {
        if (zoom <= 100) return;

        if (
            event.pointerType === "mouse" &&
            event.button !== 0
        ) return;

        event.preventDefault();

        event.currentTarget.setPointerCapture(
            event.pointerId
        );

        dragRef.current = {
            pointerId: event.pointerId,
            startX: event.clientX,
            startY: event.clientY,
            originalX: position.x,
            originalY: position.y,
        };

        setDragging(true);
    };

    const handlePointerMove = (event) => {
        const drag = dragRef.current;

        if (!drag || drag.pointerId !== event.pointerId)
            return;

        const nextX =
            drag.originalX +
            event.clientX -
            drag.startX;

        const nextY =
            drag.originalY +
            event.clientY -
            drag.startY;

        setPosition(
            clampPosition(nextX, nextY, zoom)
        );
    };

    const handlePointerUp = (event) => {
        if (
            dragRef.current?.pointerId !== event.pointerId
        ) return;

        dragRef.current = null;

        setDragging(false);

        if (
            event.currentTarget.hasPointerCapture(
                event.pointerId
            )
        ) {
            event.currentTarget.releasePointerCapture(
                event.pointerId
            );
        }
    };

    // ==========================================
    // KEYBOARD ZOOM CONTROLS
    // ==========================================

    const handleKeyDown = (event) => {
        if (event.target.tagName === "INPUT") return;

        if (event.key === "+" || event.key === "=") {
            event.preventDefault();
            updateZoom(zoom + 25);
        }

        if (event.key === "-") {
            event.preventDefault();
            updateZoom(zoom - 25);
        }

        if (event.key === "0") {
            event.preventDefault();
            resetZoom();
        }

        const directions = {
            ArrowLeft: [40, 0],
            ArrowRight: [-40, 0],
            ArrowUp: [0, 40],
            ArrowDown: [0, -40],
        };

        if (directions[event.key] && zoom > 100) {
            event.preventDefault();

            const [dx, dy] = directions[event.key];

            setPosition((previous) =>
                clampPosition(
                    previous.x + dx,
                    previous.y + dy,
                    zoom
                )
            );
        }
    };

    // ==========================================
    // REUSABLE CONTROL BUTTON CLASSES
    // ==========================================

    const controlClasses = `
        flex h-10 w-10 shrink-0
        items-center justify-center
        rounded-lg border border-white/15
        bg-white/10 text-white
        cursor-pointer hover:bg-blue-700
        disabled:cursor-not-allowed
        disabled:opacity-35
        transition-colors duration-300
        focus-visible:outline-2
        focus-visible:outline-amber-300
    `;

    return (
        <>
            {/* ==================================
                CERTIFICATE SECTION
            ================================== */}

            <section
                ref={sectionRef}
                aria-labelledby="award-certificate-title"
                className="relative isolate overflow-hidden
                    border-t border-slate-100
                    bg-linear-to-b from-slate-50 to-white
                    px-4 sm:px-6 lg:px-12 xl:px-16
                    py-8 sm:py-12 lg:py-14"
            >

                {/* Decorative Background */}

                <div
                    aria-hidden="true"
                    className="absolute -top-40 -right-40
                        -z-10 hidden lg:block
                        h-96 w-96 rounded-full
                        bg-amber-100/40 blur-[100px]
                        pointer-events-none"
                />

                <div className="mx-auto max-w-[1200px]">

                    {/* Section Heading */}

                    <h2
                        id="award-certificate-title"
                        className="certificate-reveal
                            text-center text-2xl
                            sm:text-3xl lg:text-[36px]
                            font-bold tracking-tight
                            text-[#123453]"
                    >
                        Award Certificate
                    </h2>

                    <div
                        aria-hidden="true"
                        className="certificate-reveal
                            mx-auto mt-3 h-[3px] w-20
                            rounded-full bg-linear-to-r
                            from-[#123453]
                            via-amber-500 to-amber-300"
                    />

                    {awardsData.map((award) => {

                        const certificate =
                            award.certificate;

                        if (!certificate) return null;

                        return (
                            <div
                                key={award.id}
                                className="certificate-reveal
                                    mx-auto mt-7 sm:mt-9
                                    max-w-[800px]"
                            >

                                {/* Certificate Photograph */}

                                <figure
                                    className="relative
                                        overflow-hidden
                                        rounded-xl sm:rounded-2xl
                                        border border-amber-200
                                        bg-white p-2 sm:p-3
                                        shadow-[0_8px_35px_rgba(18,52,83,0.1)]"
                                >

                                    {certificate.image ? (

                                        <button
                                            type="button"
                                            onClick={(event) =>
                                                openCertificate(
                                                    certificate,
                                                    event
                                                )
                                            }
                                            aria-label="Enlarge award certificate"
                                            aria-haspopup="dialog"
                                            className="group relative
                                                block w-full
                                                overflow-hidden
                                                rounded-lg
                                                cursor-zoom-in
                                                focus-visible:outline-2
                                                focus-visible:outline-blue-600"
                                        >

                                            <img
                                                src={certificate.image}
                                                alt={certificate.alt}
                                                loading="lazy"
                                                decoding="async"
                                                className="block h-auto
                                                    w-full object-contain
                                                    motion-safe:group-hover:scale-[1.02]
                                                    transition-transform
                                                    duration-500
                                                    motion-reduce:transition-none"
                                            />

                                            {/* Enlarge Icon */}

                                            <span
                                                aria-hidden="true"
                                                className="absolute
                                                    right-3 top-3
                                                    flex h-11 w-11
                                                    items-center
                                                    justify-center
                                                    rounded-xl
                                                    bg-[#123453]/90
                                                    text-white
                                                    shadow-lg
                                                    group-hover:bg-blue-700
                                                    transition-colors
                                                    duration-300"
                                            >
                                                <Maximize2 size={20} />
                                            </span>

                                        </button>

                                    ) : (

                                        <div
                                            className="flex aspect-4/3
                                                flex-col items-center
                                                justify-center gap-3
                                                rounded-lg bg-slate-100"
                                        >

                                            <Award
                                                size={52}
                                                strokeWidth={1.2}
                                                aria-hidden="true"
                                                className="text-amber-600"
                                            />

                                            <p className="text-sm text-slate-500">
                                                Certificate unavailable
                                            </p>

                                        </div>

                                    )}

                                </figure>

                                {/* View Certificate Button */}

                                {certificate.image && (

                                    <div className="mt-5 flex justify-center">

                                        <button
                                            type="button"
                                            onClick={(event) =>
                                                openCertificate(
                                                    certificate,
                                                    event
                                                )
                                            }
                                            aria-haspopup="dialog"
                                            className="group relative
                                                isolate inline-flex
                                                items-center justify-center
                                                gap-2 overflow-hidden
                                                rounded-lg
                                                bg-linear-to-r
                                                from-[#123453]
                                                via-blue-800 to-blue-600
                                                px-5 py-3
                                                text-sm font-semibold
                                                text-white
                                                cursor-pointer
                                                shadow-md
                                                hover:shadow-lg
                                                motion-safe:hover:-translate-y-0.5
                                                transition-all duration-300
                                                focus-visible:outline-2
                                                focus-visible:outline-offset-4
                                                focus-visible:outline-blue-700
                                                motion-reduce:transition-none"
                                        >

                                            <span
                                                aria-hidden="true"
                                                className="absolute
                                                    top-0 -left-full
                                                    h-full w-[60%]
                                                    -skew-x-25
                                                    bg-linear-to-r
                                                    from-transparent
                                                    via-white/30
                                                    to-transparent
                                                    motion-safe:group-hover:left-[150%]
                                                    transition-all
                                                    duration-700"
                                            />

                                            View Certificate

                                            <Maximize2
                                                size={17}
                                                aria-hidden="true"
                                            />

                                        </button>

                                    </div>

                                )}

                            </div>
                        );
                    })}

                </div>

            </section>

            {/* ==================================
                CERTIFICATE PREVIEW MODAL
            ================================== */}

            <dialog
                ref={dialogRef}
                aria-labelledby="certificate-modal-title"
                onKeyDown={handleKeyDown}
                onCancel={(event) => {
                    event.preventDefault();
                    closeCertificate();
                }}
                onClick={(event) => {
                    if (event.target === event.currentTarget) {
                        closeCertificate();
                    }
                }}
                className="fixed inset-0 m-auto
                    h-[92dvh] w-[96vw]
                    max-h-none max-w-[1500px]
                    overflow-hidden
                    rounded-xl sm:rounded-2xl
                    border border-white/15
                    bg-[#071c30] p-0 text-white
                    shadow-2xl
                    backdrop:bg-black/85
                    backdrop:backdrop-blur-sm"
            >

                {activeCertificate && (

                    <div className="flex h-full min-h-0 flex-col">

                        {/* ======================
                            MODAL HEADER
                        ====================== */}

                        <header
                            className="flex shrink-0
                                items-center justify-between
                                gap-3 border-b border-white/10
                                px-3 py-3 sm:px-5"
                        >

                            <div className="flex min-w-0 items-center gap-3">

                                <div
                                    className="hidden sm:flex
                                        h-11 w-11 shrink-0
                                        items-center justify-center
                                        rounded-lg bg-white/10
                                        text-amber-300"
                                >
                                    <Award
                                        size={23}
                                        aria-hidden="true"
                                    />
                                </div>

                                <div className="min-w-0">

                                    <h2
                                        id="certificate-modal-title"
                                        className="truncate
                                            text-sm sm:text-base
                                            font-semibold"
                                    >
                                        {activeCertificate.title}
                                    </h2>

                                    <p className="mt-0.5 text-xs text-slate-400">
                                        Certificate Preview
                                    </p>

                                </div>

                            </div>

                            <button
                                type="button"
                                autoFocus
                                onClick={closeCertificate}
                                aria-label="Close certificate preview"
                                className="flex h-10 w-10
                                    shrink-0 items-center
                                    justify-center rounded-lg
                                    border border-white/15
                                    bg-white/10
                                    cursor-pointer
                                    hover:bg-red-600
                                    transition-colors
                                    duration-300
                                    focus-visible:outline-2
                                    focus-visible:outline-amber-300"
                            >
                                <X size={22} aria-hidden="true" />
                            </button>

                        </header>

                        {/* ======================
                            VIEWER BODY
                        ====================== */}

                        <div
                            className="flex min-h-0
                                flex-1 overflow-hidden"
                        >

                            {/* IMAGE VIEWPORT */}

                            <div
                                ref={viewportRef}
                                onPointerDown={handlePointerDown}
                                onPointerMove={handlePointerMove}
                                onPointerUp={handlePointerUp}
                                onPointerCancel={handlePointerUp}
                                onLostPointerCapture={() => {
                                    dragRef.current = null;
                                    setDragging(false);
                                }}
                                className={`relative min-h-0
                                    min-w-0 flex-1
                                    overflow-hidden
                                    touch-none select-none
                                    bg-black/40
                                    ${
                                        zoom > 100
                                            ? dragging
                                                ? "cursor-grabbing"
                                                : "cursor-grab"
                                            : "cursor-default"
                                    }`}
                            >

                                <img
                                    src={activeCertificate.image}
                                    alt={activeCertificate.alt}
                                    draggable={false}
                                    onLoad={(event) => {
                                        setImageSize({
                                            width:
                                                event.currentTarget.naturalWidth,
                                            height:
                                                event.currentTarget.naturalHeight,
                                        });
                                    }}
                                    style={{
                                        width: scaledWidth,
                                        height: scaledHeight,

                                        transform: `
                                            translate(
                                                calc(-50% + ${position.x}px),
                                                calc(-50% + ${position.y}px)
                                            )
                                        `,

                                        visibility:
                                            fitScale > 0
                                                ? "visible"
                                                : "hidden",
                                    }}
                                    className="absolute
                                        left-1/2 top-1/2
                                        block max-w-none
                                        max-h-none
                                        object-contain
                                        pointer-events-none"
                                />

                            </div>

                            {/* ==================
                                VERTICAL ZOOM BAR
                            ================== */}

                            <aside
                                aria-label="Certificate zoom controls"
                                className="flex w-14 sm:w-20
                                    shrink-0 flex-col
                                    items-center justify-center
                                    gap-2 sm:gap-4
                                    border-l border-white/10
                                    bg-[#123453]/50
                                    px-1.5 py-2 sm:py-4"
                            >

                                {/* Zoom In */}

                                <button
                                    type="button"
                                    onClick={() =>
                                        updateZoom(zoom + 25)
                                    }
                                    disabled={zoom >= MAX_ZOOM}
                                    aria-label="Zoom in"
                                    className={controlClasses}
                                >
                                    <Plus size={20} />
                                </button>

                                {/* Vertical Slider */}

                                <input
                                    type="range"
                                    min={MIN_ZOOM}
                                    max={MAX_ZOOM}
                                    step={5}
                                    value={zoom}
                                    onChange={(event) =>
                                        updateZoom(
                                            event.target.value
                                        )
                                    }
                                    aria-label="Certificate zoom level"
                                    aria-valuetext={`${zoom}%`}
                                    aria-orientation="vertical"
                                    className="h-full min-h-0
                                        max-h-[240px] w-5
                                        flex-1 cursor-pointer
                                        accent-amber-400
                                        [writing-mode:vertical-lr]
                                        [direction:rtl]
                                        focus-visible:outline-2
                                        focus-visible:outline-amber-300"
                                />

                                {/* Zoom Out */}

                                <button
                                    type="button"
                                    onClick={() =>
                                        updateZoom(zoom - 25)
                                    }
                                    disabled={zoom <= MIN_ZOOM}
                                    aria-label="Zoom out"
                                    className={controlClasses}
                                >
                                    <Minus size={20} />
                                </button>

                                {/* Zoom Percentage */}

                                <span
                                    className="text-xs sm:text-sm
                                        font-bold tabular-nums
                                        text-amber-300"
                                >
                                    {zoom}%
                                </span>

                                {/* Reset Zoom */}

                                <button
                                    type="button"
                                    onClick={resetZoom}
                                    aria-label="Reset certificate zoom"
                                    title="Reset zoom"
                                    className={controlClasses}
                                >
                                    <RotateCcw size={18} />
                                </button>

                            </aside>

                        </div>

                        {/* ======================
                            MODAL FOOTER
                        ====================== */}

                        <footer
                            className="flex shrink-0
                                flex-wrap items-center
                                justify-center gap-x-4 gap-y-1
                                border-t border-white/10
                                px-3 py-2.5
                                text-center text-[11px]
                                sm:text-xs text-slate-300"
                        >

                            <span className="inline-flex items-center gap-1.5">

                                <Move
                                    size={15}
                                    aria-hidden="true"
                                />

                                Drag to move when zoomed

                            </span>

                            <span className="hidden sm:inline">
                                Scroll to zoom
                            </span>

                            <span className="hidden md:inline">
                                Press Esc to close
                            </span>

                        </footer>

                    </div>

                )}

            </dialog>

        </>
    );
};

export default AwardCertificate;