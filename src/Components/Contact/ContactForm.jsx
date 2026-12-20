import React, { useRef, useState } from "react";
import { Link } from "react-router-dom";

import {
    UserRound,
    Mail,
    Phone,
    Building2,
    MapPin,
    ChevronDown,
    MessageSquare,
    Send,
    ArrowUpRight,
    CheckCircle2,
    Info,
} from "lucide-react";

import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import contactImage from "../../assets/Contact/contact-enquiry.webp";

import {
    contactData,
    contactLinks,
    initialContactData,
    enquiryOptions,
    generateContactEmail,
} from "../../Data/contactData";

gsap.registerPlugin(useGSAP, ScrollTrigger);


// ==========================================
// REUSABLE STYLES
// ==========================================

const inputClasses = `
    peer block w-full min-w-0
    rounded-lg border border-slate-200
    bg-slate-50/70
    py-2.5 pl-11 pr-4
    text-base sm:text-sm
    text-[#123453]
    placeholder:text-slate-400
    hover:border-blue-300
    focus:border-blue-500
    focus:bg-white
    focus:outline-none
    focus:ring-4 focus:ring-blue-500/10
    transition-all duration-300
    motion-reduce:transition-none
`;

const iconClasses = `
    pointer-events-none
    absolute left-3.5 top-1/2
    -translate-y-1/2
    text-slate-400
    peer-focus:text-blue-600
    transition-colors duration-300
`;

const labelClasses = `
    mb-1.5 block text-sm
    font-semibold text-[#123453]
`;


// ==========================================
// REUSABLE INPUT COMPONENT
// ==========================================

