import React, { useRef, useState } from "react";

import {
    UserRound,
    Mail,
    Phone,
    BriefcaseBusiness,
    Clock,
    Link2,
    MessageSquare,
    ArrowUpRight,
    Send,
    Paperclip,
    ChevronDown,
    Info,
} from "lucide-react";

import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import careersApplication from "../../assets/Careers/careers-application.webp";

import {
    experienceOptions,
    initialApplicationData,
    generateApplicationEmail,
} from "../../Data/careersData";

gsap.registerPlugin(useGSAP, ScrollTrigger);

// ==========================================
// REUSABLE INPUT STYLES
// ==========================================

const inputClasses = `
    peer block w-full min-w-0
    rounded-lg border border-slate-200
    bg-slate-50/70
    py-3.5 pl-11 pr-4
    text-base sm:text-sm text-[#123453]
    placeholder:text-slate-400
    outline-none
    hover:border-blue-300
    focus:border-blue-500
    focus:bg-white
    focus:ring-4 focus:ring-blue-500/10
    transition-all duration-300
    motion-reduce:transition-none
`;

const iconClasses = `
    pointer-events-none absolute
    left-3.5 top-1/2
    -translate-y-1/2
    text-slate-400
    peer-focus:text-blue-600
    transition-colors duration-300
`;

const labelClasses = `
    mb-2 block text-sm
    font-semibold text-[#123453]
`;

// ==========================================
// REUSABLE INPUT COMPONENT
// ==========================================

const FormInput = ({
    label,
    name,
    icon: Icon,
    required = false,
    ...props
}) => {
    return (
        <div className="min-w-0">

            <label
                htmlFor={name}
                className={labelClasses}
            >
                {label}

                {required && (
                    <span
                        aria-hidden="true"
                        className="ml-1 text-red-500"
                    >
                        *
                    </span>
                )}
            </label>

            <div className="relative">

                <input
                    id={name}
                    name={name}
                    required={required}
                    className={inputClasses}
                    {...props}
                />

                <Icon
                    size={19}
                    strokeWidth={1.7}
                    aria-hidden="true"
                    className={iconClasses}
                />

            </div>

        </div>
    );
};

// ==========================================
// MAIN COMPONENT
// ==========================================

