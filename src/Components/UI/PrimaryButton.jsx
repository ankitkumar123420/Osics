 import React from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

const PrimaryButton = ({
    text,
    to,
    onClick,
    className = "",
    fullWidth = false,
    showIcon = true,
    type = "button",
}) => {

    const buttonClasses = `
        group/btn relative isolate
        z-10 shrink-0 overflow-hidden
        inline-flex items-center justify-center gap-2
        rounded-lg px-6 py-3.5
        text-sm font-semibold text-white
        whitespace-nowrap cursor-pointer
        bg-[#123453]
        bg-linear-to-r
        from-[#123453] via-blue-800 to-blue-600
        shadow-[0_4px_15px_rgba(18,52,83,0.25)]
        hover:shadow-[0_8px_25px_rgba(37,99,235,0.45)]
        hover:-translate-y-1
        active:scale-95
        transition-all duration-300
        focus-visible:outline-2
        focus-visible:outline-offset-4
        focus-visible:outline-[#123453]
        motion-reduce:transition-none
        motion-reduce:transform-none
        ${fullWidth ? "w-full" : "w-fit"}
        ${className}
    `;

    const content = (
        <>
            {/* Sliding Background */}
            <span
                aria-hidden="true"
                className="absolute inset-0 -z-10
                    bg-linear-to-r
                    from-[#0b253c] to-[#123453]
                    translate-y-full
                    group-hover/btn:translate-y-0
                    transition-transform duration-500
                    ease-out pointer-events-none
                    motion-reduce:transition-none"
            />

            {/* Shine Animation */}
            <span
                aria-hidden="true"
                className="absolute top-0
                    -left-full w-[60%] h-full
                    bg-linear-to-r
                    from-transparent
                    via-white/40
                    to-transparent
                    -skew-x-25
                    group-hover/btn:left-[150%]
                    transition-all duration-700
                    ease-out pointer-events-none
                    motion-reduce:transition-none"
            />

            {/* Dynamic Button Text */}
            <span className="relative z-10">
                {text}
            </span>

            {/* Optional Animated Icon */}
            {showIcon && (
                <ArrowUpRight
                    size={18}
                    aria-hidden="true"
                    className="relative z-10 shrink-0
                        transition-transform duration-300
                        group-hover/btn:translate-x-1
                        group-hover/btn:-translate-y-1
                        motion-reduce:transform-none"
                />
            )}
        </>
    );

    // Navigation Button
    if (to) {
        return (
            <Link
                to={to}
                onClick={onClick}
                className={buttonClasses}
            >
                {content}
            </Link>
        );
    }

    // Normal Action Button
    return (
        <button
            type={type}
            onClick={onClick}
            className={buttonClasses}
        >
            {content}
        </button>
    );
};

export default PrimaryButton;