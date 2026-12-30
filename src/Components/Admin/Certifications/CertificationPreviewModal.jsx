import { useEffect, useRef, useState } from "react";

import {
  Award,
  X,
  ZoomIn,
  ZoomOut,
  RotateCcw,
  Maximize2,
  ImageOff,
} from "lucide-react";

import gsap from "gsap";

const MIN_ZOOM = 100;
const MAX_ZOOM = 500;
const ZOOM_STEP = 25;

const controlClasses = `
  flex h-10 w-10 shrink-0 items-center
  justify-center rounded-xl
  border border-slate-200 bg-white
  text-[#07566B] transition-colors
  enabled:cursor-pointer
  enabled:hover:bg-[#087F9C]/10
  disabled:cursor-not-allowed
  disabled:opacity-40
  focus-visible:outline-2
  focus-visible:outline-[#087F9C]
`;

const CertificationPreviewModal = ({
  certification,
  onClose,
}) => {
  const dialogRef = useRef(null);
  const contentRef = useRef(null);
  const viewerRef = useRef(null);
  const viewportRef = useRef(null);
  const dragRef = useRef(null);

  const [zoom, setZoom] = useState(100);
  const [imageError, setImageError] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [viewerSize, setViewerSize] = useState({
    width: 0,
    height: 0,
  });

  const [imageSize, setImageSize] = useState({
    width: 0,
    height: 0,
  });

  const clampZoom = (value) =>
    Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, value));

  // Open the native dialog.
  useEffect(() => {
    const dialog = dialogRef.current;

    if (!dialog || !certification) return;

    if (!dialog.open) {
      dialog.showModal();
    }

    const context = gsap.context(() => {
      if (
        !window.matchMedia(
          "(prefers-reduced-motion: reduce)"
        ).matches
      ) {
        gsap.fromTo(
          contentRef.current,
          {
            opacity: 0,
            scale: 0.97,
            y: 15,
          },
          {
            opacity: 1,
            scale: 1,
            y: 0,
            duration: 0.4,
            ease: "power3.out",
            clearProps: "transform,opacity",
          }
        );
      }
    }, dialog);

    return () => {
      context.revert();

      if (dialog.open) {
        dialog.close();
      }
    };
  }, [certification]);

  // Measure the fixed outer viewport, not the scrolling element.
  // Scrollbars and image dimensions cannot resize this viewport.
  useEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport) return;

    const updateSize = () => {
      const width = viewport.clientWidth;
      const height = viewport.clientHeight;
      setViewerSize((previous) =>
        previous.width === width && previous.height === height
          ? previous
          : { width, height }
      );
    };

    updateSize();
    const observer = new ResizeObserver(updateSize);
    observer.observe(viewport);
    return () => observer.disconnect();
  }, []);

  // Mouse wheel zoom.
  useEffect(() => {
    const viewer = viewerRef.current;

    if (!viewer) return;

    const handleWheel = (e) => {
      if (imageError || !certification?.image) return;

      e.preventDefault();

      setZoom((previous) =>
        clampZoom(
          previous + (e.deltaY < 0 ? ZOOM_STEP : -ZOOM_STEP)
        )
      );
    };

    viewer.addEventListener("wheel", handleWheel, {
      passive: false,
    });

    return () => {
      viewer.removeEventListener("wheel", handleWheel);
    };
  }, [imageError, certification]);

  // Calculate image dimensions while preserving aspect ratio.
  const fitScale =
    imageSize.width && imageSize.height && viewerSize.width && viewerSize.height
      ? Math.min(
          Math.max(1, viewerSize.width - 32) /
            imageSize.width,
          Math.max(1, viewerSize.height - 32) /
            imageSize.height
        )
      : 0;

  const displayedWidth =
    imageSize.width * fitScale * (zoom / 100);

  const displayedHeight =
    imageSize.height * fitScale * (zoom / 100);

  // Reset zoom and scroll position.
  const resetZoom = () => {
    setZoom(100);

    viewerRef.current?.scrollTo({
      top: 0,
      left: 0,
      behavior: "instant",
    });
  };

  // Start dragging the zoomed image.
  const handlePointerDown = (e) => {
    if (
      zoom <= 100 ||
      imageError ||
      e.pointerType === "touch" ||
      e.button !== 0
    ) {
      return;
    }

    const viewer = viewerRef.current;

    if (!viewer) return;

    dragRef.current = {
      x: e.clientX,
      y: e.clientY,
      scrollLeft: viewer.scrollLeft,
      scrollTop: viewer.scrollTop,
    };

    viewer.setPointerCapture(e.pointerId);

    setDragging(true);
  };

  // Move the zoomed image.
  const handlePointerMove = (e) => {
    const viewer = viewerRef.current;
    const drag = dragRef.current;

    if (!viewer || !drag) return;

    viewer.scrollLeft =
      drag.scrollLeft - (e.clientX - drag.x);

    viewer.scrollTop =
      drag.scrollTop - (e.clientY - drag.y);
  };

  // Stop dragging.
  const handlePointerUp = (e) => {
    const viewer = viewerRef.current;

    if (viewer?.hasPointerCapture(e.pointerId)) {
      viewer.releasePointerCapture(e.pointerId);
    }

    dragRef.current = null;

    setDragging(false);
  };

  if (!certification) return null;

  const hasImage = Boolean(
    certification.image && !imageError
  );

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="certificate-preview-title"
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
      className="
        fixed inset-0 m-auto
        w-[calc(100%-1.5rem)] max-w-[1100px]
        max-h-[calc(100dvh-1.5rem)]
        overflow-hidden rounded-2xl
        border-0 bg-transparent p-0
        shadow-2xl
        backdrop:bg-[#032F40]/60
        backdrop:backdrop-blur-sm
      "
    >
      <div
        ref={contentRef}
        className="
          flex h-[85dvh] max-h-[850px]
          min-h-0 flex-col
          overflow-hidden rounded-2xl bg-white
        "
      >
        {/* =====================================
            MODAL HEADER
        ===================================== */}

        <header
          className="
            flex shrink-0 items-center
            justify-between gap-3
            border-b border-slate-200
            bg-linear-to-br
            from-white to-[#E5F4F7]
            p-4 sm:px-6
          "
        >
          <div className="flex min-w-0 items-center gap-3">
            <div
              className="
                flex h-11 w-11 shrink-0
                items-center justify-center
                rounded-xl bg-[#B5A04C]/15
                text-[#948035]
              "
            >
              <Award size={24} aria-hidden="true" />
            </div>

            <div className="min-w-0">
              <h2
                id="certificate-preview-title"
                className="
                  truncate text-base font-bold
                  text-[#063D4E] sm:text-lg
                "
              >
                {certification.title}
              </h2>

              <p className="mt-1 truncate text-xs text-slate-500">
                {certification.category ||
                  "Company Certification"}
              </p>
            </div>
          </div>

          <button
            type="button"
            autoFocus
            onClick={onClose}
            aria-label="Close certificate preview"
            className="
              flex h-10 w-10 shrink-0
              cursor-pointer items-center
              justify-center rounded-xl
              border border-slate-200
              bg-white text-slate-500
              transition-colors
              hover:bg-red-50 hover:text-red-600
              focus-visible:outline-2
              focus-visible:outline-[#087F9C]
            "
          >
            <X size={21} aria-hidden="true" />
          </button>
        </header>

        {/* =====================================
            ZOOM TOOLBAR
        ===================================== */}

        <div
          className="
            flex shrink-0 flex-wrap
            items-center justify-center gap-2
            border-b border-slate-200
            bg-white px-3 py-3 sm:gap-3
          "
        >
          {/* Zoom out */}
          <button
            type="button"
            onClick={() =>
              setZoom((previous) =>
                clampZoom(previous - ZOOM_STEP)
              )
            }
            disabled={zoom <= MIN_ZOOM || !hasImage}
            aria-label="Zoom out"
            className={controlClasses}
          >
            <ZoomOut size={19} aria-hidden="true" />
          </button>

          {/* Zoom percentage */}
          <span
            aria-live="polite"
            className="
              min-w-12 text-center text-sm
              font-semibold tabular-nums
              text-[#063D4E]
            "
          >
            {zoom}%
          </span>

          {/* Zoom slider */}
          <input
            type="range"
            min={MIN_ZOOM}
            max={MAX_ZOOM}
            step={ZOOM_STEP}
            value={zoom}
            disabled={!hasImage}
            onChange={(e) =>
              setZoom(Number(e.target.value))
            }
            aria-label="Certificate zoom level"
            aria-valuetext={`${zoom} percent`}
            className="
              w-20 cursor-pointer
              accent-[#087F9C]
              disabled:opacity-40
              sm:w-40
            "
          />

          {/* Zoom in */}
          <button
            type="button"
            onClick={() =>
              setZoom((previous) =>
                clampZoom(previous + ZOOM_STEP)
              )
            }
            disabled={zoom >= MAX_ZOOM || !hasImage}
            aria-label="Zoom in"
            className={controlClasses}
          >
            <ZoomIn size={19} aria-hidden="true" />
          </button>

          <div className="mx-1 h-7 w-px bg-slate-200" />

          {/* Reset zoom */}
          <button
            type="button"
            onClick={resetZoom}
            disabled={!hasImage}
            aria-label="Reset zoom"
            title="Reset zoom"
            className={controlClasses}
          >
            <RotateCcw size={18} aria-hidden="true" />
          </button>

          {/* Fit to viewer */}
          <button
            type="button"
            onClick={resetZoom}
            disabled={!hasImage}
            aria-label="Fit certificate to viewer"
            title="Fit to viewer"
            className={controlClasses}
          >
            <Maximize2 size={18} aria-hidden="true" />
          </button>
        </div>

        {/* =====================================
            CERTIFICATE VIEWER
        ===================================== */}

        <div
          ref={viewportRef}
          className="relative min-h-0 min-w-0 flex-1 overflow-hidden bg-[#E8EEF1]"
        >
        <div
          ref={viewerRef}
          role="region"
          aria-label="Certificate image viewer"
          tabIndex={0}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          onLostPointerCapture={() => {
            dragRef.current = null;
            setDragging(false);
          }}
          className={`
            absolute inset-0 min-h-0 min-w-0
            overscroll-contain
            ${zoom > 100 && hasImage ? "overflow-auto" : "overflow-hidden"}
            bg-[#E8EEF1]
            focus-visible:outline-2
            focus-visible:outline-inset
            focus-visible:outline-[#087F9C]
            ${
              zoom > 100 && hasImage
                ? dragging
                  ? "cursor-grabbing"
                  : "cursor-grab"
                : "cursor-default"
            }
          `}
        >
          {hasImage ? (
            <div
              className="
                box-border flex min-h-full min-w-full
                items-center justify-center p-4
              "
              style={{
                width: zoom === 100 ? "100%" : `max(100%, ${Math.ceil(displayedWidth) + 32}px)`,
                height: zoom === 100 ? "100%" : `max(100%, ${Math.ceil(displayedHeight) + 32}px)`,
              }}
            >
              <img
                src={certification.image}
                alt={`${certification.title} certificate document`}
                draggable={false}
                onLoad={(e) => {
                  setImageSize({
                    width: e.currentTarget.naturalWidth,
                    height: e.currentTarget.naturalHeight,
                  });
                }}
                onError={() => setImageError(true)}
                style={{
                  width: displayedWidth || "auto",
                  height: displayedHeight || "auto",
                  visibility: fitScale ? "visible" : "hidden",
                }}
                className="
                  block max-w-none shrink-0
                  select-none bg-white
                  object-contain
                  shadow-[0_8px_30px_rgba(3,47,64,0.15)]
                "
              />
            </div>
          ) : (
            <div
              className="
                flex h-full min-h-40
                flex-col items-center
                justify-center gap-3 p-5
                text-center text-slate-500
              "
            >
              <ImageOff
                size={40}
                strokeWidth={1.5}
                aria-hidden="true"
              />

              <p className="text-sm font-medium">
                Certificate image unavailable
              </p>
            </div>
          )}
        </div>

        </div>

        {/* =====================================
            MODAL FOOTER
        ===================================== */}

        <footer
          className="
            flex shrink-0 flex-wrap
            items-center justify-between gap-2
            border-t border-slate-200
            bg-white px-4 py-3 sm:px-6
          "
        >
          <p className="hidden text-xs text-slate-500 sm:block">
            Scroll to zoom. Drag to move the zoomed image.
          </p>

          <p className="text-xs text-slate-500 sm:hidden">
            Use zoom controls and swipe to move.
          </p>

          <button
            type="button"
            onClick={onClose}
            className="
              cursor-pointer rounded-lg
              bg-[#07566B] px-4 py-2
              text-xs font-semibold text-white
              transition-colors
              hover:bg-[#063D4E]
              focus-visible:outline-2
              focus-visible:outline-offset-2
              focus-visible:outline-[#087F9C]
            "
          >
            Close Preview
          </button>
        </footer>
      </div>
    </dialog>
  );
};

export default CertificationPreviewModal;