const CareersForm = () => {
    const sectionRef = useRef(null);
    const formRef = useRef(null);

    const [formData, setFormData] = useState({
        ...initialApplicationData,
    });

    const [consent, setConsent] = useState(false);

    const [emailPrepared, setEmailPrepared] =
        useState(false);


    const [feedback, setFeedback] = useState("");

    // ==========================================
    // GSAP ANIMATIONS
    // ==========================================

    useGSAP(() => {
        const mm = gsap.matchMedia();

        mm.add(
            {
                desktop: "(min-width: 1024px)",
                mobile: "(max-width: 1023px)",
                reducedMotion:
                    "(prefers-reduced-motion: reduce)",
            },
            (context) => {
                const { desktop, reducedMotion } =
                    context.conditions;

                if (reducedMotion) return;

                const select =
                    gsap.utils.selector(sectionRef);

                // Heading animation

                gsap.from(select(".application-heading"), {
                    y: 25,
                    duration: 0.8,
                    stagger: 0.12,
                    ease: "power3.out",
                    clearProps: "transform",

                    scrollTrigger: {
                        trigger: sectionRef.current,
                        start: "top 85%",
                        once: true,
                    },
                });

                // Left image animation

                gsap.from(select(".application-image"), {
                    x: desktop ? -35 : 0,
                    y: desktop ? 0 : 25,
                    duration: 1,
                    ease: "power3.out",
                    clearProps: "transform",

                    scrollTrigger: {
                        trigger: ".application-layout",
                        start: "top 85%",
                        once: true,
                    },
                });

                // Form entrance

                gsap.from(select(".application-form"), {
                    x: desktop ? 35 : 0,
                    y: desktop ? 0 : 25,
                    duration: 1,
                    ease: "power3.out",
                    clearProps: "transform",

                    scrollTrigger: {
                        trigger: ".application-layout",
                        start: "top 85%",
                        once: true,
                    },
                });

                // Form field animations

                gsap.from(select(".application-field"), {
                    y: 15,
                    duration: 0.6,
                    stagger: 0.07,
                    ease: "power2.out",
                    clearProps: "transform",

                    scrollTrigger: {
                        trigger: formRef.current,
                        start: "top 90%",
                        once: true,
                    },
                });
            }
        );

        return () => mm.revert();

    }, { scope: sectionRef });

    // ==========================================
    // HANDLE INPUT CHANGES
    // ==========================================

    const handleChange = (event) => {
        const { name, value } = event.target;

        setFormData((previous) => ({
            ...previous,
            [name]: value,
        }));

        setEmailPrepared(false);
        setFeedback("");
    };

    // ==========================================
    // FORM VALIDATION
    // ==========================================

    const validateForm = () => {
        if (!formRef.current?.reportValidity()) {
            return false;
        }

        if (
            !formData.fullName.trim() ||
            !formData.position.trim()
        ) {
            setFeedback(
                "Please enter your full name and the position you are applying for."
            );

            return false;
        }

        if (!/^[^\s@]+@(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,63}$/i.test(formData.email.trim())) {
            setFeedback("Please enter a valid email address.");
            return false;
        }

        const phoneDigits = formData.phone.replace(
            /\D/g,
            ""
        );

        if (
            phoneDigits.length < 10 ||
            phoneDigits.length > 15
        ) {
            setFeedback(
                "Please enter a valid mobile number."
            );

            return false;
        }

        if (formData.resumeLink.trim()) {
            try {
                const url = new URL(
                    formData.resumeLink.trim()
                );

                if (
                    url.protocol !== "https:" &&
                    url.protocol !== "http:"
                ) {
                    throw new Error("Invalid URL");
                }
            } catch {
                setFeedback(
                    "Please enter a valid resume link starting with https:// or http://."
                );

                return false;
            }
        }

        if (!consent) {
            setFeedback(
                "Please provide consent to share your application details."
            );

            return false;
        }

        setFeedback("");

        return true;
    };

    // ==========================================
    // OPEN EMAIL APPLICATION
    // ==========================================

    const handleSubmit = (event) => {
        event.preventDefault();
        if (!validateForm()) return;

        const { mailtoLink } = generateApplicationEmail({
            ...formData,
            email: formData.email.trim(),
        });

        setEmailPrepared(true);
        window.location.href = mailtoLink;
    };

    return (
        <section
            id="career-application"
            ref={sectionRef}
            tabIndex={-1}
            aria-labelledby="career-application-title"
            className="relative isolate overflow-hidden
                scroll-mt-[110px]
                border-t border-slate-100
                bg-linear-to-b from-slate-50 to-white
                px-4 sm:px-6 lg:px-12 xl:px-16
                py-10 sm:py-14 lg:py-18
                focus:outline-none"
        >

            {/* ======================================
                DECORATIVE BACKGROUND
            ====================================== */}

            <div
                aria-hidden="true"
                className="absolute -top-40 -right-40
                    -z-10 hidden lg:block
                    h-[450px] w-[450px]
                    rounded-full bg-blue-100/50
                    blur-[100px] pointer-events-none"
            />

            <div
                aria-hidden="true"
                className="absolute -bottom-40 -left-40
                    -z-10 hidden lg:block
                    h-96 w-96 rounded-full
                    bg-sky-100/60 blur-[100px]
                    pointer-events-none"
            />

            <div className="mx-auto max-w-[1440px]">

                {/* ==================================
                    SECTION HEADING
                ================================== */}

                <div className="mx-auto max-w-3xl text-center">

                    <span
                        className="application-heading
                            inline-flex items-center gap-2
                            rounded-full border border-blue-100
                            bg-blue-50 px-4 py-2
                            text-[11px] sm:text-xs
                            font-bold uppercase
                            tracking-[0.16em] text-blue-700"
                    >
                        <BriefcaseBusiness
                            size={16}
                            aria-hidden="true"
                        />

                        Career Opportunities

                    </span>

                    <h2
                        id="career-application-title"
                        className="application-heading
                            mt-4 text-[28px]
                            sm:text-[36px] lg:text-[44px]
                            font-bold leading-tight
                            tracking-tight text-[#123453]"
                    >

                        Start Your Journey{" "}

                        <span
                            className="bg-linear-to-r
                                from-blue-700 to-sky-500
                                bg-clip-text text-transparent"
                        >
                            With Us
                        </span>

                    </h2>

                    <div
                        aria-hidden="true"
                        className="application-heading
                            mt-4 flex justify-center gap-1.5"
                    >
                        <span className="h-[3px] w-10 rounded-full bg-[#123453]" />

                        <span className="h-[3px] w-5 rounded-full bg-sky-400" />

                        <span className="h-[3px] w-10 rounded-full bg-blue-600" />
                    </div>

                    <p
                        className="application-heading
                            mx-auto mt-4 max-w-2xl
                            text-sm sm:text-base
                            lg:text-[17px]
                            leading-relaxed text-slate-600"
                    >
                        Take the next step in your professional
                        journey. Share your details with our
                        recruitment team and explore opportunities
                        at OSICS.
                    </p>

                </div>

                {/* ==================================
                    MAIN APPLICATION LAYOUT
                ================================== */}

                <div
                    className="application-layout
                        mt-8 sm:mt-10 lg:mt-12
                        grid grid-cols-1
                        lg:grid-cols-[0.85fr_1.15fr]
                        items-stretch gap-5 lg:gap-8"
                >

                    {/* ==============================
                        LEFT IMAGE SECTION
                    ============================== */}

                    <div
                        className="application-image
                            group relative isolate
                            self-start min-w-0
                            overflow-hidden
                            rounded-2xl lg:rounded-3xl
                            bg-[#123453]
                            shadow-[0_10px_40px_rgba(18,52,83,0.15)]"
                    >

                        <img
                            src={careersApplication}
                            alt="Engineering professionals collaborating at an infrastructure project site"
                            loading="lazy"
                            decoding="async"
                            className="block w-full h-auto max-h-[420px] lg:max-h-[520px] object-contain
                                motion-safe:group-hover:scale-[1.01]
                                transition-transform
                                duration-1000 ease-out
                                motion-reduce:transition-none"
                        />

                        {/* Image Overlay */}

                        <div
                            aria-hidden="true"
                            className="absolute inset-0 -z-10
                                bg-linear-to-t
                                from-[#071c30]/95
                                via-[#071c30]/35
                                to-[#071c30]/5"
                        />

                        {/* Decorative Circles */}

                        <div
                            aria-hidden="true"
                            className="absolute -top-20 -right-20
                                h-60 w-60 rounded-full
                                border border-white/20
                                motion-safe:group-hover:scale-125
                                transition-transform duration-700
                                pointer-events-none"
                        />

                        <div
                            aria-hidden="true"
                            className="absolute -top-28 -right-28
                                h-76 w-76 rounded-full
                                border border-white/10
                                motion-safe:group-hover:scale-125
                                transition-transform duration-700
                                pointer-events-none"
                        />

                        {/* Image Content */}

                        <div
                            className="relative flex bg-[#123453]
                                flex-col justify-end
                                p-5 sm:p-8 lg:p-10"
                        >

                            <div
                                className="flex h-12 w-12
                                    items-center justify-center
                                    rounded-xl border border-white/25
                                    bg-white/10 text-sky-300
                                    backdrop-blur-md
                                    motion-safe:group-hover:-translate-y-1
                                    transition-transform duration-500"
                            >
                                <BriefcaseBusiness
                                    size={25}
                                    aria-hidden="true"
                                />
                            </div>

                            <h3
                                className="mt-4 text-2xl
                                    sm:text-3xl xl:text-[36px]
                                    font-bold leading-tight text-white"
                            >
                                Your Talent.
                                <span className="block text-sky-300">
                                    Our Shared Future.
                                </span>
                            </h3>

                            <div
                                aria-hidden="true"
                                className="mt-4 h-[3px] w-14
                                    rounded-full bg-sky-400
                                    group-hover:w-24
                                    transition-all duration-500"
                            />

                            <p
                                className="mt-4 max-w-md
                                    text-sm sm:text-base
                                    leading-relaxed text-slate-200"
                            >
                                Bring your knowledge, passion and
                                ideas to infrastructure and
                                engineering consultancy.
                            </p>

                        </div>

                    </div>

                    {/* ==============================
                        RIGHT APPLICATION FORM
                    ============================== */}

                    <div
                        className="application-form
                            min-w-0 rounded-2xl
                            lg:rounded-3xl
                            border border-slate-200
                            bg-white p-5 sm:p-7 lg:p-8
                            shadow-[0_10px_40px_rgba(18,52,83,0.08)]"
                    >

                        {/* Form Heading */}

                        <div
                            className="flex items-center gap-3
                                border-b border-slate-100 pb-5"
                        >

                            <div
                                className="flex h-12 w-12
                                    shrink-0 items-center
                                    justify-center rounded-xl
                                    bg-blue-50 text-blue-700"
                            >
                                <Send
                                    size={23}
                                    strokeWidth={1.8}
                                    aria-hidden="true"
                                />
                            </div>

                            <div>

                                <h3
                                    className="text-xl sm:text-2xl
                                        font-bold text-[#123453]"
                                >
                                    Application Form
                                </h3>

                                <p className="mt-1 text-xs sm:text-sm text-slate-500">
                                    Fields marked with * are required.
                                </p>

                            </div>

                        </div>

                        <form
                            ref={formRef}
                            onSubmit={handleSubmit}
                            className="mt-6"
                        >

                            {/* ======================
                                FORM INPUT GRID
                            ====================== */}

                            <div
                                className="grid grid-cols-1
                                    sm:grid-cols-2
                                    gap-x-5 gap-y-5"
                            >

                                {/* Full Name */}

                                <div className="application-field">

                                    <FormInput
                                        label="Full Name"
                                        name="fullName"
                                        icon={UserRound}
                                        type="text"
                                        placeholder="Enter your full name"
                                        autoComplete="name"
                                        maxLength={100}
                                        value={formData.fullName}
                                        onChange={handleChange}
                                        required
                                    />

                                </div>

                                {/* Email Address */}

                                <div className="application-field">

                                    <FormInput
                                        label="Email Address"
                                        name="email"
                                        icon={Mail}
                                        type="email"
                                        placeholder="Enter your email"
                                        autoComplete="email"
                                        maxLength={150}
                                        value={formData.email}
                                        onChange={handleChange}
                                        required
                                    />

                                </div>

                                {/* Mobile Number */}

                                <div className="application-field">

                                    <FormInput
                                        label="Mobile Number"
                                        name="phone"
                                        icon={Phone}
                                        type="tel"
                                        inputMode="tel"
                                        placeholder="+91 XXXXX XXXXX"
                                        autoComplete="tel"
                                        maxLength={22}
                                        pattern={String.raw`[+0-9\s\(\)\.\-]{10,22}`}
                                        value={formData.phone}
                                        onChange={handleChange}
                                        required
                                    />

                                </div>

                                {/* Position */}

                                <div className="application-field">

                                    <FormInput
                                        label="Position Applied For"
                                        name="position"
                                        icon={BriefcaseBusiness}
                                        type="text"
                                        placeholder="e.g. Civil Engineer"
                                        maxLength={100}
                                        value={formData.position}
                                        onChange={handleChange}
                                        required
                                    />

                                </div>

                                {/* Experience */}

                                <div className="application-field min-w-0">

                                    <label
                                        htmlFor="experience"
                                        className={labelClasses}
                                    >
                                        Work Experience

                                        <span
                                            aria-hidden="true"
                                            className="ml-1 text-red-500"
                                        >
                                            *
                                        </span>

                                    </label>

                                    <div className="relative">

                                        <select
                                            id="experience"
                                            name="experience"
                                            value={formData.experience}
                                            onChange={handleChange}
                                            required
                                            className={`${inputClasses}
                                                appearance-none
                                                cursor-pointer pr-10`}
                                        >

                                            <option value="" disabled>
                                                Select experience
                                            </option>

                                            {experienceOptions.map(
                                                (experience) => (
                                                    <option
                                                        key={experience}
                                                        value={experience}
                                                    >
                                                        {experience}
                                                    </option>
                                                )
                                            )}

                                        </select>

                                        <Clock
                                            size={19}
                                            aria-hidden="true"
                                            className={iconClasses}
                                        />

                                        <ChevronDown
                                            size={18}
                                            aria-hidden="true"
                                            className="absolute right-3
                                                top-1/2 -translate-y-1/2
                                                pointer-events-none
                                                text-slate-400"
                                        />

                                    </div>

                                </div>

                                {/* Resume Link */}

                                <div className="application-field">

                                    <FormInput
                                        label="Resume Link (Optional)"
                                        name="resumeLink"
                                        icon={Link2}
                                        type="url"
                                        placeholder="https://..."
                                        maxLength={500}
                                        value={formData.resumeLink}
                                        onChange={handleChange}
                                        aria-describedby="resume-help"
                                    />

                                </div>

                                {/* Additional Message */}

                                <div
                                    className="application-field
                                        min-w-0 sm:col-span-2"
                                >

                                    <label
                                        htmlFor="message"
                                        className={labelClasses}
                                    >
                                        Additional Message (Optional)
                                    </label>

                                    <div className="relative">

                                        <textarea
                                            id="message"
                                            name="message"
                                            rows={4}
                                            maxLength={500}
                                            value={formData.message}
                                            onChange={handleChange}
                                            placeholder="Tell us briefly about yourself..."
                                            className={`${inputClasses}
                                                min-h-[110px]
                                                resize-y`}
                                        />

                                        <MessageSquare
                                            size={19}
                                            aria-hidden="true"
                                            className="absolute left-3.5
                                                top-4 pointer-events-none
                                                text-slate-400
                                                peer-focus:text-blue-600
                                                transition-colors duration-300"
                                        />

                                    </div>

                                    <p
                                        className="mt-1.5 text-right
                                            text-xs text-slate-500"
                                    >
                                        {formData.message.length}/500
                                    </p>

                                </div>

                            </div>

                            {/* ======================
                                RESUME INSTRUCTIONS
                            ====================== */}

                            <div
                                id="resume-help"
                                className="application-field
                                    mt-5 flex items-start gap-3
                                    rounded-xl border border-blue-100
                                    bg-blue-50/70 p-3.5 sm:p-4"
                            >

                                <Paperclip
                                    size={21}
                                    aria-hidden="true"
                                    className="mt-0.5 shrink-0 text-blue-700"
                                />

                                <div>

                                    <p
                                        className="text-sm font-semibold
                                            text-[#123453]"
                                    >
                                        Attach Your Resume
                                    </p>

                                    <p
                                        className="mt-1 text-xs
                                            sm:text-sm leading-relaxed
                                            text-slate-600"
                                    >
                                        You can provide a resume link
                                        above or attach your PDF, DOC
                                        or DOCX resume directly after
                                        your email application opens.
                                    </p>

                                </div>

                            </div>

                            {/* ======================
                                CONSENT CHECKBOX
                            ====================== */}

                            <label
                                className="application-field
                                    mt-5 flex cursor-pointer
                                    items-start gap-3"
                            >

                                <input
                                    type="checkbox"
                                    checked={consent}
                                    onChange={(event) => {
                                        setConsent(event.target.checked);
                                        setFeedback("");
                                    }}
                                    required
                                    className="mt-0.5 h-5 w-5
                                        shrink-0 cursor-pointer
                                        accent-blue-700
                                        focus-visible:outline-2
                                        focus-visible:outline-blue-600"
                                />

                                <span
                                    className="text-xs sm:text-sm
                                        leading-relaxed text-slate-600"
                                >
                                    I agree to share my application
                                    details with OSICS for recruitment
                                    purposes.
                                </span>

                            </label>

                            {/* ======================
                                SUBMIT BUTTON
                            ====================== */}

                            <button
                                type="submit"
                                className="application-field
                                    group relative isolate
                                    mt-6 flex w-full
                                    items-center justify-center
                                    gap-3 overflow-hidden
                                    rounded-xl
                                    bg-linear-to-r
                                    from-[#123453]
                                    via-blue-800 to-blue-600
                                    px-5 py-4
                                    text-sm sm:text-base
                                    font-semibold text-white
                                    cursor-pointer
                                    shadow-[0_5px_20px_rgba(37,99,235,0.25)]
                                    hover:shadow-[0_8px_30px_rgba(37,99,235,0.40)]
                                    motion-safe:hover:-translate-y-0.5
                                    transition-all duration-300
                                    focus-visible:outline-2
                                    focus-visible:outline-offset-4
                                    focus-visible:outline-blue-700
                                    motion-reduce:transition-none"
                            >

                                {/* Hover Gradient */}

                                <span
                                    aria-hidden="true"
                                    className="absolute inset-0
                                        -z-10 translate-y-full
                                        bg-linear-to-r
                                        from-[#071c30] to-[#123453]
                                        group-hover:translate-y-0
                                        transition-transform duration-500
                                        motion-reduce:transition-none"
                                />

                                {/* Shine Effect */}

                                <span
                                    aria-hidden="true"
                                    className="absolute -left-full
                                        top-0 h-full w-[60%]
                                        -skew-x-25
                                        bg-linear-to-r
                                        from-transparent
                                        via-white/35 to-transparent
                                        motion-safe:group-hover:left-[150%]
                                        transition-all duration-700"
                                />

                                <Send
                                    size={19}
                                    aria-hidden="true"
                                />

                                Apply via Email

                                <ArrowUpRight
                                    size={19}
                                    aria-hidden="true"
                                    className="motion-safe:group-hover:translate-x-1
                                        motion-safe:group-hover:-translate-y-1
                                        transition-transform duration-300"
                                />

                            </button>


                            {/* Email Explanation */}

                            <p
                                className="mt-3 text-center
                                    text-xs leading-relaxed
                                    text-slate-500"
                            >
                                Opens your email application with
                                your details automatically filled in.
                            </p>

                            {/* ======================
                                EMAIL STATUS
                            ====================== */}

                            {emailPrepared && (

                                <div
                                    role="status"
                                    className="mt-4 flex items-start
                                        gap-3 rounded-xl
                                        border border-blue-200
                                        bg-blue-50 p-4"
                                >

                                    <Info
                                        size={21}
                                        aria-hidden="true"
                                        className="shrink-0 text-blue-700"
                                    />

                                    <div>

                                        <p
                                            className="text-sm font-bold
                                                text-blue-800"
                                        >
                                            Your application is ready
                                        </p>

                                        <p
                                            className="mt-1 text-xs
                                                sm:text-sm leading-relaxed
                                                text-blue-700"
                                        >
                                            Complete your application
                                            by attaching your resume
                                            and clicking Send in your
                                            email application.
                                            If it did not open, configure an email application and try again.
                                        </p>

                                    </div>

                                </div>

                            )}

                            {/* Validation Feedback */}

                            {feedback && (

                                <p
                                    role="status"
                                    className="mt-4 rounded-lg border p-3 text-sm leading-relaxed border-amber-200 bg-amber-50 text-amber-800"
                                >
                                    {feedback}
                                </p>

                            )}

                        </form>

                    </div>

                </div>

            </div>

        </section>
    );
};

export default CareersForm;