const FormInput = ({
    label,
    icon: Icon,
    required = false,
    ...props
}) => {

    return (
        <div className="contact-form-field min-w-0">

            <label
                htmlFor={props.id}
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
                    {...props}
                    required={required}
                    className={inputClasses}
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
// CONTACT FORM COMPONENT
// ==========================================

const ContactForm = () => {

    const sectionRef = useRef(null);
    const formRef = useRef(null);

    const [formData, setFormData] = useState({
        ...initialContactData,
    });

    const [consent, setConsent] = useState(false);

    const [emailPrepared, setEmailPrepared] =
        useState(false);

    const [feedback, setFeedback] = useState("");

    const [preparedEmailLink, setPreparedEmailLink] =
        useState("");



    // ======================================
    // GSAP ANIMATIONS
    // ======================================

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

                gsap.from(
                    select(".contact-form-heading"),
                    {
                        y: 25,
                        stagger: 0.12,
                        duration: 0.8,
                        ease: "power3.out",
                        clearProps: "transform",

                        scrollTrigger: {
                            trigger: sectionRef.current,
                            start: "top 88%",
                            once: true,
                        },
                    }
                );


                // Image entrance

                gsap.from(
                    select(".contact-form-image"),
                    {
                        x: desktop ? -35 : 0,
                        y: desktop ? 0 : 25,
                        duration: 0.9,
                        ease: "power3.out",
                        clearProps: "transform",

                        scrollTrigger: {
                            trigger: select(
                                ".contact-form-image"
                            )[0],
                            start: "top 90%",
                            once: true,
                        },
                    }
                );


                // Form entrance

                gsap.from(
                    select(".contact-form-container"),
                    {
                        x: desktop ? 35 : 0,
                        y: desktop ? 0 : 25,
                        duration: 0.9,
                        ease: "power3.out",
                        clearProps: "transform",

                        scrollTrigger: {
                            trigger: select(
                                ".contact-form-container"
                            )[0],
                            start: "top 90%",
                            once: true,
                        },
                    }
                );


                // Input field animation

                gsap.from(
                    select(".contact-form-field"),
                    {
                        y: 15,
                        stagger: 0.07,
                        duration: 0.65,
                        ease: "power2.out",
                        clearProps: "transform",

                        scrollTrigger: {
                            trigger: formRef.current,
                            start: "top 85%",
                            once: true,
                        },
                    }
                );

            }
        );

        return () => mm.revert();

    }, { scope: sectionRef });



    // ======================================
    // HANDLE INPUT CHANGES
    // ======================================

    const handleChange = (event) => {

        const { name, value } = event.target;

        setFormData((previous) => ({
            ...previous,
            [name]: value,
        }));

        setFeedback("");
        setEmailPrepared(false);
        setPreparedEmailLink("");

    };



    // ======================================
    // FORM VALIDATION
    // ======================================

    const validateForm = () => {

        if (!formRef.current?.reportValidity()) {
            return false;
        }


        // Full name validation

        if (formData.fullName.trim().length < 2) {

            setFeedback(
                "Please enter your full name."
            );

            return false;
        }


        // Simple email format validation

        const emailRegex =
            /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (
            !emailRegex.test(
                formData.email.trim()
            )
        ) {

            setFeedback(
                "Please enter a valid email address."
            );

            return false;
        }


        // Phone number validation

        const phoneDigits =
            formData.phone.replace(/\D/g, "");

        const phoneFormat =
            /^\+?[\d\s().-]+$/;

        if (
            !phoneFormat.test(formData.phone.trim()) ||
            phoneDigits.length < 10 ||
            phoneDigits.length > 15
        ) {

            setFeedback(
                "Please enter a valid mobile number containing 10–15 digits."
            );

            return false;
        }


        // Enquiry type validation

        const validEnquiry = enquiryOptions.some(
            (option) =>
                option.value === formData.enquiryType
        );

        if (!validEnquiry) {

            setFeedback(
                "Please select an enquiry type."
            );

            return false;
        }


        // Message validation

        if (formData.message.trim().length < 10) {

            setFeedback(
                "Please enter a message of at least 10 characters."
            );

            return false;
        }


        // Consent validation

        if (!consent) {

            setFeedback(
                "Please provide your consent before continuing."
            );

            return false;
        }

        return true;

    };



    // ======================================
    // HANDLE FORM SUBMISSION
    // ======================================

    const handleSubmit = (event) => {

        event.preventDefault();

        setFeedback("");
        setEmailPrepared(false);

        if (!validateForm()) return;


        const { mailtoLink } =
            generateContactEmail(formData);


        setPreparedEmailLink(mailtoLink);
        setEmailPrepared(true);


        // Open user's default email application

        window.location.href = mailtoLink;

    };



    // ======================================
    // COMPONENT JSX
    // ======================================

    return (

        <section
            ref={sectionRef}
            id="contact-enquiry"
            aria-labelledby="contact-form-title"
            className="relative isolate
                overflow-hidden
                border-t border-slate-100
                bg-white
                px-4 sm:px-6 lg:px-12 xl:px-16
                py-10 sm:py-14 lg:py-16
                scroll-mt-28"
        >


            {/* Decorative background */}

            <div
                aria-hidden="true"
                className="absolute -right-40 -top-40
                    -z-10 hidden lg:block
                    h-[400px] w-[400px]
                    rounded-full bg-blue-100/40
                    blur-[100px]
                    pointer-events-none"
            />


            <div className="mx-auto max-w-[1440px]">


                {/* ==================================
                    SECTION HEADING
                ================================== */}

                <div className="mx-auto max-w-3xl text-center">

                    <h2
                        id="contact-form-title"
                        className="contact-form-heading
                            text-[28px]
                            sm:text-[36px]
                            lg:text-[44px]
                            font-bold leading-tight
                            tracking-tight text-[#123453]"
                    >

                        Let's Start a{" "}

                        <span
                            className="bg-linear-to-r
                                from-blue-700 to-sky-500
                                bg-clip-text text-transparent"
                        >
                            Conversation
                        </span>

                    </h2>


                    {/* Accent lines */}

                    <div
                        aria-hidden="true"
                        className="contact-form-heading
                            mt-4 flex justify-center gap-1.5"
                    >

                        <span className="h-[3px] w-10 rounded-full bg-[#123453]" />

                        <span className="h-[3px] w-5 rounded-full bg-sky-400" />

                        <span className="h-[3px] w-10 rounded-full bg-blue-600" />

                    </div>


                    <p
                        className="contact-form-heading
                            mt-4 text-sm sm:text-base
                            lg:text-[17px]
                            leading-relaxed text-slate-600"
                    >

                        Tell us about your requirements
                        and explore how OSICS can assist you.

                    </p>

                </div>



                {/* ==================================
                    IMAGE AND FORM GRID
                ================================== */}

                <div
                    className="mx-auto mt-8 sm:mt-10
                        grid w-full max-w-[1100px] grid-cols-1
                        lg:grid-cols-[minmax(0,400px)_minmax(0,620px)]
                        items-start lg:items-stretch justify-center
                        gap-6 lg:gap-8"
                >


                    {/* ==================================
                        LEFT IMAGE SECTION
                    ================================== */}

                    <div
                        className="contact-form-image
                            group relative isolate flex flex-col
                            min-w-0 w-full max-w-[400px] mx-auto overflow-hidden
                            rounded-2xl
                            border border-slate-200
                            bg-white
                            shadow-[0_8px_35px_rgba(18,52,83,0.08)]"
                    >


                        {/* Image */}

                        <div className="overflow-hidden bg-white lg:flex-1 lg:flex lg:items-center">

                            <img
                                src={contactImage}
                                alt="Communication and business enquiry illustration"
                                width={1000}
                                height={1000}
                                loading="lazy"
                                decoding="async"
                                className="block h-auto w-full
                                    object-contain
                                    motion-safe:group-hover:scale-[1.03]
                                    transition-transform duration-700
                                    motion-reduce:transition-none"
                            />

                        </div>



                        {/* Contact information below image */}
                        <div className="relative shrink-0 border-t border-slate-100 bg-white p-4 sm:p-5">

                            <h3 className="text-xl sm:text-2xl font-bold text-[#123453]">
                                Connect With <span className="text-blue-600">Us</span>
                            </h3>
                            <div aria-hidden="true" className="mt-3 h-[3px] w-12 rounded-full bg-sky-400" />

                            <div className="mt-4 space-y-1">
                                {/* Phone */}
                                <a href={contactLinks.phone} className="group/contact flex items-center gap-3 rounded-xl p-2 hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-blue-600 transition-colors duration-300 motion-reduce:transition-none">
                                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-blue-100 bg-blue-50 text-blue-600 group-hover/contact:bg-blue-100 group-hover/contact:text-[#123453] transition-colors motion-reduce:transition-none">
                                        <Phone size={21} aria-hidden="true" />
                                    </span>
                                    <span className="min-w-0">
                                        <span className="block text-xs font-medium text-slate-600">Call Us</span>
                                        <span className="mt-1 block text-sm sm:text-base font-semibold text-[#123453]">{contactData.phone.display}</span>
                                    </span>
                                    <ArrowUpRight size={17} aria-hidden="true" className="ml-auto shrink-0 text-blue-600" />
                                </a>

                                {/* Email */}
                                <div className="group/contact flex items-start gap-3 rounded-xl p-2 hover:bg-slate-50 focus-within:bg-slate-50 transition-colors duration-300 motion-reduce:transition-none">
                                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-blue-100 bg-blue-50 text-blue-600 group-hover/contact:bg-blue-100 group-hover/contact:text-[#123453] transition-colors motion-reduce:transition-none">
                                        <Mail size={21} aria-hidden="true" />
                                    </span>
                                    <div className="min-w-0">
                                        <p className="text-xs font-medium text-slate-600">Email Us</p>
                                        <a href={contactLinks.generalEmail} className="mt-1 block break-all text-sm sm:text-base font-semibold text-[#123453] hover:text-blue-600 hover:underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-blue-600">{contactData.emails.general}</a>
                                        <a href={contactLinks.businessEmail} className="mt-1 block break-all text-sm sm:text-base font-semibold text-[#123453] hover:text-blue-600 hover:underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-blue-600">{contactData.emails.business}</a>
                                    </div>
                                </div>

                                {/* Corporate office */}
                                <div className="group/contact flex items-start gap-3 rounded-xl p-2 hover:bg-slate-50 focus-within:bg-slate-50 transition-colors duration-300 motion-reduce:transition-none">
                                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-blue-100 bg-blue-50 text-blue-600 group-hover/contact:bg-blue-100 group-hover/contact:text-[#123453] transition-colors motion-reduce:transition-none">
                                        <MapPin size={21} aria-hidden="true" />
                                    </span>
                                    <div className="min-w-0 flex-1">
                                        <p className="text-xs font-medium text-slate-600">Corporate Office</p>
                                        <address className="mt-1 not-italic text-sm font-medium leading-relaxed text-[#123453]">{contactData.office.address}</address>
                                        <a href={contactLinks.directions} target="_blank" rel="noopener noreferrer" aria-label="Get office directions (opens in a new tab)" className="mt-2 inline-flex items-center gap-1 text-sm font-semibold text-slate-600 hover:text-blue-700 hover:underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-blue-600">
                                            Get Directions <ArrowUpRight size={15} aria-hidden="true" />
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </div>

                    </div>



                    {/* ==================================
                        RIGHT FORM SECTION
                    ================================== */}

                    <div
                        className="contact-form-container
                            min-w-0 w-full max-w-[620px] mx-auto rounded-2xl flex flex-col
                            border border-slate-200
                            bg-white
                            p-4 sm:p-5 lg:p-6
                            shadow-[0_8px_35px_rgba(18,52,83,0.07)]"
                    >


                        {/* Form heading */}

                        <div className="mb-4">

                            <h3
                                className="text-2xl sm:text-3xl
                                    font-bold text-[#123453]"
                            >

                                Send Us an Enquiry

                            </h3>


                            <p className="mt-2 text-sm text-slate-500">

                                Please fill in your details below.

                            </p>

                            <p className="mt-2 text-xs text-slate-500">
                                Fields marked with * are required.
                            </p>

                        </div>



                        {/* ==================================
                            FORM
                        ================================== */}

                        <form
                            ref={formRef}
                            onSubmit={handleSubmit}
                            className="space-y-3.5 pb-3"
                        >


                            {/* Personal details */}

                            <div
                                className="grid grid-cols-1
                                    sm:grid-cols-2 gap-3.5"
                            >


                                {/* Full Name */}

                                <FormInput
                                    id="contact-full-name"
                                    name="fullName"
                                    label="Full Name"
                                    icon={UserRound}
                                    type="text"
                                    placeholder="Enter your full name"
                                    autoComplete="name"
                                    value={formData.fullName}
                                    onChange={handleChange}
                                    minLength={2}
                                    maxLength={100}
                                    required
                                />


                                {/* Email */}

                                <FormInput
                                    id="contact-email"
                                    name="email"
                                    label="Email Address"
                                    icon={Mail}
                                    type="email"
                                    placeholder="Enter your email"
                                    autoComplete="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    maxLength={254}
                                    required
                                />


                                {/* Mobile Number */}

                                <FormInput
                                    id="contact-phone"
                                    name="phone"
                                    label="Mobile Number"
                                    icon={Phone}
                                    type="tel"
                                    placeholder="Enter mobile number"
                                    autoComplete="tel"
                                    value={formData.phone}
                                    onChange={handleChange}
                                    maxLength={22}
                                    required
                                />


                                {/* Company Name */}

                                <FormInput
                                    id="contact-company"
                                    name="company"
                                    label="Company / Organisation"
                                    icon={Building2}
                                    type="text"
                                    placeholder="Company name (optional)"
                                    autoComplete="organization"
                                    value={formData.company}
                                    onChange={handleChange}
                                    maxLength={150}
                                />

                            </div>



                            {/* ==================================
                                ENQUIRY TYPE
                            ================================== */}

                            <div className="contact-form-field">

                                <label
                                    htmlFor="contact-enquiry-type"
                                    className={labelClasses}
                                >

                                    Enquiry Type

                                    <span
                                        aria-hidden="true"
                                        className="ml-1 text-red-500"
                                    >
                                        *
                                    </span>

                                </label>


                                <div className="relative">

                                    <select
                                        id="contact-enquiry-type"
                                        name="enquiryType"
                                        value={formData.enquiryType}
                                        onChange={handleChange}
                                        required
                                        className={`${inputClasses}
                                            appearance-none
                                            cursor-pointer pr-10`}
                                    >

                                        <option value="" disabled>

                                            Select enquiry type

                                        </option>


                                        {enquiryOptions.map(
                                            (option) => (

                                                <option
                                                    key={option.value}
                                                    value={option.value}
                                                >

                                                    {option.label}

                                                </option>

                                            )
                                        )}

                                    </select>


                                    <MessageSquare
                                        size={19}
                                        aria-hidden="true"
                                        className={iconClasses}
                                    />


                                    <ChevronDown
                                        size={18}
                                        aria-hidden="true"
                                        className="pointer-events-none
                                            absolute right-4 top-1/2
                                            -translate-y-1/2
                                            text-slate-400"
                                    />

                                </div>

                            </div>



                            {/* ==================================
                                MESSAGE
                            ================================== */}

                            <div className="contact-form-field">

                                <label
                                    htmlFor="contact-message"
                                    className={labelClasses}
                                >

                                    Your Message

                                    <span
                                        aria-hidden="true"
                                        className="ml-1 text-red-500"
                                    >
                                        *
                                    </span>

                                </label>


                                <div className="relative">

                                    <textarea
                                        id="contact-message"
                                        name="message"
                                        rows={3}
                                        minLength={10}
                                        maxLength={1500}
                                        required
                                        placeholder="Tell us about your requirements..."
                                        value={formData.message}
                                        onChange={handleChange}
                                        aria-describedby="contact-message-count"
                                        className={`${inputClasses}
                                            min-h-[90px]
                                            resize-y`}
                                    />


                                    <MessageSquare
                                        size={19}
                                        aria-hidden="true"
                                        className="pointer-events-none
                                            absolute left-3.5 top-4
                                            text-slate-400
                                            peer-focus:text-blue-600"
                                    />

                                </div>


                                {/* Character counter */}

                                <p
                                    id="contact-message-count"
                                    className="mt-2 text-right
                                        text-xs text-slate-500"
                                >

                                    {formData.message.length}/1500

                                </p>

                            </div>



                            {/* ==================================
                                CONSENT
                            ================================== */}

                            <div
                                className="contact-form-field
                                    rounded-lg border
                                    border-slate-200
                                    bg-slate-50 p-3"
                            >

                                <label
                                    htmlFor="contact-consent"
                                    className="flex cursor-pointer
                                        items-start gap-3"
                                >

                                    <input
                                        id="contact-consent"
                                        type="checkbox"
                                        required
                                        checked={consent}
                                        onChange={(event) => {

                                            setConsent(
                                                event.target.checked
                                            );

                                            setFeedback("");
                                            setEmailPrepared(false);
                                            setPreparedEmailLink("");

                                        }}
                                        className="mt-0.5 h-4 w-4
                                            shrink-0 cursor-pointer
                                            accent-blue-600
                                            focus-visible:outline-2
                                            focus-visible:outline-offset-2
                                            focus-visible:outline-blue-600"
                                    />


                                    <span
                                        className="text-xs sm:text-sm
                                            leading-relaxed
                                            text-slate-600"
                                    >

                                        I agree to allow OSICS to
                                        contact me regarding my
                                        enquiry using the information
                                        provided above.

                                    </span>

                                </label>

                            </div>



                            {/* ==================================
                                VALIDATION FEEDBACK
                            ================================== */}

                            {feedback && (

                                <div
                                    role="alert"
                                    className="flex items-start gap-3
                                        rounded-lg
                                        border border-amber-200
                                        bg-amber-50 p-4
                                        text-sm text-amber-800"
                                >

                                    <Info
                                        size={19}
                                        aria-hidden="true"
                                        className="mt-0.5 shrink-0"
                                    />

                                    <p>{feedback}</p>

                                </div>

                            )}



                            {/* ==================================
                                SUBMIT BUTTON
                            ================================== */}

                            <button
                                type="submit"
                                className="contact-form-field
                                    group relative isolate
                                    flex w-full cursor-pointer
                                    items-center justify-center gap-2
                                    overflow-hidden rounded-lg
                                    bg-linear-to-r
                                    from-[#123453]
                                    via-blue-800
                                    to-blue-600
                                    px-6 py-3
                                    text-sm font-semibold text-white
                                    shadow-[0_5px_20px_rgba(18,52,83,0.2)]
                                    hover:shadow-[0_8px_30px_rgba(37,99,235,0.3)]
                                    motion-safe:hover:-translate-y-0.5
                                    motion-safe:active:scale-[0.99]
                                    transition-all duration-300
                                    focus-visible:outline-2
                                    focus-visible:outline-offset-4
                                    focus-visible:outline-blue-600
                                    motion-reduce:transition-none"
                            >


                                {/* Animated shine */}

                                <span
                                    aria-hidden="true"
                                    className="pointer-events-none
                                        absolute -left-full top-0
                                        h-full w-[60%]
                                        -skew-x-25
                                        bg-linear-to-r
                                        from-transparent
                                        via-white/30
                                        to-transparent
                                        motion-safe:group-hover:left-[150%]
                                        transition-all duration-700
                                        motion-reduce:transition-none"
                                />


                                <Send
                                    size={18}
                                    aria-hidden="true"
                                />

                                <span>

                                    Send Enquiry via Email

                                </span>


                                <ArrowUpRight
                                    size={18}
                                    aria-hidden="true"
                                    className="motion-safe:group-hover:translate-x-1
                                        motion-safe:group-hover:-translate-y-1
                                        transition-transform duration-300
                                        motion-reduce:transition-none"
                                />

                            </button>



                            {/* Email application information */}

                            <p
                                className="text-center
                                    text-xs leading-relaxed
                                    text-slate-500"
                            >

                                Your enquiry will open in your email
                                application. Review it and click Send
                                to complete your enquiry.

                            </p>



                            {/* ==================================
                                EMAIL PREPARED MESSAGE
                            ================================== */}

                            <div
                                role="status"
                                aria-live="polite"
                            >

                                {emailPrepared && (

                                    <div
                                        className="flex items-start gap-3
                                            rounded-lg
                                            border border-emerald-200
                                            bg-emerald-50
                                            p-4"
                                    >

                                        <CheckCircle2
                                            size={21}
                                            aria-hidden="true"
                                            className="mt-0.5 shrink-0
                                                text-emerald-600"
                                        />


                                        <div>

                                            <p
                                                className="text-sm
                                                    font-semibold
                                                    text-emerald-800"
                                            >

                                                Your enquiry is ready!

                                            </p>


                                            <p
                                                className="mt-1
                                                    text-xs sm:text-sm
                                                    leading-relaxed
                                                    text-emerald-700"
                                            >

                                                Please click Send in
                                                your email application
                                                to complete your enquiry.

                                            </p>


                                            <a
                                                href={preparedEmailLink}
                                                className="mt-2 inline-block
                                                    text-sm font-semibold
                                                    text-emerald-800
                                                    underline underline-offset-4"
                                            >

                                                Open email application again

                                            </a>

                                        </div>

                                    </div>

                                )}

                            </div>

                        </form>



                        {/* ==================================
                            CAREERS REDIRECTION
                        ================================== */}

                        <div
                            className="mt-auto border-t
                                border-slate-100 pt-3
                                text-center"
                        >

                            <p className="text-sm text-slate-500">

                                Looking for career opportunities?{" "}

                                <Link
                                    to="/careers"
                                    className="inline-flex
                                        items-center gap-1
                                        font-semibold text-blue-700
                                        hover:underline
                                        underline-offset-4
                                        focus-visible:outline-2
                                        focus-visible:outline-offset-4"
                                >

                                    Visit Careers

                                    <ArrowUpRight
                                        size={14}
                                        aria-hidden="true"
                                    />

                                </Link>

                            </p>

                        </div>

                    </div>

                </div>

            </div>

        </section>

    );

};

export default ContactForm;